import { createSignal, For } from 'solid-js';
import { FEATURE_TABS } from '../data/studio';
import { reveal } from '../lib/reveal';
import { Upload } from './icons';

export default function Features() {
  const [active, setActive] = createSignal(0);
  const current = () => FEATURE_TABS[active()]!;

  return (
    <section class="features" id="studio" aria-label="Studio craft">
      <div class="features__grid">
        <div class="feature-tabs" role="tablist" aria-label="Studio capabilities">
          <For each={FEATURE_TABS}>
            {(t, i) => (
              <button
                type="button"
                class={['feature-tab', { 'is-active': active() === i() }]}
                role="tab"
                aria-selected={active() === i() ? 'true' : 'false'}
                style={{ '--stagger': `${i() * 90}ms` }}
                ref={reveal}
                onClick={() => setActive(i())}
              >
                <span class="feature-tab__num">{i() + 1}</span>
                <span>{t.tab}</span>
              </button>
            )}
          </For>
        </div>

        <div class="feature-copy" role="tabpanel">
          <h2 class="section-title">{current().heading()}</h2>
          <p class="feature-copy__body">{current().body}</p>
          <div class="feature-copy__cta">
            <a href="#commission" class="pill">
              <Upload class="pill__icon pill__icon--up" />
              <span>Start a production run</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
