import { createSignal, For } from 'solid-js';
import { PACKS } from '../data/studio';
import { reveal } from '../lib/reveal';
import { selectPreset } from '../state/studio';
import { ArrowLeft, ArrowRight, Bag } from './icons';

// Card width (480) + gap (16); the rail shows ~2.5 cards, so 3 steps reach the end.
const STEP = 496;
const MAX_INDEX = PACKS.length - 2;

export default function CardRail() {
  const [index, setIndex] = createSignal(0);

  return (
    <>
      <section class="intro" id="works">
        <h2 class="section-title">
          Machine-stitched <span class="curvy-accent">pop art</span>
          <br />
          built for bold merch
        </h2>
        <div class="intro__cta">
          <a href="#card-rail" class="pill pill--bag">
            <Bag class="pill__icon pill__icon--up" />
            <span>See stitch samples</span>
          </a>
        </div>
      </section>

      <section class="rail-section" id="card-rail" aria-label="Machine embroidery samples">
        <div class="rail-viewport">
          <div
            class="rail-track"
            style={{ transform: `translate3d(${-index() * STEP}px, 0, 0)` }}
          >
            <For each={PACKS}>
              {(pack, i) => (
                <article
                  class={['pack-card', `pack-card--${pack.key}`]}
                  style={{ '--stagger': `${i() * 80}ms` }}
                  ref={reveal}
                  // Cards tied to a preset double as a way to switch the palette.
                  tabindex={pack.preset ? 0 : undefined}
                  onClick={() => pack.preset && selectPreset(pack.preset)}
                  onKeyDown={(e) => {
                    if (pack.preset && e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      selectPreset(pack.preset);
                    }
                  }}
                >
                  <img
                    class="pack-card__img"
                    src={pack.img}
                    alt={pack.alt}
                    width="480"
                    height="650"
                  />
                  <div class="pack-card__wash" aria-hidden="true" />
                  <div class="pack-card__copy">
                    <h3 class="pack-card__title">{pack.title}</h3>
                    <p class="pack-card__desc">{pack.desc}</p>
                  </div>
                </article>
              )}
            </For>
          </div>
        </div>

        <div class="rail-controls">
          <div class="rail-arrows">
            <button
              type="button"
              class="arrow-btn arrow-btn--prev"
              aria-label="Previous piece"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft />
            </button>
            <button
              type="button"
              class="arrow-btn arrow-btn--next"
              aria-label="Next piece"
              onClick={() => setIndex((i) => Math.min(MAX_INDEX, i + 1))}
            >
              <ArrowRight />
            </button>
          </div>
          <a href="#commission" class="pill pill--sm rail-more">
            Request sample pack
          </a>
        </div>
      </section>
    </>
  );
}
