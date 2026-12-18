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
        <div class="relative left-1/2 mx-auto grid w-[min(1000px,90vw)] -translate-x-1/2 grid-cols-[minmax(0,1fr)_minmax(0,1.36fr)] items-center gap-16 tablet:gap-10 phone:grid-cols-1 phone:gap-8">
          <ol class="flex flex-col gap-10 phone:gap-8">
            <For each={STEPS}>{(step, i) => <StepCard step={step} index={i()} />}</For>
          </ol>
          <img
            class="h-auto w-full min-w-0 rounded-card object-contain phone:order-first"
            src="/order-process.webp"
            alt={t('orderProcess.imgAlt')}
            width="1046"
            height="960"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
