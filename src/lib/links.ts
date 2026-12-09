// Single source of truth for every href in the app: `<a href={links.users}>`.
// Pages mirror src/routes; anchors are the section ids on the home page.

export const links = {
  // Pages
  home: '/',
  users: '/users',
  user: (id: number | string) => `/users/${id}`,
  requisites: '/requisites',
  privacy: '/privacy',

  // Contact
  email: 'mailto:info@mileofthreads.com',

  // Social profiles
  instagram: 'https://www.instagram.com/mileofthreads',
  telegram: 'https://t.me/mileofthreads',
  etsy: 'https://www.etsy.com/shop/mileofthreads',
  facebook: 'https://www.facebook.com/mileofthreads',

  // Home-page sections
  hero: '/#hero',
  services: '/#services',
  studio: '/#studio',
  commission: '/#commission',
  orderProcess: '/#order-process',
} as const;
