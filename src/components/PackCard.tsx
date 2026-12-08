import type { PACKS } from '../data/studio';
import { t } from '../i18n';
import { reveal } from '../lib/reveal';
import { selectPreset } from '../state/studio';

const WASH: Record<string, string> = {
  tangerine: 'bg-wash-tangerine',
  bubblegum: 'bg-wash-bubblegum',
  electric: 'bg-wash-electric',
  candy: 'bg-wash-candy',
};

export function PackCard(props: { pack: (typeof PACKS)[number] }) {
  const pack = () => props.pack;

  return (
    <article
      class={[
        'group relative isolate size-full overflow-hidden rounded-[inherit] text-left',
        pack().preset && 'cursor-pointer',
      ]}
      ref={reveal}
      tabindex={pack().preset ? 0 : undefined}
      onClick={() => {
        const preset = pack().preset;
        if (preset) selectPreset(preset);
      }}
      onKeyDown={(e) => {
        const preset = pack().preset;
        if (preset && e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          selectPreset(preset);
        }
      }}
    >
      <img
        class="absolute inset-0 size-full object-cover transition-transform duration-900 ease-snappy js:scale-105 group-data-in:scale-100"
        src={pack().img}
        alt={t(`packs.${pack().key}.alt`)}
        width="1200"
        height="600"
      />
      <div
        class={['pointer-events-none absolute inset-0 opacity-62', WASH[pack().key]]}
        aria-hidden="true"
      />
      <div class="relative z-2 max-w-85 px-6 pt-7">
        <h3 class="text-[18px]/6 font-bold text-ink">{t(`packs.${pack().key}.title`)}</h3>
        <p class="mt-2 text-base font-medium text-ink">{t(`packs.${pack().key}.desc`)}</p>
      </div>
    </article>
  );
}
