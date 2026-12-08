import { For } from 'solid-js';
import { MEMORIES } from '../data/studio';
import { t } from '../i18n';
import { REVEAL_UP, reveal } from '../lib/reveal';
import Folder from './Folder';
import { Upload } from './icons';
import { Pill } from './Pill';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

// Touch screens: a finger on a photo must keep scrolling the page, so no dragging.
const canDrag = () => !(typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches);

export default function Memories() {
  return (
    <section class="pt-[180px] pb-40 phone:py-[110px]" id="studio" aria-label={t('memories.region')}>
      <div class="text-center">
        <SectionTitle>
          <Rich text={t('memories.title')} />
        </SectionTitle>
      </div>

      <ul class="mt-24 grid grid-cols-3 justify-items-center gap-x-10 gap-y-28 tablet:grid-cols-2 phone:mt-16 phone:grid-cols-1">
        <For each={MEMORIES}>
          {(memory) => (
            <li class={['relative flex flex-col items-center text-center has-[[data-open]]:z-10', REVEAL_UP]} ref={reveal}>
              <Folder
                label={t(`memories.${memory.key}.title`)}
                color={memory.color}
                variant="glass"
                tabPosition="right"
                zoomScale={1.9}
                draggable={canDrag()}
                items={memory.images.map((image) => ({ image, alt: t(`memories.${memory.key}.title`) }))}
              />
              <p class="mt-8 max-w-[260px] text-base text-ink-muted">{t(`memories.${memory.key}.desc`)}</p>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}
