import { For } from 'solid-js';
import { MERCH } from '../data/studio';
import { t } from '../i18n';
import { reveal, REVEAL_UP } from '../lib/reveal';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

export default function Merch() {
  return (
    <section
      class="pt-40 pb-[60px] phone:pt-[100px] phone:pb-10"
      id="merch"
      aria-label={t('merch.region')}
    >
      <div class="mb-[90px] text-center phone:mb-[52px]">
        <SectionTitle>
          <Rich text={t('merch.title')} />
        </SectionTitle>
        <p class="mx-auto mt-[18px] max-w-[520px] text-base text-ink-muted">
          {t('merch.intro')}
        </p>
      </div>

      {/* Chess order: even rows flip (row-reverse). */}
      <div class="flex flex-col gap-[72px] phone:gap-[52px]">
        <For each={MERCH}>
          {(item) => (
            <article
              class={`${REVEAL_UP} flex items-center gap-[6%] even:flex-row-reverse narrow:flex-col narrow:items-stretch narrow:gap-7 narrow:even:flex-col`}
              ref={reveal}
            >
              <div class="group relative aspect-4/3 flex-[1_1_52%] overflow-hidden rounded-card bg-card">
                <img
                  class="size-full object-cover transition-transform duration-700 ease-snappy group-hover:scale-[1.03]"
                  src={item.img}
                  alt={t(`merch.${item.key}.alt`)}
                  width="800"
                  height="600"
                />
              </div>
              <div class="flex flex-[1_1_42%] flex-col items-start gap-[18px]">
                <span class="inline-flex h-8 items-center rounded-capsule bg-white/85 px-4 text-caption font-bold text-ink">
                  {t(`merch.${item.key}.tag`)}
                </span>
                <h3 class="text-feature text-ink narrow:text-[30px]/9">{t(`merch.${item.key}.title`)}</h3>
                <p class="max-w-[460px] text-base text-ink-muted">{t(`merch.${item.key}.desc`)}</p>
                <div class="mt-1 flex flex-wrap gap-2">
                  <For each={t(`merch.${item.key}.specs`)}>
                    {(spec) => (
                      <span class="inline-flex h-[34px] items-center rounded-capsule bg-pill px-3.5 text-caption font-bold text-ink-muted">
                        {spec}
                      </span>
                    )}
                  </For>
                </div>
              </div>
            </article>
          )}
        </For>
      </div>
    </section>
  );
}
