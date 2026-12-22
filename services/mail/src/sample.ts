import type { RequestData } from './schema'

export const sampleRequest: RequestData = {
  locale: 'en',
  owner: 'ours',
  items: [
    { item: 'hoodie', quantity: 10, spots: ['frontS', 'backL'] },
    { item: 'patches', quantity: 2, spots: [], patchSize: 'm' },
  ],
  upload: true,
  describe: true,
  notes: 'A small fox logo on the chest, warm orange and cream threads.',
  channel: 'email',
  contact: 'jane@example.com',
  urgent: false,
}
