import { createSignal, For, onSettled } from 'solid-js';
import { MEMORIES } from '../data/studio';
import { t } from '../i18n';
import { createPhone } from '../lib/media';
import { canDrag } from '../lib/pointer';
import { REVEAL_UP, reveal } from '../lib/reveal';
import Folder from './Folder';
import { Rich } from './Rich';
import { SectionTitle } from './SectionTitle';

const BASE_WIDTH = 224;

export default function Memories() {
  const phone = createPhone();

  function MemoryCard(props: { memory: (typeof MEMORIES)[number] }) {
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
        <Folder
          label={t(`memories.${props.memory.key}.title`)}
          color={props.memory.color}
          variant="glass"
          webgl={!phone()}
          intro={false}
          tabPosition="right"
          size={size()}
          zoomScale={1.9}
          draggable={canDrag()}
          items={props.memory.images.map((image) => ({ image, alt: t(`memories.${props.memory.key}.title`) }))}
        />
        <p class="mt-8 w-full max-w-[260px] text-base text-ink-muted">{t(`memories.${props.memory.key}.desc`)}</p>
      </li>
    );
  }

  return (
    <section class="pt-[180px] pb-40 phone:py-[110px]" id="studio" aria-label={t('memories.region')}>
      <div class="text-center">
        <SectionTitle>
          <Rich text={t('memories.title')} />
        </SectionTitle>
      </div>

      <ul class="mt-24 grid grid-cols-3 justify-items-center gap-x-10 gap-y-28 max-[899px]:grid-cols-2 phone:mt-24 phone:grid-cols-1 phone:gap-y-44">
        <For each={MEMORIES}>{(memory) => <MemoryCard memory={memory} />}</For>
      </ul>
    </section>
  );
}
