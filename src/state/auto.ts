import { createSignal } from 'solid-js';
import type { CloudVariant, WeatherVariant } from '../components/ui/cloud-shader';
import { setSkyTheme } from './theme';
import { setSkyWeather } from './weather';

const STORAGE_KEY = 'sky-auto';

// Riga, Latvia.
const LAT = 56.9496;
const LON = 24.1052;
const TZ = 'Europe/Riga';
// Primary weather source: Open-Meteo (free, no API key, CORS-enabled).
// Override with VITE_WEATHER_URL if another free endpoint is preferred.
const DEFAULT_WEATHER_URL =
  `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
  `&current=weather_code&timezone=${encodeURIComponent(TZ)}`;
const WEATHER_URL: string =
  (import.meta.env.VITE_WEATHER_URL || "").trim() || DEFAULT_WEATHER_URL;

// WMO weather code → our four sky weather states.
function weatherFromCode(code: number): WeatherVariant {
  // 0 clear, 1 mainly clear, 2 partly cloudy
  if (code <= 2) return 'clear';
  // 3 overcast, 45/48 fog
  if (code === 3 || code === 45 || code === 48) return 'overcast';
  // snow: 71-77, 85-86
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  // drizzle 51-57, rain 61-67, showers 80-82, thunderstorms 95-99
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || (code >= 95 && code <= 99)) {
    return 'rain';
  }
  return 'clear';
}

async function fetchRigaWeather(signal: AbortSignal): Promise<WeatherVariant | undefined> {
  try {
    const res = await fetch(WEATHER_URL, { signal, headers: { Accept: 'application/json' } });
    if (!res.ok) return undefined;
    const data = (await res.json()) as { current?: { weather_code?: number } };
    const code = data.current?.weather_code;
    return typeof code === 'number' ? weatherFromCode(code) : undefined;
  } catch {
    // offline or request aborted — fall back to the local model
    return undefined;
  }
}

function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

const [auto, setAuto] = createSignal<boolean>(readStored());

export { auto };

export function toggleAuto() {
  const next = !auto();
  setAuto(next);
  try {
    localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
  } catch {
    // storage unavailable — the choice just won't persist
  }
}

const mod24 = (x: number) => ((x % 24) + 24) % 24;
const inSpan = (hour: number, start: number, duration: number) =>
  mod24(hour - start) < duration;

const RAD = Math.PI / 180;

/** Approximate sunrise/sunset (in UTC hours) for Riga on the given date. */
function rigaSolarTimes(date: Date): { sunrise: number; sunset: number } {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  const dayOfYear = Math.floor((date.getTime() - start) / 86400000);
  const decl = 23.44 * Math.sin((2 * Math.PI * (284 + dayOfYear)) / 365) * RAD;
  const cosH = Math.max(-1, Math.min(1, -Math.tan(LAT * RAD) * Math.tan(decl)));
  const hourAngle = Math.acos(cosH) / RAD; // degrees
  const b = (2 * Math.PI * (dayOfYear - 81)) / 364;
  const eotHours = (9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b)) / 60;
  const noonUtc = 12 - LON / 15 - eotHours; // solar noon when local solar time = 12
  const halfDay = hourAngle / 15;
  return { sunrise: mod24(noonUtc - halfDay), sunset: mod24(noonUtc + halfDay) };
}

/** Map the current Riga hour to one of the four sky phases. */
export function rigaPhase(date = new Date()): CloudVariant {
  const hour =
    date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
  const { sunrise, sunset } = rigaSolarTimes(date);
  const dayLength = mod24(sunset - sunrise);

  // Dawn runs from just before sunrise until well after it; dusk mirrors it.
  if (inSpan(hour, sunrise - 0.75, 2.0)) return 'dawn';
  if (inSpan(hour, sunset - 1.25, 2.0)) return 'sunset';
  if (inSpan(hour, sunrise + 1.25, Math.max(0, dayLength - 2.5))) return 'day';
  return 'night';
}

// Deterministic 32-bit hash → [0, 1): same input always yields same weather,
// so the sky is stable across reloads without any network request.
function hash32(n: number): number {
  let x = Math.imul(n ^ 0x9e3779b9, 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

// Monthly Riga climate odds: [clear, overcast, rain, snow].
const MONTH_WEIGHTS: readonly (readonly [number, number, number, number])[] = [
  [0.15, 0.35, 0.1, 0.4], // Jan
  [0.15, 0.35, 0.1, 0.4], // Feb
  [0.2, 0.35, 0.25, 0.2], // Mar
  [0.3, 0.3, 0.35, 0.05], // Apr
  [0.35, 0.3, 0.35, 0], // May
  [0.45, 0.25, 0.3, 0], // Jun
  [0.5, 0.25, 0.25, 0], // Jul
  [0.45, 0.25, 0.3, 0], // Aug
  [0.3, 0.3, 0.38, 0.02], // Sep
  [0.22, 0.32, 0.4, 0.06], // Oct
  [0.15, 0.35, 0.3, 0.2], // Nov
  [0.15, 0.35, 0.1, 0.4], // Dec
];

const WEATHER_ORDER: readonly WeatherVariant[] = ['clear', 'overcast', 'rain', 'snow'];

/** Local, offline weather model for Riga: changes every 3 hours by date. */
export function rigaWeather(date = new Date()): WeatherVariant {
  const month = date.getUTCMonth();
  // Local time is UTC+2/+3; a 3-hour block keyed by day keeps the state steady.
  const dayIndex = Math.floor(date.getTime() / 86400000);
  const block = Math.floor((date.getUTCHours() + 2) / 3);
  const roll = hash32(dayIndex * 131 + block * 17 + month * 7 + 0x51ed);
  const weights = MONTH_WEIGHTS[month]!;
  let acc = 0;
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i]!;
    if (roll < acc) return WEATHER_ORDER[i]!;
  }
  return 'overcast';
}

/**
 * One-shot sync when the page loads (or auto mode is switched on): apply
 * Riga's current sun phase and fetch current weather once from Open-Meteo.
 * No timers or polling — nothing keeps running in the background.
 */
export function startAutoSync(): () => void {
  if (typeof window === 'undefined') return () => {};
  let stopped = false;
  const controller = new AbortController();

  const now = new Date();
  setSkyTheme(rigaPhase(now));

  // Primary: live weather from the URL. Fallback only if it fails.
  void fetchRigaWeather(controller.signal).then((next) => {
    if (stopped || !auto()) return;
    setSkyWeather(next ?? rigaWeather(now));
  });

  return () => {
    stopped = true;
    controller.abort();
  };
}
