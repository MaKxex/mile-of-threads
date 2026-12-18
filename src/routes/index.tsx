import { Title } from '@solidjs/meta';
import { createEffect } from 'solid-js';
import { CloudShader } from '../components/ui/cloud-shader';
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
import { auto, startAutoSync } from '../state/auto';
import { blur, noiseLevel, preset } from '../state/studio';
import { theme } from '../state/theme';
import { weather } from '../state/weather';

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

  // Auto mode: follow Riga's current sun phase and live weather.
  createEffect(auto, (on) => {
    if (!on) return undefined;
    return startAutoSync();
  });

  return (
    <>
      <Title>{t('meta.title')}</Title>

      <div class="relative">
        {/* Viewport-sized fixed sky with drifting clouds behind the whole page. */}
        <div class="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
          <CloudShader class="min-h-0" variant={theme()} weather={weather()} />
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
      </div>
    </>
  );
}
