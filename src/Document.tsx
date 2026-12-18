import type { ParentProps } from 'solid-js';
import { HydrationScript } from '@solidjs/web';

// The document shell (the index.html replacement), picked up by the
// src/Document.* convention; it must render the full <html> and ships no
// client JS. <HydrationScript /> is stripped from the prerendered shell in
// client mode and activates under `ssr: true`. Delete this file to fall
// back to the plugin's built-in shell.
export default function Document(props: ParentProps) {
  return (
    <html lang="en" class="scroll-smooth bg-pill text-ink antialiased motion-reduce:scroll-auto">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Mile of Threads — bold machine embroidery, 3D puff, chenille and bulk merch, digitized in-house."
        />
        <meta name="theme-color" content="#ff2e93" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Mile of Threads" />
        <meta property="og:title" content="Mile of Threads — Playful Machine Embroidery Studio" />
        <meta
          property="og:description"
          content="Bold machine embroidery, 3D puff, chenille and bulk merch, digitized in-house."
        />
        <meta property="og:url" content="https://mileofthreads.com/" />
        <meta property="og:image" content="https://mileofthreads.com/hero-work-4.webp" />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="canonical" href="https://mileofthreads.com/" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <title>Mile of Threads — Playful Machine Embroidery Studio</title>
        {/* Arms the reveal/on-load animations (the `js` / `ready` variants in styles.css) before first paint. */}
        {/* oxlint-disable-next-line solid/no-innerhtml -- static, trusted snippet */}
        <script innerHTML="document.documentElement.classList.add('js')" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Arimo:wght@400;500;700&family=Shrikhand&display=swap"
          rel="stylesheet"
        />
        <HydrationScript />
      </head>
      <body class="relative overflow-x-hidden">{props.children}</body>
    </html>
  );
}
