import { For } from 'solid-js';
import { STATS } from '../data/studio';
import { t } from '../i18n';
import { reveal, REVEAL_UP } from '../lib/reveal';
import { Accent } from './Accent';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

export default function Stats() {
  return (
    <section class="pt-20 pb-10 phone:pt-25 phone:pb-5" id="stats" aria-label={t('stats.region')}>
      <SectionTitle class="text-center">
        <Rich text={t('stats.title')} />
      </SectionTitle>
      <div class="mt-16 grid grid-cols-2 gap-5 phone:mt-10 phone:grid-cols-1">
        <For each={STATS}>
          {(s) => (
            <div
              class={`${REVEAL_UP} flex flex-col items-start gap-2.5 rounded-preview bg-white/78 px-8 py-10 backdrop-blur-md phone:bg-white/90 phone:backdrop-blur-none phone:px-6 phone:py-7 inset-shadow-sm shadow-md`}
              ref={reveal}
            >
              <div class="text-display text-ink phone:text-[42px]/[46px]">
                {s.num}
                <Accent>{s.unit}</Accent>
              </div>
              <div class="text-base/[22px] font-bold text-ink">{t(`stats.${s.key}.label`)}</div>
              <p class="text-sm text-ink-muted">{t(`stats.${s.key}.sub`)}</p>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
