import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { z } from 'zod'
import { LOGO_BASE64, LOGO_CID } from './logo'
import { renderClientRequestEmail, renderInternalRequestEmail } from './render'
import { canEmailClient, requestSchema, type RequestData } from './schema'

const MAX_FILES = 32
// Cloudflare Email Service allows 25 MiB per message including base64 overhead.
const MAX_TOTAL_FILE_BYTES = 18 * 1024 * 1024

const LOGO_ATTACHMENT = {
  content: LOGO_BASE64,
  filename: 'mot-logo.png',
  type: 'image/png',
  disposition: 'inline' as const,
  contentId: 'mot-logo',
}

const app = new Hono<{ Bindings: Env }>()

app.use('/api/*', cors())

app.get('/', (c) => c.text('mile of Threads mail service'))

async function parseSubmission(request: Request): Promise<
  | { ok: true; data: RequestData; files: File[] }
  | { ok: false; error: string; issues?: unknown }
> {
  const contentType = request.headers.get('content-type') ?? ''

  if (contentType.includes('multipart/form-data')) {
    const form = await request.formData()
    const raw = form.get('data')
    if (typeof raw !== 'string') {
      return { ok: false, error: 'Missing form field "data".' }
    }

    let json: unknown
    try {
      json = JSON.parse(raw)
    } catch {
      return { ok: false, error: 'Form field "data" must contain valid JSON.' }
    }

    const parsed = requestSchema.safeParse(json)
    if (!parsed.success) {
      return { ok: false, error: 'Invalid request.', issues: z.treeifyError(parsed.error) }
    }

    const files = form
      .getAll('files')
      .filter((entry): entry is File => typeof entry !== 'string' && entry.size > 0)
    return { ok: true, data: parsed.data, files }
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return { ok: false, error: 'Request body must be valid JSON.' }
  }

  const parsed = requestSchema.safeParse(json)
  if (!parsed.success) {
    return { ok: false, error: 'Invalid request.', issues: z.treeifyError(parsed.error) }
  }
  return { ok: true, data: parsed.data, files: [] }
}

async function verifyTurnstile(secret: string, token: string, ip?: string): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token })
  if (ip) body.set('remoteip', ip)
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body,
  })
  if (!response.ok) return false
  const result = await response.json<{ success?: boolean }>()
  return result.success === true
}

app.post('/api/request', async (c) => {
  const submission = await parseSubmission(c.req.raw)
  if (!submission.ok) {
    return c.json({ error: submission.error, issues: submission.issues }, 400)
  }

  const { data, files } = submission

  if (!data.turnstileToken) {
    return c.json({ error: 'Missing captcha token.' }, 400)
  }
  const secret = c.env.TURNSTILE_SECRET
  if (!secret) {
    return c.json({ error: 'Captcha is not configured.' }, 500)
  }
  const verified = await verifyTurnstile(secret, data.turnstileToken, c.req.header('cf-connecting-ip'))
  if (!verified) {
    return c.json({ error: 'Captcha verification failed.' }, 400)
  }

  if (files.length > MAX_FILES) {
    return c.json({ error: `Too many files (max ${MAX_FILES}).` }, 400)
  }
  const totalBytes = files.reduce((sum, file) => sum + file.size, 0)
  if (totalBytes > MAX_TOTAL_FILE_BYTES) {
    return c.json({ error: 'Uploaded files are too large.' }, 413)
  }

  const attachments = await Promise.all(
    files.map(async (file) => ({
      content: await file.arrayBuffer(),
      filename: file.name,
      type: file.type || 'application/octet-stream',
      disposition: 'attachment' as const,
    })),
  )

  const from = { email: c.env.MAIL_FROM, name: 'mile of Threads' }
  const internal = await renderInternalRequestEmail(data, { logoUrl: LOGO_CID })

  try {
    await c.env.EMAIL.send({
      to: c.env.MAIL_TO,
      from,
      replyTo: canEmailClient(data) ? data.contact : undefined,
      subject: internal.subject,
      html: internal.html,
      text: internal.text,
      attachments: [...attachments, LOGO_ATTACHMENT],
    })
  } catch (error) {
    const code = error instanceof Error && 'code' in error ? String(error.code) : undefined
    console.error('Failed to send internal request email:', code, error)
    return c.json({ error: 'Failed to send the request.' }, 502)
  }

  let clientEmailSent = false
  if (canEmailClient(data)) {
    try {
      const client = await renderClientRequestEmail(data, { logoUrl: LOGO_CID })
      await c.env.EMAIL.send({
        to: data.contact,
        from,
        replyTo: c.env.MAIL_TO,
        subject: client.subject,
        html: client.html,
        text: client.text,
        attachments: [LOGO_ATTACHMENT],
      })
      clientEmailSent = true
    } catch (error) {
      const code = error instanceof Error && 'code' in error ? String(error.code) : undefined
      console.error('Failed to send client confirmation email:', code, error)
    }
  }

  return c.json({ ok: true, clientEmailSent })
})

export default app
