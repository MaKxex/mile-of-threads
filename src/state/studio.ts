import { createSignal } from 'solid-js';
import { NOISE_STEPS, PRESETS, type PresetKey } from '../data/studio';

// Shared "live studio" controls: the hero rail drives them, the page-wide
// blobs and the thread-palette preview react to them.
const [presetKey, setPresetKey] = createSignal<PresetKey>('tangerine');
const [blur, setBlur] = createSignal(PRESETS.tangerine.blur);
const [noiseIdx, setNoiseIdx] = createSignal(0);
const [paused, setPaused] = createSignal(false);

export { blur, noiseIdx, paused, presetKey, setBlur };

export const preset = () => PRESETS[presetKey()];
export const noiseLevel = () => NOISE_STEPS[noiseIdx()]!;

// Picking a preset also resets blur to that preset's default.
export function selectPreset(key: PresetKey) {
  setPresetKey(key);
  setBlur(PRESETS[key].blur);
}

export const cycleNoise = () => setNoiseIdx((i) => (i + 1) % NOISE_STEPS.length);
export const togglePaused = () => setPaused((p) => !p);
