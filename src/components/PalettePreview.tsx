import { createSignal, For, onSettled } from 'solid-js';
import { PREVIEW_IMG } from '../data/studio';
import { prefersReducedMotion } from '../lib/reveal';
import { preset } from '../state/studio';

export default function PalettePreview() {
  let card!: HTMLDivElement;
  const [toast, setToast] = createSignal('');
  const [toastVisible, setToastVisible] = createSignal(false);
  let toastTimer: ReturnType<typeof setTimeout> | undefined;

  // Parallax: expose scroll progress through the card as --p (0..1).
  onSettled(() => {
    const reduced = prefersReducedMotion();
    let ticking = false;

    const update = () => {
      ticking = false;
      if (reduced) return;
      const rect = card.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const p = (vh - rect.top) / (vh + rect.height);
      card.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(toastTimer);
    };
  });

  const copy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setToast(`Copied thread ${hex}`);
    setToastVisible(true);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => setToastVisible(false), 1600);
  };

  return (
    <section class="preview-band" id="preview" aria-label="Thread palette preview">
      <div class="preview-card" ref={card}>
        <div class="preview-card__media">
          <img
            class="preview-card__img"
            src={PREVIEW_IMG.src}
            alt={PREVIEW_IMG.alt}
            width="768"
            height="432"
          />
          <div
            class="preview-card__wash"
            style={{ background: preset().previewWash }}
            aria-hidden="true"
          />
          <div class="noise-overlay" aria-hidden="true" />
        </div>

        <h2 class="preview-card__title">
          Custom <span class="curvy-accent">Thread</span>
          <br />
          Editions
        </h2>

        <div class="swatch-chip" role="group" aria-label="Active thread color swatches">
          <For each={preset().swatches}>
            {(hex) => (
              <button
                type="button"
                class="swatch"
                style={{ background: hex }}
                aria-label={`Copy color ${hex}`}
                onClick={() => copy(hex)}
              />
            )}
          </For>
        </div>

        <div
          class={['swatch-toast', { 'is-visible': toastVisible() }]}
          role="status"
          aria-live="polite"
        >
          {toast()}
        </div>
      </div>
    </section>
  );
}
