import { For } from 'solid-js';
import { t } from '../i18n';
import { links } from '../lib/links';
import { Etsy, Facebook, Instagram, Telegram } from './icons';

const SOCIAL = [
  { label: 'Instagram', href: links.instagram, icon: Instagram },
  { label: 'Telegram', href: links.telegram, icon: Telegram },
  { label: 'Etsy', href: links.etsy, icon: Etsy },
  { label: 'Facebook', href: links.facebook, icon: Facebook },
];

export default function Footer() {
  return (
    <footer class="relative z-1 grid grid-cols-[1fr_auto_1fr] items-center gap-y-4 py-6 text-caption phone:grid-cols-1 phone:justify-items-center phone:text-center">
      <p class="text-sky-text phone:order-3">© mile of Threads 2026</p>

      <ul aria-label={t('footer.social')} class="flex list-none items-center justify-center gap-2 p-0 phone:order-1">
        <For each={SOCIAL}>
          {(s) => (
            <li>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                class="flex size-11 items-center justify-center rounded-full text-sky-text transition-colors hover:text-sky-text"
              >
                <s.icon class="size-6" />
              </a>
            </li>
          )}
        </For>
      </ul>

      <nav aria-label={t('footer.legal')} class="flex flex-wrap justify-end gap-x-8 gap-y-2 text-sky-text phone:order-2 phone:justify-center">
        <a href={links.requisites} class="underline-offset-4 hover:text-sky-text hover:underline">
          {t('footer.requisites')}
        </a>
        <a href={links.privacy} class="underline-offset-4 hover:text-sky-text hover:underline">
          {t('footer.privacy')}
        </a>
      </nav>
    </footer>
  );
}
