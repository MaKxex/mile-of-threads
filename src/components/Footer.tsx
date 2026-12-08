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
    <footer class="relative z-1 flex min-h-126 flex-col items-center bg-band-footer px-gutter pt-37 pb-12 text-center phone:pt-25 phone:pb-10">
      <nav aria-label={t('footer.legal')} class="flex flex-wrap justify-center gap-x-8 gap-y-2 text-caption text-ink-muted">
        <a href={links.requisites} class="underline-offset-4 hover:text-ink hover:underline">
          {t('footer.requisites')}
        </a>
        <a href={links.privacy} class="underline-offset-4 hover:text-ink hover:underline">
          {t('footer.privacy')}
        </a>
      </nav>

      <ul aria-label={t('footer.social')} class="mt-8 flex list-none items-center justify-center gap-2 p-0">
        <For each={SOCIAL}>
          {(s) => (
            <li>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                class="flex size-11 items-center justify-center rounded-full text-ink-muted transition-colors hover:text-ink"
              >
                <s.icon class="size-6" />
              </a>
            </li>
          )}
        </For>
      </ul>

      <p class="mt-30 text-caption text-ink-subtle phone:mt-18">© mile of Threads 2026</p>
    </footer>
  );
}
