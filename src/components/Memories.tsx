import { For } from 'solid-js';
import { MEMORIES } from '../data/studio';
import { t } from '../i18n';
import { createPhone } from '../lib/media';
import { canDrag } from '../lib/pointer';
import { REVEAL_UP, reveal } from '../lib/reveal';
import Folder from './Folder';
import { Upload } from './icons';
import { Pill } from './Pill';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

export default function Memories() {
  const phone = createPhone();

  return (
    <section class="pt-[180px] pb-40 phone:py-[110px]" id="studio" aria-label={t('memories.region')}>
      <div class="text-center">
        <SectionTitle>
          <Rich text={t('memories.title')} />
        </SectionTitle>
      </div>

      <ul class="mt-24 grid grid-cols-3 justify-items-center gap-x-10 gap-y-28 tablet:grid-cols-2 phone:mt-24 phone:grid-cols-1 phone:gap-y-44">
        <For each={MEMORIES}>
          {(memory) => (
            <li class={['relative flex flex-col items-center text-center has-[[data-open]]:z-10', REVEAL_UP]} ref={reveal}>
              <Folder
                label={t(`memories.${memory.key}.title`)}
                color={memory.color}
                variant="glass"
                webgl={!phone()}
                intro={false}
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
