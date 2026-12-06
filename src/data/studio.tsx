import type { JSX } from '@solidjs/web';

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

const IMG = 'https://tryjuice.ai/api/photos';

export const PACKS: {
  key: string;
  preset?: PresetKey;
  title: string;
  desc: string;
  img: string;
  alt: string;
}[] = [
  {
    key: 'tangerine',
    preset: 'tangerine',
    title: 'Sunburst Pop',
    desc: 'High-density satin machine stitches in tangerine, magenta, and gold.',
    img: `${IMG}/dd616854-b148-4231-a62b-1316be5ae041/0.jpg`,
    alt: 'Close-up studio photograph of a bright pop-art machine embroidery piece featuring tangerine orange, hot pink, and golden yellow satin-stitched sunbursts on crisp canvas, sunlit playful mood',
  },
  {
    key: 'bubblegum',
    preset: 'bubblegum',
    title: 'Neon Flora',
    desc: 'Multi-needle botanical runs bursting with bubblegum and cyan.',
    img: `${IMG}/dd616854-b148-4231-a62b-1316be5ae041/1.jpg`,
    alt: 'Playful macro photograph of chunky chain-stitch floral machine embroidery in bubblegum pink, electric cyan, and lemon yellow thread on soft lilac cotton, bright editorial lighting',
  },
  {
    key: 'electric',
    preset: 'electric',
    title: 'Acid Varsity',
    desc: 'Chenille machine patches in electric lime, cobalt, and violet.',
    img: `${IMG}/dd616854-b148-4231-a62b-1316be5ae041/2.jpg`,
    alt: 'Studio photograph of custom chenille and merrowed-edge varsity patches in acid lime green, cobalt blue, and pop violet thread, crisp bright studio lighting',
  },
  {
    key: 'candy',
    title: 'Candy Swirl',
    desc: 'Digitized curvy lettering stitched at 1,000 SPM with razor-sharp edges.',
    img: `${IMG}/dd616854-b148-4231-a62b-1316be5ae041/3.jpg`,
    alt: 'Overhead studio shot of whimsical swirling typography digitized and machine embroidered in candy pink, sky blue, and butter yellow rayon thread, bright playful aesthetic',
  },
];

export const PREVIEW_IMG = {
  src: `${IMG}/dd616854-b148-4231-a62b-1316be5ae041/4.jpg`,
  alt: 'Vibrant studio flat-lay of brightly colored machine embroidery thread cones and satin spools in tangerine, magenta, yellow, and electric blue, crisp sunlit pop aesthetic',
};

export const STATS = [
  { num: '700', unit: '+', label: 'Completed Orders', sub: 'Delivered worldwide for apparel labels, studios, and merch drops.' },
  { num: '3', unit: '+', label: 'Years Experience', sub: 'Dedicated to precision digitizing and multi-head machine embroidery.' },
  { num: '200', unit: '+', label: 'Thread Shades', sub: 'Pantone-matched rayon, polyester, neon, and metallic cones in stock.' },
  { num: '15', unit: 'k', label: 'Garments Stitched', sub: 'Consistent stitch tension from 10-piece capsules to 1,000-unit runs.' },
];

export const MERCH = [
  {
    tag: '01 / Heavyweight Fleece',
    title: 'Sunburst Drop Hoodies',
    desc: '480gsm French terry hoodies finished with a 42,000-stitch tatami and satin back graphic. Zero puckering, ultra-flat backing, and vibrant color saturation that holds up wash after wash.',
    specs: ['42,000 Stitches', '8 Thread Colors', '250 Units Shipped'],
    img: `${IMG}/6d1af3d8-5a25-46a8-9adb-dfa334704f42/0.jpg`,
    alt: 'Bright sunlit studio photograph of a heavyweight cream streetwear hoodie featuring bold tangerine, hot pink, and yellow machine-embroidered graphic back art, crisp pop aesthetic',
  },
  {
    tag: '02 / 3D Puff Headwear',
    title: 'Fizz Pop Twill Caps',
    desc: 'High-crown 6-panel caps featuring 3mm foam-backed 3D puff lettering on the front panel and a micro-satin side hit. Digitized specifically for curved cap frames.',
    specs: ['3D Puff Foam', 'Curved Cap Frame', '400 Units Shipped'],
    img: `${IMG}/6d1af3d8-5a25-46a8-9adb-dfa334704f42/1.jpg`,
    alt: 'Playful studio product photograph of structured cotton twill baseball caps with thick 3D puff machine-embroidered lettering in bubblegum pink and electric blue, crisp bright lighting',
  },
  {
    tag: '03 / Varsity & Outerwear',
    title: 'Acid Club Bomber Jackets',
    desc: 'Custom merrowed-edge chenille patches paired with direct satin-stitch sleeve typography. Engineered to pop on heavy wool, nylon, and canvas outerwear.',
    specs: ['Chenille + Satin', 'Merrowed Border', '120 Units Shipped'],
    img: `${IMG}/6d1af3d8-5a25-46a8-9adb-dfa334704f42/2.jpg`,
    alt: 'Editorial studio photograph of a colorful varsity bomber jacket decorated with machine-stitched chenille patches and satin sleeve badges in acid lime, cobalt, and magenta, sunlit studio',
  },
];

export const FEATURE_TABS: {
  tab: string;
  heading: () => JSX.Element;
  body: string;
}[] = [
  {
    tab: 'Multi-head & 3D puff',
    heading: () => (
      <>
        Machine <span class="curvy-accent">precision</span>
        <br />
        for bold brands
      </>
    ),
    body: 'Loop & Needle turns playful artwork into crisp, production-ready machine embroidery. From high-shine satin stitches to raised 3D puff and dense tatami fills, every garment is built to pop off the fabric.',
  },
  {
    tab: 'In-house digitizing',
    heading: () => (
      <>
        In-house <span class="curvy-accent">digitizing</span>
        <br />
        &amp; test sew-outs
      </>
    ),
    body: 'We convert your vector art into custom stitch files engineered for your exact fabric weight—adjusting underlay, pull compensation, and density before a single bulk garment hits the hoop.',
  },
  {
    tab: 'Bulk merch & patches',
    heading: () => (
      <>
        Bulk merch, <span class="curvy-accent">caps</span>
        <br />
        &amp; woven patches
      </>
    ),
    body: 'Whether you need 25 hoodies for a studio capsule or 500 varsity jackets for a worldwide release, our multi-head embroidery floor delivers consistent, retail-ready quality on schedule.',
  },
];
