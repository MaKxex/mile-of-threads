import { For } from 'solid-js';
import { t } from '../i18n';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

// Logos live in public/partners; width/height keep the layout stable while they load.
const PARTNERS = [
  { name: 'Yot', logo: '/partners/YotLogo.svg', width: 474, height: 259 },
  { name: '3D Friends', logo: '/partners/3dFriends.webp', width: 952, height: 306 },
  { name: 'Latvian Ballroom Scene', logo: '/partners/LatvianBallroomScene1.svg', width: 700, height: 300 },
  
];

export default function Partners() {
  return (
    <section
      class="pt-10 pb-45 text-center phone:pt-5 phone:pb-28"
      id="partners"
      aria-label={t('partners.region')}
    >
      <SectionTitle class="mt-3.5">
        <Rich text={t('partners.title')} />
      </SectionTitle>
      <div class="mt-16 flex flex-wrap items-center justify-center gap-x-[clamp(32px,6vw,96px)] gap-y-8 narrow:mt-10 narrow:gap-y-8">
        <For each={PARTNERS}>
          {(p) => (
            <img
              class="h-[clamp(64px,7.5vw,84px)] w-auto max-w-full object-contain"
              src={p.logo}
              alt={p.name}
              width={p.width}
              height={p.height}
            />
          )}
        </For>
      </div>
    </section>
  );
}
