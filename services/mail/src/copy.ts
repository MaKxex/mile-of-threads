import type { Channel, Item, Locale, Owner, PatchSize, Spot } from './schema'

/**
 * Form option labels exactly as the user sees them on the website.
 * Used for the client email (in the user's language) and for the values
 * inside the internal email (also in the user's language).
 */
export interface FormLabels {
  owner: Record<Owner, string>
  items: Record<Item, string>
  quantityUnit: string
  patchSizes: Record<PatchSize, string>
  spots: Record<Spot, string>
  channels: Record<Channel, string>
  urgent: string
  yes: string
  no: string
}

export const formLabels: Record<Locale, FormLabels> = {
  en: {
    owner: { ours: 'We supply them', own: 'I will bring my own' },
    items: {
      tshirt: 'T-shirt',
      hoodie: 'Hoodie',
      sweatshirt: 'Sweatshirt',
      longsleeve: 'Long sleeve',
      patches: 'Patches',
      shopper: 'Shopper',
      other: 'Other',
    },
    quantityUnit: 'pcs.',
    patchSizes: { s: 'S · 5–10 cm', m: 'M · 15–25 cm', l: 'L · 30–40 cm' },
    spots: {
      frontS: 'Front 5–10 cm',
      frontM: 'Front 15–25 cm',
      frontL: 'Front 30–40 cm',
      backS: 'Back 5–10 cm',
      backM: 'Back 15–25 cm',
      backL: 'Back 30–40 cm',
      other: 'Other',
    },
    channels: { telegram: 'Telegram', email: 'Email', phone: 'Phone' },
    urgent: 'Urgent order',
    yes: 'Yes',
    no: 'No',
  },
  ru: {
    owner: { ours: 'Нужна ваша', own: 'Будет своя' },
    items: {
      tshirt: 'Футболка',
      hoodie: 'Худи',
      sweatshirt: 'Свитшот',
      longsleeve: 'Лонгслив',
      patches: 'Патчи',
      shopper: 'Шопер',
      other: 'Другое',
    },
    quantityUnit: 'шт.',
    patchSizes: { s: 'S · 5–10 см', m: 'M · 15–25 см', l: 'L · 30–40 см' },
    spots: {
      frontS: 'Спереди 5–10 см',
      frontM: 'Спереди 15–25 см',
      frontL: 'Спереди 30–40 см',
      backS: 'Сзади 5–10 см',
      backM: 'Сзади 15–25 см',
      backL: 'Сзади 30–40 см',
      other: 'Другое',
    },
    channels: { telegram: 'Telegram', email: 'Эл. почта', phone: 'Телефон' },
    urgent: 'Срочный заказ',
    yes: 'Да',
    no: 'Нет',
  },
  lv: {
    owner: { ours: 'Nodrošiniet jūs', own: 'Būs mans apģērbs' },
    items: {
      tshirt: 'T-krekls',
      hoodie: 'Hūdijs',
      sweatshirt: 'Svīteris',
      longsleeve: 'Garpiedurkņu krekls',
      patches: 'Ielāpi',
      shopper: 'Šoperis',
      other: 'Cits',
    },
    quantityUnit: 'gab.',
    patchSizes: { s: 'S · 5–10 cm', m: 'M · 15–25 cm', l: 'L · 30–40 cm' },
    spots: {
      frontS: 'Priekšā 5–10 cm',
      frontM: 'Priekšā 15–25 cm',
      frontL: 'Priekšā 30–40 cm',
      backS: 'Mugurā 5–10 cm',
      backM: 'Mugurā 15–25 cm',
      backL: 'Mugurā 30–40 cm',
      other: 'Cits',
    },
    channels: { telegram: 'Telegram', email: 'E-pasts', phone: 'Tālrunis' },
    urgent: 'Steidzams pasūtījums',
    yes: 'Jā',
    no: 'Nē',
  },
}

export interface ClientCopy {
  lang: string
  subject: string
  preview: string
  heading: string
  body: string
  footer: string
}

export const clientCopy: Record<Locale, ClientCopy> = {
  en: {
    lang: 'en',
    subject: 'Thanks for contacting mile of Threads',
    preview: 'Thanks for reaching out — we will get back to you soon.',
    heading: 'Thanks for reaching out!',
    body: 'We have received your request and will contact you shortly.',
    footer: 'mile of Threads · info@mileofthreads.com',
  },
  ru: {
    lang: 'ru',
    subject: 'Спасибо за обращение — mile of Threads',
    preview: 'Спасибо за обращение — скоро свяжемся с вами.',
    heading: 'Спасибо за обращение!',
    body: 'Мы получили вашу заявку и скоро свяжемся с вами.',
    footer: 'mile of Threads · info@mileofthreads.com',
  },
  lv: {
    lang: 'lv',
    subject: 'Paldies par sazināšanos — mile of Threads',
    preview: 'Paldies par sazināšanos — drīzumā sazināsimies ar jums.',
    heading: 'Paldies par sazināšanos!',
    body: 'Mēs saņēmām jūsu pieteikumu un drīzumā sazināsimies ar jums.',
    footer: 'mile of Threads · info@mileofthreads.com',
  },
}

export const languageNames: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  lv: 'Latviešu',
}

/**
 * Internal notification copy is always Russian. Only the submitted answers
 * (and the notes) are rendered in the user's language inside the email.
 */
export const internalCopy = {
  lang: 'ru',
  subject: 'Новая заявка с сайта',
  subjectUrgent: 'СРОЧНО: новая заявка с сайта',
  preview: 'Новая заявка с сайта',
  heading: 'Новая заявка с сайта',
  labels: {
    language: 'Язык пользователя',
    channel: 'Способ связи',
    contact: 'Контакт',
    owner: 'Чья одежда',
    items: 'Изделия, количество и размещение',
    quantity: 'Всего изделий',
    urgent: 'Срочность',
    notes: 'Комментарий пользователя',
  },
  none: '—',
}
