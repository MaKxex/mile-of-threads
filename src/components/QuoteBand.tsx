import { For } from 'solid-js';
import { reveal, REVEAL_UP } from '../lib/reveal';
import { t } from '../i18n';
import { links } from '../lib/links';
import { Instagram, Mail, Telegram } from './icons';
import RequestForm from './RequestForm';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

const CONTACTS = [
  { label: 'Telegram', value: '@mileofthreads', href: links.telegram, icon: Telegram, external: true },
  { label: 'Instagram', value: '@mileofthreads', href: links.instagram, icon: Instagram, external: true },
  { label: 'Email', value: 'info@mileofthreads.com', href: links.email, icon: Mail, external: false },
];

export default function QuoteBand() {
  return (
    <section
      class="flex min-h-[770px] w-full flex-col items-center justify-center bg-band-quote px-5 py-24"
      id="testimonials"
      aria-labelledby="commission-title"
    >
      <SectionTitle class="mb-10 text-center phone:mb-8" id="commission-title">
        <Rich text={t('quote.title')} />
      </SectionTitle>
      <div class="flex w-full max-w-300 items-start gap-8 tablet:flex-col tablet:items-center">
        <div
          class={`${REVEAL_UP} w-full max-w-200 rounded-quote bg-quote p-9 phone:p-6`}
          id="commission"
          ref={reveal}
        >
          <RequestForm />
        </div>
        <aside
          class={`${REVEAL_UP} w-80 shrink-0 rounded-quote bg-quote p-9 tablet:w-full tablet:max-w-200 tablet:p-6`}
          aria-labelledby="contact-alt-title"
          ref={reveal}
        >
          <h3 id="contact-alt-title" class="text-[24px]/8 font-bold text-ink">
            {t('quote.alt.title')}
          </h3>
          <p class="mt-2 text-sm text-ink-muted">{t('quote.alt.intro')}</p>
          <ul class="mt-6 flex list-none flex-col gap-3 p-0">
            <For each={CONTACTS}>
              {(c) => (
                <li>
                  <a
                    href={c.href}
                    target={c.external ? '_blank' : undefined}
                    rel={c.external ? 'noopener noreferrer' : undefined}
                    class="group flex items-center gap-3 rounded-full bg-white/70 px-4 py-3 text-ink transition-colors hover:bg-white"
                  >
                    <c.icon class="size-6 shrink-0" />
                    <span class="min-w-0">
                      <span class="block text-caption text-ink-subtle">{c.label}</span>
                      <span class="block truncate text-base font-bold">{c.value}</span>
                    </span>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </aside>
      </div>
    </section>
  );
}
