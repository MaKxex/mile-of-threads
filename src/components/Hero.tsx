import { createSignal, For, onSettled, Show } from 'solid-js';
import {
  PRESET_LABELS,
  STITCHES,
  type PresetKey,
} from '../data/studio';
import {
  blur,
  cycleNoise,
  noiseLevel,
  paused,
  preset,
  presetKey,
  selectPreset,
  setBlur,
  togglePaused,
} from '../state/studio';
import { Mark, Pause, Play, PlusCircle } from './icons';

export default function Hero() {
  // Kicks off the on-load choreography (CSS keys off html.is-loaded). Two
  // frames so the initial hidden state is painted before transitioning.
  onSettled(() => {
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => {
        document.documentElement.classList.add('is-loaded');
      });
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  });

  return (
    <header class={['hero', { 'is-paused': paused() }]} id="hero">
      <div class="hero__field" aria-hidden="true">
        <div class="hero__bloom hero__bloom--1" />
        <div class="hero__bloom hero__bloom--2" />
        <div class="hero__bloom hero__bloom--3" />
      </div>
      <div class="noise-overlay" aria-hidden="true" />
      <div class="hero__sheen" aria-hidden="true" />

      <nav class="nav" aria-label="Primary">
        <a href="#hero" class="brand">
          <Mark class="brand__mark" />
          <span>Loop &amp; Needle</span>
        </a>
        <div class="nav__links">
          <a href="#merch" class="pill">Merch</a>
          <a href="#studio" class="pill">Studio</a>
          <a href="#partners" class="pill">Partners</a>
          <a href="#commission" class="pill">Order</a>
        </div>
      </nav>

      <div class="hero__center">
        <h1 class="hero__title">
          <span class="hero__line-mask">
            <span class="hero__line hero__line--1">
              Bold <span class="curvy-accent">stitches</span>
            </span>
          </span>
          <span class="hero__line-mask">
            <span class="hero__line hero__line--2">at machine speed</span>
          </span>
        </h1>
        <div class="hero__actions">
          <a href="#merch" class="pill pill--bag">
            <PlusCircle class="pill__icon pill__icon--up" />
            <span>700+ Orders</span>
          </a>
          <a href="#preview" class="hero__link">
            <span>Mix a thread palette</span>
            <span class="hero__link-arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <ControlRail />
    </header>
  );
}

function ControlRail() {
  const [stitch, setStitch] = createSignal<string>(STITCHES[0].key);
  // The dot eases in from 0 on load; once the user drags it must track 1:1.
  const [scrubbing, setScrubbing] = createSignal(false);

  return (
    <div class="control-rail" role="region" aria-label="Live studio palette controls">
      <button
        type="button"
        class="play-btn"
        aria-label={paused() ? 'Play blob movement' : 'Pause blob movement'}
        aria-pressed={paused() ? 'true' : 'false'}
        onClick={togglePaused}
      >
        <Show when={paused()} fallback={<Pause />}>
          <Play />
        </Show>
      </button>

      <For each={Object.keys(PRESET_LABELS) as PresetKey[]}>
        {(key) => (
          <button
            type="button"
            class={['capsule', { 'is-active': presetKey() === key }]}
            aria-pressed={presetKey() === key ? 'true' : 'false'}
            onClick={() => selectPreset(key)}
          >
            {PRESET_LABELS[key]}
          </button>
        )}
      </For>

      <div class="capsule" aria-live="polite">
        Hue <span class="capsule__val">{preset().hue}</span>
      </div>
      <div class="capsule" aria-live="polite">
        Sat <span class="capsule__val">{preset().sat}</span>
      </div>
      <button
        type="button"
        class="capsule"
        aria-label="Cycle noise grain intensity"
        onClick={cycleNoise}
      >
        Noise <span class="capsule__val">{noiseLevel()}</span>
      </button>

      <label class="blur-capsule" for="blurRange">
        <span>Blur {blur()}</span>
        <span class="blur-track">
          <span
            class={['blur-dot', { 'is-scrubbing': scrubbing() }]}
            style={{ '--blur-pct': `${(blur() / 40) * 100}%` }}
          />
          <input
            class="blur-input"
            id="blurRange"
            type="range"
            min="0"
            max="40"
            value={blur()}
            aria-label="Blur amount"
            onInput={(e) => {
              setScrubbing(true);
              setBlur(Number(e.currentTarget.value));
            }}
          />
        </span>
      </label>

      <For each={STITCHES}>
        {(s) => (
          <button
            type="button"
            class={['capsule', { 'is-active': stitch() === s.key }]}
            aria-pressed={stitch() === s.key ? 'true' : 'false'}
            onClick={() => setStitch(s.key)}
          >
            {s.label}
          </button>
        )}
      </For>
    </div>
  );
}
