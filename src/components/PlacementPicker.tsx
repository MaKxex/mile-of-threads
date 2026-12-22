import { For } from 'solid-js';
import { t } from '../i18n';

const SPOTS = ['frontS', 'frontM', 'frontL', 'backS', 'backM', 'backL'] as const;
type SpotCard = (typeof SPOTS)[number];

const ZONES: Record<SpotCard, { side: 'front' | 'back'; x: number; y: number; w: number; h: number }> = {
  frontS: { side: 'front', x: 53, y: 52, w: 14, h: 10 },
  frontM: { side: 'front', x: 46, y: 48, w: 28, h: 18 },
  frontL: { side: 'front', x: 38, y: 43, w: 44, h: 28 },
  backS: { side: 'back', x: 53, y: 50, w: 14, h: 10 },
  backM: { side: 'back', x: 46, y: 46, w: 28, h: 18 },
  backL: { side: 'back', x: 38, y: 41, w: 44, h: 28 },
};

const FRONT = 'M44 18 L32 23 L15 39 L26 52 L36 43 L36 118 Q36 124 42 124 L78 124 Q84 124 84 118 L84 43 L94 52 L105 39 L88 23 L76 18 Q60 34 44 18 Z';
const BACK = 'M44 18 L32 23 L15 39 L26 52 L36 43 L36 118 Q36 124 42 124 L78 124 Q84 124 84 118 L84 43 L94 52 L105 39 L88 23 L76 18 Q60 24 44 18 Z';

export default function PlacementPicker(props: {
  selected: string[];
  onToggle: (spot: string) => void;
  label?: string;
}) {
  return (
    <div
      class="grid grid-cols-6 gap-2.5 narrow:grid-cols-3"
      role="group"
      aria-label={props.label ?? t('quote.q3.title')}
    >
      <For each={SPOTS}>
        {(spot) => {
          const zone = ZONES[spot];
          const on = () => props.selected.includes(spot);
          return (
            <button
              type="button"
              aria-pressed={on() ? 'true' : 'false'}
              class={[
                'flex flex-col overflow-hidden rounded-preview border-2 transition-[border-color,background-color,scale] duration-200 ease-snappy active:scale-98',
                on() ? 'border-ink bg-pill' : 'border-transparent bg-pill/60 hover:bg-pill/80',
              ]}
              onClick={() => props.onToggle(spot)}
            >
              <svg viewBox="0 0 120 140" class="block h-auto w-full" aria-hidden="true">
                <ellipse cx="60" cy="130" rx="34" ry="4" fill="#111" opacity="0.07" />
                <path
                  d={zone.side === 'front' ? FRONT : BACK}
                  fill="#fff"
                  stroke="#111"
                  stroke-width="2.2"
                  stroke-linejoin="round"
                />
                <path
                  d={zone.side === 'front' ? 'M48 21 Q60 30 72 21' : 'M47 20 Q60 26 73 20'}
                  fill="none"
                  stroke="#111"
                  stroke-width="2"
                  stroke-linecap="round"
                  opacity="0.45"
                />
                <rect
                  x={zone.x}
                  y={zone.y}
                  width={zone.w}
                  height={zone.h}
                  rx="2.5"
                  fill="#ff2e93"
                  fill-opacity={on() ? '1' : '0.72'}
                  stroke="#111"
                  stroke-width="0.9"
                  stroke-dasharray="2.2 1.6"
                />
              </svg>
              <span class="block px-1 pb-2 text-caption leading-tight font-bold text-ink">
                {t(`quote.q3.${spot}`)}
              </span>
            </button>
          );
        }}
      </For>
    </div>
  );
}
