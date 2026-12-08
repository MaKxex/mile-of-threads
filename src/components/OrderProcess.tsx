import { For } from 'solid-js';
import { STEPS } from '../data/studio';
import { t } from '../i18n';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';
import { StepCard } from './StepCard';

export default function OrderProcess() {
  return (
    <>
      <section class="pt-34 pb-38 text-center phone:py-23" id="works">
        <SectionTitle>
          <Rich text={t('orderProcess.title')} />
        </SectionTitle>
      </section>

      <section id="order-process" aria-label={t('orderProcess.region')}>
        <div class="mx-auto grid max-w-[1200px] grid-cols-2 items-center gap-16 tablet:gap-10 phone:grid-cols-1">
          <ol class="flex flex-col gap-10 phone:gap-8">
            <For each={STEPS}>{(step, i) => <StepCard step={step} index={i()} />}</For>
          </ol>
          <img
            class="aspect-4/5 w-full rounded-card object-cover phone:order-first phone:aspect-4/3"
            src="/hero/3.jpg"
            alt=""
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
