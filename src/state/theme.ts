import { createSignal } from 'solid-js';
import type { CloudVariant } from '../components/ui/cloud-shader';

const STORAGE_KEY = 'sky-theme';

// Diurnal order: clicking the button advances to the next phase of the day.
const CYCLE: readonly CloudVariant[] = ['night', 'dawn', 'day', 'sunset'];

function isVariant(v: unknown): v is CloudVariant {
  return CYCLE.includes(v as CloudVariant);
}

function readStored(): CloudVariant {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isVariant(v) ? v : 'night';
  } catch {
    return 'night';
  }
}

const [theme, setTheme] = createSignal<CloudVariant>(readStored());

export { theme };

export function setSkyTheme(next: CloudVariant) {
  if (theme() === next) return;
  setTheme(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // storage unavailable (private mode etc.) — the choice just won't persist
  }
}

export function toggleTheme() {
  const index = CYCLE.indexOf(theme());
  const next = CYCLE[(index + 1) % CYCLE.length]!;
  setSkyTheme(next);
}
