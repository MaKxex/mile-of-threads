import { createSignal, For, onSettled, Show } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { PACKS } from '../data/studio';
import { createPhone } from '../lib/media';
import { links } from '../lib/links';
import { t } from '../i18n';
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
import FlexCarousel from './FlexCarousel';
import Header from './Header';
import { Instagram, Pause, Play, PlusCircle, Telegram, Upload } from './icons';
import Magnet from './Magnet';
import { Noise } from './Noise';
import { Pill } from './Pill';
import { Rich } from './Rich';

const BLOOMS = [
  'top-[-12%] left-[8%] size-[56vw] max-h-[780px] max-w-[780px] animate-hero-drift-1 bg-[radial-gradient(circle_at_45%_45%,var(--bloom-1)_0%,transparent_72%)]',
  'top-[-8%] right-[4%] size-[52vw] max-h-[740px] max-w-[740px] animate-hero-drift-2 bg-[radial-gradient(circle_at_50%_50%,var(--bloom-2)_0%,transparent_70%)]',
  'right-[12%] bottom-[-22%] size-[54vw] max-h-[760px] max-w-[760px] animate-hero-drift-3 bg-[radial-gradient(circle_at_50%_50%,var(--bloom-3)_0%,transparent_72%)]',
];

const carouselItems = () =>
  PACKS.map((pack, i) => ({
    src: `/hero/${i}.png`,
    alt: t(`packs.${pack.key}.alt`),
    title: t(`packs.${pack.key}.title`),
  })).concat({ src: '/hero/4.jpg', alt: t('previewAlt'), title: t('hero.threadLibrary') });

const LINE =
  'block transition-[translate,letter-spacing] duration-700 ease-snappy js:translate-y-[105%] js:tracking-[-1px] ready:translate-y-0 ready:tracking-[-3px] phone:ready:tracking-[-2px]';

const MAGNET = { padding: 120, magnetStrength: 3, maxOffset: 36, scale: 1.05 };

const REVEAL =
  'pointer-events-auto transition-[opacity,translate] duration-700 ease-snappy js:translate-y-4 js:opacity-0 ready:translate-y-0 ready:opacity-100';

function SocialButton(props: { label: string; href: string; icon: JSX.Element }) {
  return (
    <a
      href={props.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={props.label}
      class="group flex size-16 items-center justify-center rounded-pill bg-ink text-white shadow-[0_12px_32px_-8px_rgb(17_17_17/0.55)] transition-[background-color,scale] duration-[150ms,120ms] ease-snappy active:scale-98 phone:size-12"
    >
      <span class="grid size-8 place-items-center phone:size-6 [&>svg]:size-full [&>svg]:block">
        {props.icon}
      </span>
    </a>
  );
}

export default function Hero() {
  const phone = createPhone();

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
    <header
      id="hero"
      class="relative z-10 flex h-[98svh] w-full flex-col items-center overflow-hidden bg-hero-base pt-18 transition-colors duration-900 ease-snappy phone:pt-26.5"
    >
      <div
        class="pointer-events-none absolute inset-[-12%] blur-(--hero-blur) brightness-(--hero-light) saturate-(--hero-sat) will-change-transform transition-[opacity,scale,filter] duration-[1200ms,1200ms,1000ms] ease-snappy js:scale-[1.06] js:opacity-0 ready:scale-100 ready:opacity-100"
        aria-hidden="true"
      >
        <For each={BLOOMS}>
          {(bloom) => (
            <div
              class={[
                'absolute rounded-full opacity-94 will-change-transform',
                bloom,
                paused() && '[animation-play-state:paused]',
              ]}
            />
          )}
        </For>
      </div>
      <Noise /> 
      <div class="pointer-events-none absolute inset-0 bg-sheen mix-blend-soft-light" aria-hidden="true" />

      <Header />

      <div class="absolute inset-y-0 left-0 z-1 w-[140%] phone:inset-y-auto phone:top-[22%] phone:bottom-[13%] phone:left-0 phone:w-full">
        <FlexCarousel
          items={carouselItems()}
          preset="liquid"
          intro="rise"
          cardHeight={phone() ? 0.82 : 0.41}
          lensWidth={phone() ? 1 : 0.53}
          lensHeight={phone() ? 1 : 0.84}
          tilt={phone() ? 0 : undefined}
          curl="twist"
          bend={phone() ? 0 : 0.62}
          reach={phone() ? 0 : 0.6}
          dispersion={phone() ? 0 : 0.06}
          gap={phone() ? 12 : 18}
          squeeze={phone() ? 0 : 0.2}
          radius={24}
          focusOnClick
          autoplay
          captureWheel={false}
          style={{ 'overscroll-behavior': 'auto' }}
          captions
        />
      </div>

      <div
        class="pointer-events-none absolute inset-y-0 left-0 z-1 w-[58%] bg-hero-base/55 mask-[linear-gradient(to_right,#000_30%,transparent)] phone:hidden"
        aria-hidden="true"
      />

      <div class="pointer-events-none absolute inset-0 z-2 flex items-center px-gutter phone:items-start phone:pt-24 phone:text-center">
        <h1 class="phone:w-full text-[clamp(40px,4.6vw,72px)]/[1.12] font-bold tracking-[-3px] text-ink phone:text-[clamp(32px,10vw,44px)]/[1.14] phone:tracking-[-2px]">
          <span class="-mb-1.5 block overflow-hidden pb-1.5 whitespace-nowrap phone:whitespace-normal">
            <span class={`${LINE} js:delay-200`}>
              <Rich text={t('hero.line1')} />
            </span>
          </span>
          <span class="-mb-1.5 block overflow-hidden pb-1.5 whitespace-nowrap phone:whitespace-normal">
            <span class={`${LINE} js:delay-320`}>{t('hero.line2')}</span>
          </span>
        </h1>
      </div>

      <div class="pointer-events-none absolute inset-x-0 bottom-16 z-2 flex items-center justify-center gap-4 px-gutter phone:bottom-8 phone:gap-2.5">
        <Magnet {...MAGNET} wrapperClassName={`${REVEAL} js:delay-[560ms]`}>
          <SocialButton label="Telegram" href={links.telegram} icon={<Telegram />} />
        </Magnet>
        <Magnet {...MAGNET} wrapperClassName={`${REVEAL} js:delay-500 phone:min-w-0`}>
          <Pill href={links.commission} icon={<Upload />} size="lg" solid lift>
            {t('hero.cta')}
          </Pill>
        </Magnet>
        <Magnet {...MAGNET} wrapperClassName={`${REVEAL} js:delay-[560ms]`}>
          <SocialButton label="Instagram" href={links.instagram} icon={<Instagram />} />
        </Magnet>
      </div>

    </header>
  );
}
