// `ref={reveal}` — marks the element with [data-in] once it scrolls into view
// (styled in styles.css). One shared observer; reduced-motion and
// no-IntersectionObserver environments reveal immediately.
let io: IntersectionObserver | undefined;

export const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

export function reveal(el: HTMLElement) {
  if (typeof IntersectionObserver === 'undefined' || prefersReducedMotion()) {
    el.setAttribute('data-in', '');
    return;
  }
  io ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-in', '');
        io!.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  io.observe(el);
}

// Fade/slide-up state for elements that use `ref={reveal}`.
export const REVEAL_UP =
  'transition-[opacity,translate] duration-600 ease-snappy js:translate-y-4 js:opacity-0 data-in:translate-y-0 data-in:opacity-100';
