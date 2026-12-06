import { Title } from '@solidjs/meta';
import { createEffect } from 'solid-js';
import CardRail from '../components/CardRail';
import Features from '../components/Features';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Merch from '../components/Merch';
import Partners from '../components/Partners';
import PalettePreview from '../components/PalettePreview';
import QuoteBand from '../components/QuoteBand';
import Stats from '../components/Stats';
import { blur, noiseLevel, preset } from '../state/studio';

// The studio controls drive CSS custom properties on <html>, so the hero, the
// page-wide ambient blobs and everything else keyed to the palette stay in sync.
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
      <Title>Loop &amp; Needle — Playful Machine Embroidery Studio</Title>

      <div class="page-bg-blobs" aria-hidden="true">
        <div class="page-bg-blob page-bg-blob--1" />
        <div class="page-bg-blob page-bg-blob--2" />
        <div class="page-bg-blob page-bg-blob--3" />
      </div>

      <Hero />
      <main>
        <CardRail />
        <Stats />
        <Merch />
        <Features />
        <Partners />
        <PalettePreview />
        <QuoteBand />
      </main>
      <Footer />
    </>
  );
}
