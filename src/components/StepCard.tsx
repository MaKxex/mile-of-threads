import type { STEPS } from '../data/studio';
import { t } from '../i18n';
import { REVEAL_UP, reveal } from '../lib/reveal';

const WASH: Record<string, string> = {
  tangerine: 'bg-wash-tangerine',
  bubblegum: 'bg-wash-bubblegum',
  electric: 'bg-wash-electric',
  candy: 'bg-wash-candy',
};

export function StepCard(props: { step: (typeof STEPS)[number]; index: number }) {
  const step = () => props.step;

  return (
    <li class={['flex items-start gap-5', REVEAL_UP]} ref={reveal}>
      <span
        class={[
          'grid size-12 shrink-0 place-items-center rounded-full font-curvy text-2xl/none text-ink',
          WASH[step().wash],
        ]}
        aria-hidden="true"
      >
        {props.index + 1}
      </span>
      <div>
        <h3 class="text-[28px]/8 font-bold text-ink phone:text-[22px]/7">{t(`steps.${step().key}.title`)}</h3>
        <p class="mt-2 text-base font-medium text-ink-muted">{t(`steps.${step().key}.desc`)}</p>
      </div>
    </li>
  );
}
