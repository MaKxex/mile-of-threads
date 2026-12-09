import { flush } from 'solid-js';
import { expect, it } from 'vitest';
import { DEFAULT_LOCALE, locale, setLocale, t } from '.';

it('defaults to English and switches between en/ru/lv', () => {
  expect(DEFAULT_LOCALE).toBe('en');
  expect(locale()).toBe('en');
  expect(t('nav.services')).toBe('Services');

  setLocale('ru');
  flush();
  expect(t('nav.services')).toBe('Услуги');

  setLocale('lv');
  flush();
  expect(t('nav.services')).toBe('Pakalpojumi');

  setLocale('xx');
  flush();
  expect(locale()).toBe('lv');
});
