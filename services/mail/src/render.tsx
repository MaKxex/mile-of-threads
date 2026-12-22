import { render } from 'react-email'
import { clientCopy, internalCopy } from './copy'
import { RequestInternalEmail } from './emails/request-internal'
import { RequestReceivedEmail } from './emails/request-received'
import type { RequestData } from './schema'

export interface RenderedEmail {
  subject: string
  html: string
  text: string
}

export interface RenderOptions {
  logoUrl?: string
}

async function renderToStrings(element: React.ReactElement): Promise<{ html: string; text: string }> {
  const [html, text] = await Promise.all([
    render(element, { pretty: true }),
    render(element, { plainText: true }),
  ])
  return { html, text }
}

export async function renderClientRequestEmail(data: RequestData, options: RenderOptions = {}): Promise<RenderedEmail> {
  const subject = clientCopy[data.locale].subject
  const { html, text } = await renderToStrings(<RequestReceivedEmail data={data} logoUrl={options.logoUrl} />)
  return { subject, html, text }
}

export async function renderInternalRequestEmail(
  data: RequestData,
  options: RenderOptions = {},
): Promise<RenderedEmail> {
  const subject = `${data.urgent ? internalCopy.subjectUrgent : internalCopy.subject} — ${data.contact}`
  const { html, text } = await renderToStrings(<RequestInternalEmail data={data} logoUrl={options.logoUrl} />)
  return { subject, html, text }
}
