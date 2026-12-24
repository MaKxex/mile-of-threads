import { createSignal, For, onSettled } from 'solid-js';
import { SERVICES } from '../data/studio';
import { t } from '../i18n';
import { reveal, REVEAL_UP } from '../lib/reveal';
import PhotoStack from './PhotoStack';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

const BASE_WIDTH = 224;
// Mirrors the 3-column grid breakpoint: desktop services sit a touch larger.
const DESKTOP_QUERY = '(min-width: 900px)';
const DESKTOP_SCALE = 1.1;

function ServiceCard(props: { service: (typeof SERVICES)[number]; desktop: boolean }) {
  let itemEl: HTMLLIElement | undefined;
  const [width, setWidth] = createSignal(BASE_WIDTH);

  onSettled(() => {
    if (!itemEl) return;
    setWidth(itemEl.clientWidth);
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setWidth(entry.contentRect.width);
    });
    observer.observe(itemEl);
    return () => observer.disconnect();
  });

  const size = () => Math.min(props.desktop ? DESKTOP_SCALE : 1, width() / BASE_WIDTH);

  return (
    <li
      ref={(el) => {
        itemEl = el;
        reveal(el);
      }}
      class={[
        'relative flex w-[calc((100%-5rem)/3)] flex-col items-center text-center has-[[data-open]]:z-30 has-[[data-focused]]:z-30 has-[[data-dragging]]:z-30 max-[899px]:w-[calc((100%-2.5rem)/2)] phone:w-full',
        REVEAL_UP,
      ]}
    >
      <PhotoStack
        images={props.service.images}
        alt={t(`services.${props.service.key}.title`)}
        size={size()}
      />
      <h3 class="mt-5 w-full max-w-[260px] text-[20px]/7 font-bold text-sky-text phone:mt-9 phone:text-[18px]/6">
        {t(`services.${props.service.key}.title`)}
      </h3>
    </li>
  );
}

export default function Services() {
  const [desktop, setDesktop] = createSignal(false);

  onSettled(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const sync = () => setDesktop(query.matches);
    query.addEventListener('change', sync);
    sync();
    return () => query.removeEventListener('change', sync);
  });

  return (
    <section class="pt-20 pb-10 phone:pt-25 phone:pb-5" id="services" aria-label={t('services.region')}>
      <SectionTitle class="text-center">
        <Rich text={t('services.title')} />
      </SectionTitle>

      <ul class="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-20 phone:mt-24 phone:gap-y-24">
        <For each={SERVICES}>{(service) => <ServiceCard service={service} desktop={desktop()} />}</For>
      </ul>
    </section>
  );
}
