import { createSignal, onSettled } from 'solid-js';

// Mirrors the `phone` variant in styles.css, for the few things CSS can't resize
// (canvas-drawn logo, JS-measured nav chips).
const PHONE_QUERY = '(max-width: 700px)';

export function createPhone() {
  const [phone, setPhone] = createSignal(false);
  onSettled(() => {
    const mq = window.matchMedia(PHONE_QUERY);
    const sync = () => setPhone(mq.matches);
    mq.addEventListener('change', sync);
    sync();
    return () => mq.removeEventListener('change', sync);
  });
  return phone;
}
