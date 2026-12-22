import { z } from 'zod'

export const LOCALES = ['en', 'ru', 'lv'] as const
export type Locale = (typeof LOCALES)[number]

export const OWNERS = ['ours', 'own'] as const
export type Owner = (typeof OWNERS)[number]

export const ITEMS = ['tshirt', 'hoodie', 'sweatshirt', 'longsleeve', 'patches', 'shopper', 'other'] as const
export type Item = (typeof ITEMS)[number]

export const SPOTS = ['frontS', 'frontM', 'frontL', 'backS', 'backM', 'backL', 'other'] as const
export type Spot = (typeof SPOTS)[number]

export const PATCH_SIZES = ['s', 'm', 'l'] as const
export type PatchSize = (typeof PATCH_SIZES)[number]

export const CHANNELS = ['telegram', 'email', 'phone'] as const
export type Channel = (typeof CHANNELS)[number]

export const MAX_QTY = 100_000
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const itemLineSchema = z.object({
  item: z.enum(ITEMS),
  quantity: z.number().int().min(1).max(MAX_QTY),
  spots: z.array(z.enum(SPOTS)).default([]),
  patchSize: z.enum(PATCH_SIZES).optional(),
})

export const requestSchema = z
  .object({
    locale: z.enum(LOCALES),
    owner: z.enum(OWNERS),
    items: z.array(itemLineSchema).min(1),
    upload: z.boolean(),
    describe: z.boolean(),
    notes: z.string().trim().max(5000).default(''),
    channel: z.enum(CHANNELS),
    contact: z.string().trim().min(1).max(200),
    urgent: z.boolean().default(false),
    turnstileToken: z.string().optional(),
  })
  .superRefine((value, ctx) => {
    value.items.forEach((line, index) => {
      if (line.item === 'patches') {
        if (!line.patchSize) {
          ctx.addIssue({
            code: 'custom',
            path: ['items', index, 'patchSize'],
            message: 'Choose a size for the patches.',
          })
        }
      } else if (!line.spots.length) {
        ctx.addIssue({
          code: 'custom',
          path: ['items', index, 'spots'],
          message: 'Choose an embroidery placement.',
        })
      }
    })
    if (!value.upload && !value.describe) {
      ctx.addIssue({
        code: 'custom',
        path: ['describe'],
        message: 'Choose a file upload or a description.',
      })
    }
    if (value.describe && !value.notes) {
      ctx.addIssue({
        code: 'custom',
        path: ['notes'],
        message: 'Describe the idea at least in a few words.',
      })
    }
    if (value.channel === 'email' && !EMAIL_RE.test(value.contact)) {
      ctx.addIssue({
        code: 'custom',
        path: ['contact'],
        message: 'Enter a valid email address.',
      })
    }
  })

export type RequestData = z.infer<typeof requestSchema>

/** The client confirmation can only be emailed when the user picked email as the contact channel. */
export function canEmailClient(data: RequestData): boolean {
  return data.channel === 'email' && EMAIL_RE.test(data.contact)
}
