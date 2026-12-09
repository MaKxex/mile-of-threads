import { createSignal } from 'solid-js';
import * as i18n from '@solid-primitives/i18n';
import { en } from './en';
import { lv } from './lv';
import { ru } from './ru';

export const LOCALES = ['en', 'ru', 'lv'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

// Short codes for the language switcher.
export const LOCALE_LABELS: Record<Locale, string> = { en: 'EN', ru: 'RU', lv: 'LV' };

const STORAGE_KEY = 'locale';

const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);

function readStored(): Locale {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isLocale(v) ? v : DEFAULT_LOCALE;
  } catch {
    return DEFAULT_LOCALE;
  }
}

const [locale, setLocaleSignal] = createSignal<Locale>(readStored());

export { locale };

export function setLocale(next: string) {
  if (!isLocale(next)) return;
  setLocaleSignal(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // storage unavailable (private mode etc.) — the choice just won't persist
  }
}

const dicts = {
  en: i18n.flatten(en),
  ru: i18n.flatten(ru),
  lv: i18n.flatten(lv),
};

/** Reactive translator: `t('nav.services')` re-evaluates when the locale changes. */
export const t = i18n.translator(() => dicts[locale()], i18n.resolveTemplate);

export type TKey = Parameters<typeof t>[0];
