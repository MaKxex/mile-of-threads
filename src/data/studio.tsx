export type PresetKey = 'tangerine' | 'bubblegum' | 'electric';

export interface Preset {
  base: string;
  b1: string;
  b2: string;
  b3: string;
  hue: number;
  sat: number;
  blur: number;
  swatches: string[];
  previewWash: string;
}

export const PRESETS: Record<PresetKey, Preset> = {
  tangerine: {
    base: '#ffe2ec',
    b1: '#ff4d2e',
    b2: '#ff2e93',
    b3: '#ffbe0b',
    hue: 14,
    sat: 96,
    blur: 20,
    swatches: ['#111111', '#ff4d2e', '#ff2e93', '#ffbe0b'],
    previewWash: [
      'radial-gradient(65% 65% at 50% 48%, rgba(255, 77, 46, 0.65) 0%, transparent 70%)',
      'radial-gradient(55% 60% at 15% 88%, rgba(255, 190, 11, 0.68) 0%, transparent 65%)',
      'radial-gradient(50% 55% at 92% 18%, rgba(255, 46, 147, 0.62) 0%, transparent 65%)',
      'linear-gradient(135deg, rgba(255, 224, 232, 0.72) 0%, rgba(255, 196, 152, 0.66) 100%)',
    ].join(','),
  },
  bubblegum: {
    base: '#efe0ff',
    b1: '#ff2e93',
    b2: '#00d4ff',
    b3: '#ffe135',
    hue: 328,
    sat: 92,
    blur: 22,
    swatches: ['#111111', '#ff2e93', '#00d4ff', '#ffe135'],
    previewWash: [
      'radial-gradient(65% 65% at 25% 32%, rgba(255, 46, 147, 0.62) 0%, transparent 70%)',
      'radial-gradient(60% 60% at 80% 30%, rgba(0, 212, 255, 0.64) 0%, transparent 68%)',
      'radial-gradient(70% 55% at 50% 92%, rgba(255, 225, 53, 0.72) 0%, transparent 68%)',
      'linear-gradient(120deg, rgba(244, 228, 255, 0.74) 0%, rgba(226, 245, 255, 0.72) 100%)',
    ].join(','),
  },
  electric: {
    base: '#dcf7ff',
    b1: '#9ef01a',
    b2: '#3a86ff',
    b3: '#8338ec',
    hue: 218,
    sat: 94,
    blur: 18,
    swatches: ['#111111', '#9ef01a', '#3a86ff', '#8338ec'],
    previewWash: [
      'radial-gradient(65% 65% at 30% 25%, rgba(158, 240, 26, 0.66) 0%, transparent 72%)',
      'radial-gradient(60% 60% at 75% 55%, rgba(58, 134, 255, 0.66) 0%, transparent 68%)',
      'radial-gradient(75% 55% at 50% 94%, rgba(131, 56, 236, 0.64) 0%, transparent 68%)',
      'linear-gradient(170deg, rgba(220, 252, 235, 0.72) 0%, rgba(218, 232, 255, 0.72) 100%)',
    ].join(','),
  },
};

export const PRESET_LABELS: Record<PresetKey, string> = {
  tangerine: 'Tangerine',
  bubblegum: 'Bubblegum',
  electric: 'Electric',
};

export const STITCHES = [
  { key: 'satin', label: 'Satin Stitch' },
  { key: 'puff', label: '3D Puff' },
  { key: 'tatami', label: 'Tatami Fill' },
] as const;

export const NOISE_STEPS = [14, 26, 0];


// Display text (titles, copy, alt text) lives in src/i18n, keyed by `key`.
export type PackKey = 'tangerine' | 'bubblegum' | 'electric' | 'candy';
export type StatKey = 'orders' | 'years' | 'shades' | 'garments';
export type MerchKey = 'hoodies' | 'caps' | 'bomber';
export type MemoryKey = 'anime' | 'events' | 'patches' | 'bags' | 'hoodies' | 'pets';

export const PACKS: { key: PackKey; preset?: PresetKey; img: string }[] = [
  { key: 'tangerine', preset: 'tangerine', img: '/hero/0.jpg' },
  { key: 'bubblegum', preset: 'bubblegum', img: '/hero/1.jpg' },
  { key: 'electric', preset: 'electric', img: '/hero/2.jpg' },
  { key: 'candy', img: '/hero/3.jpg' },
];

export type StepKey = 'request' | 'approval' | 'design' | 'sample' | 'run';

// Order process stages, in order; wash cycles through the pack palettes.
export const STEPS: { key: StepKey; wash: PackKey }[] = [
  { key: 'request', wash: 'tangerine' },
  { key: 'approval', wash: 'bubblegum' },
  { key: 'design', wash: 'electric' },
  { key: 'sample', wash: 'candy' },
  { key: 'run', wash: 'tangerine' },
];

export type ServiceKey = 'logo' | 'merch' | 'patches' | 'headwear' | 'custom' | 'accessories';

export const SERVICES: { key: ServiceKey; images: string[] }[] = [
  {
    key: 'logo',
    images: ['/hero-work-1.webp', '/hero-work-2.webp'],
  },
  {
    key: 'merch',
    images: [
      '/memories/names-3.webp',
      '/memories/places-1.webp',
      '/memories/photo_2025-08-22_16-07-30.webp',
      '/hero-work-2.webp',
    ],
  },
  {
    key: 'patches',
    images: [
      '/services/patch-anime.webp',
      '/services/patch-love.webp',
      '/services/patch-breakdown.webp',
      '/services/patch-nostradamus.webp',
      '/services/patch-elf.webp',
      '/services/service-extra.webp',
      '/memories/kids-1.webp',
      '/memories/kids-4.webp',
    ],
  },
  {
    key: 'headwear',
    images: ['/hero-work-4.webp'],
  },
  {
    key: 'custom',
    images: [
      '/services/service-extra.webp',
      '/memories/photo_2026-10-06_01-12-16.webp',
      '/memories/kids-2.webp',
      '/memories/flowers-1.webp',
      '/memories/IMG_3185.webp',
    ],
  },
  {
    key: 'accessories',
    images: ['/services/tote.webp', '/memories/names-2.webp', '/hero-work-1.webp'],
  },
];

export type HeroWorkKey =
  | 'zimjuDraugi'
  | 'holokraken'
  | 'totoro'
  | 'totoroHat'
  | 'martinaCtf'
  | 'birthdayCrew'
  | 'miseDelicious'
  | 'chibiPatches';

// Real client work shown in the hero carousel; text lives in i18n under `hero.works.<key>`.
export const HERO_WORKS: { key: HeroWorkKey; src: string }[] = [
  { key: 'zimjuDraugi', src: '/hero-work-1.webp' },
  { key: 'holokraken', src: '/hero-work-2.webp' },
  { key: 'totoro', src: '/hero-work-3.webp' },
  { key: 'totoroHat', src: '/hero-work-4.webp' },
  { key: 'martinaCtf', src: '/memories/names-3.webp' },
  { key: 'birthdayCrew', src: '/memories/photo_2025-08-22_16-07-30.webp' },
  { key: 'miseDelicious', src: '/memories/kids-4.webp' },
  { key: 'chibiPatches', src: '/memories/kids-2.webp' },
];

export const STATS: { key: StatKey; num: string; unit: string }[] = [
  { key: 'orders', num: '700', unit: '+' },
  { key: 'years', num: '3', unit: '+' },
  { key: 'shades', num: '200', unit: '+' },
  { key: 'garments', num: '15', unit: 'k' },
];

export const MERCH: { key: MerchKey; img: string }[] = [
  { key: 'hoodies', img: '/merch/0.jpg' },
  { key: 'caps', img: '/merch/1.jpg' },
  { key: 'bomber', img: '/merch/2.jpg' },
];

// Folders of the "memories" gallery; display text lives in i18n under `memories.<key>`.
export const MEMORIES: { key: MemoryKey; color: string; images: string[] }[] = [
  {
    key: 'anime',
    color: '#8338ec',
    images: [
      '/memories/kids-2.webp',
      '/memories/flowers-1.webp',
      '/memories/photo_2026-10-06_01-12-16.webp',
    ],
  },
  {
    key: 'events',
    color: '#ff4d2e',
    images: [
      '/memories/photo_2025-08-22_16-07-30.webp',
      '/memories/names-3.webp',
      '/memories/names-4.webp',
      '/memories/names-5.webp',
    ],
  },
  {
    key: 'patches',
    color: '#3a86ff',
    images: ['/memories/kids-1.webp', '/memories/kids-4.webp'],
  },
  {
    key: 'bags',
    color: '#00b4d8',
    images: ['/memories/names-1.webp', '/memories/names-2.webp'],
  },
  {
    key: 'hoodies',
    color: '#f4a300',
    images: ['/memories/places-1.webp'],
  },
  {
    key: 'pets',
    color: '#ff2e93',
    images: ['/memories/IMG_3185.webp'],
  },
];
