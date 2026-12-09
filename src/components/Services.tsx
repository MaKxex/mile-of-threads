import { For } from 'solid-js';
import { SERVICES } from '../data/studio';
import { t } from '../i18n';
import { reveal, REVEAL_UP } from '../lib/reveal';
import PhotoStack from './PhotoStack';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

export default function Services() {
  return (
    <section class="pt-20 pb-10 phone:pt-25 phone:pb-5" id="services" aria-label={t('services.region')}>
      <SectionTitle class="text-center">
        <Rich text={t('services.title')} />
      </SectionTitle>

      <ul class="mt-16 grid grid-cols-3 justify-items-center gap-x-10 gap-y-20 tablet:grid-cols-2 phone:mt-24 phone:grid-cols-1 phone:gap-y-24">
        <For each={SERVICES}>
          {(service) => (
            <li class={['relative flex flex-col items-center text-center has-[[data-open]]:z-10', REVEAL_UP]} ref={reveal}>
              <PhotoStack images={service.images} alt={t(`services.${service.key}.title`)} />
              <h3 class="mt-5 max-w-[260px] phone:mt-9 text-[20px]/7 font-bold text-ink phone:text-[18px]/6">
                {t(`services.${service.key}.title`)}
              </h3>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}
