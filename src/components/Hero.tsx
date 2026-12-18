import { onSettled } from 'solid-js';
import type { JSX } from '@solidjs/web';
import { HERO_WORKS } from '../data/studio';
import { createPhone } from '../lib/media';
import { links } from '../lib/links';
import { t } from '../i18n';
import FlexCarousel from './FlexCarousel';
import Header from './Header';
import { Instagram, Pause, Play, PlusCircle, Telegram, Upload } from './icons';
import Magnet from './Magnet';
import { Pill } from './Pill';
import { Rich } from './Rich';

const carouselItems = () =>
  HERO_WORKS.map((work) => ({
    src: work.src,
    alt: t(`hero.works.${work.key}.alt`),
    title: t(`hero.works.${work.key}.title`),
  }));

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
      class="group flex size-16 items-center justify-center rounded-pill bg-pill text-ink transition-[background-color,scale] duration-[150ms,120ms] ease-snappy active:scale-98 phone:size-12"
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
      class="relative z-10 flex h-svh w-full flex-col items-center overflow-x-clip pt-18 transition-colors duration-900 ease-snappy phone:pt-26.5"
    >
      <Header />

      <div class="absolute -inset-y-[12%] -left-[20%] z-1 w-[140%] phone:inset-y-auto phone:top-[22%] phone:bottom-[13%] phone:left-0 phone:w-full">
        <FlexCarousel
          items={carouselItems()}
          preset="liquid"
          intro="rise"
          cardHeight={phone() ? 0.82 : 0.41}
          lensWidth={phone() ? 1 : 0.53}
          lensHeight={phone() ? 1 : 0.84}
          tilt={phone() ? 0 : undefined}
          curl="twist"
          bend={phone() ? 0 : 0.14}
          reach={phone() ? 0 : 0.45}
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

      <div class="pointer-events-none absolute inset-0 z-2 flex items-center px-gutter phone:items-start phone:pt-24 phone:text-center">
        <h1 class="phone:w-full text-[clamp(44px,5.06vw,79.2px)]/[1.12] font-bold tracking-[-3.3px] text-pill phone:text-[clamp(35.2px,11vw,48.4px)]/[1.14] phone:tracking-[-2.2px]">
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
