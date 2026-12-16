import { Title } from '@solidjs/meta';
import { createEffect, For } from 'solid-js';
import OrderProcess from '../components/OrderProcess';
import Memories from '../components/Memories';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Merch from '../components/Merch';
import Partners from '../components/Partners';
import QuoteBand from '../components/QuoteBand';
import Services from '../components/Services';
import Stats from '../components/Stats';
import { t } from '../i18n';
import { blur, noiseLevel, preset } from '../state/studio';

const PAGE_BLOBS = [
  'top-[12%] left-[-14%] size-[52vw] max-h-[720px] max-w-[720px] animate-page-drift-1 phone:animate-none bg-[radial-gradient(circle_at_50%_50%,var(--bloom-1)_0%,transparent_70%)]',
  'top-[42%] right-[-12%] size-[48vw] max-h-[680px] max-w-[680px] animate-page-drift-2 phone:animate-none bg-[radial-gradient(circle_at_50%_50%,var(--bloom-2)_0%,transparent_70%)]',
  'bottom-[-10%] left-[22%] size-[50vw] max-h-[700px] max-w-[700px] animate-page-drift-3 phone:animate-none bg-[radial-gradient(circle_at_50%_50%,var(--bloom-3)_0%,transparent_72%)]',
];

function useStudioTheme() {
  const root = () => document.documentElement.style;

  createEffect(preset, (p) => {
    root().setProperty('--hero-base', p.base);
    root().setProperty('--bloom-1', p.b1);
    root().setProperty('--bloom-2', p.b2);
    root().setProperty('--bloom-3', p.b3);
  });
  createEffect(blur, (v) => {
    root().setProperty('--hero-blur', `${(30 + v * 1.9).toFixed(1)}px`);
  });
  createEffect(noiseLevel, (n) => {
    root().setProperty('--noise-opacity', (n / 100).toFixed(2));
  });
}

export default function Home() {
  useStudioTheme();

  return (
    <>
      <Title>{t('meta.title')}</Title>

      <div
        class="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-24 blur-[110px] saturate-115 transition-opacity duration-600 phone:filter-none"
        aria-hidden="true"
      >
        <For each={PAGE_BLOBS}>{(blob) => <div class={['absolute rounded-full will-change-transform', blob]} />}</For>
      </div>

      <Hero />
      <main class="relative z-1 overflow-x-clip">
        <div class="main-container">
          <Services />
          <Stats />
          <OrderProcess />
          <Memories />
          <Partners />
        </div>
        <QuoteBand />
        <div class="main-container">
          <Footer />
        </div>
      </main>
    </>
  );
}
