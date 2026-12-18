import { createSignal, For, onSettled } from 'solid-js';
import { SERVICES } from '../data/studio';
import { t } from '../i18n';
import { reveal, REVEAL_UP } from '../lib/reveal';
import PhotoStack from './PhotoStack';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

const BASE_WIDTH = 224;

function ServiceCard(props: { service: (typeof SERVICES)[number] }) {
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

  const size = () => Math.min(1, width() / BASE_WIDTH);

  return (
    <li
      ref={(el) => {
        itemEl = el;
        reveal(el);
      }}
      class={[
        'relative flex w-full flex-col items-center text-center has-[[data-open]]:z-30 has-[[data-focused]]:z-30 has-[[data-dragging]]:z-30',
        REVEAL_UP,
      ]}
    >
      <PhotoStack
        images={props.service.images}
        alt={t(`services.${props.service.key}.title`)}
        size={size()}
      />
      <h3 class="mt-5 w-full max-w-[260px] text-[20px]/7 font-bold text-pill phone:mt-9 phone:text-[18px]/6">
        {t(`services.${props.service.key}.title`)}
      </h3>
    </li>
  );
}

export default function Services() {
  return (
    <section class="pt-20 pb-10 phone:pt-25 phone:pb-5" id="services" aria-label={t('services.region')}>
      <SectionTitle class="text-center">
        <Rich text={t('services.title')} />
      </SectionTitle>

      <ul class="mt-16 grid grid-cols-3 justify-items-center gap-x-10 gap-y-20 max-[899px]:grid-cols-2 phone:mt-24 phone:grid-cols-1 phone:gap-y-24">
        <For each={SERVICES}>{(service) => <ServiceCard service={service} />}</For>
      </ul>
    </section>
  );
}
