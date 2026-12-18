import { createSignal } from 'solid-js';
import type { WeatherVariant } from '../components/ui/cloud-shader';

const STORAGE_KEY = 'sky-weather';

const CYCLE: readonly WeatherVariant[] = ['clear', 'overcast', 'rain', 'snow'];

function isVariant(v: unknown): v is WeatherVariant {
  return CYCLE.includes(v as WeatherVariant);
}

function readStored(): WeatherVariant {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return isVariant(v) ? v : 'clear';
  } catch {
    return 'clear';
  }
}

const [weather, setWeather] = createSignal<WeatherVariant>(readStored());

export { weather };

export function setSkyWeather(next: WeatherVariant) {
  if (weather() === next) return;
  setWeather(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // storage unavailable (private mode etc.) — the choice just won't persist
  }
}

export function cycleWeather() {
  const index = CYCLE.indexOf(weather());
  const next = CYCLE[(index + 1) % CYCLE.length]!;
  setSkyWeather(next);
}
