import { For } from 'solid-js';
import { MERCH } from '../data/studio';
import { reveal } from '../lib/reveal';

export default function Merch() {
  return (
    <section class="merch-section" id="merch" aria-label="Completed merch showcase">
      <div class="merch-header">
        <h2 class="section-title">
          Completed <span class="curvy-accent">merch</span>
          <br />
          ready to wear
        </h2>
        <p class="merch-header__sub">
          Every garment is digitized in-house, test-stitched on matching fabric, and run on
          industrial multi-head machines for crisp, repeatable detail.
        </p>
      </div>

      {/* Chess order: even rows flip via CSS (row-reverse). */}
      <div class="merch-chess">
        <For each={MERCH}>
          {(item) => (
            <article class="merch-row" ref={reveal}>
              <div class="merch-row__media">
                <img
                  class="merch-row__img"
                  src={item.img}
                  alt={item.alt}
                  width="800"
                  height="600"
                />
              </div>
              <div class="merch-row__content">
                <span class="merch-row__tag">{item.tag}</span>
                <h3 class="merch-row__title">{item.title}</h3>
                <p class="merch-row__desc">{item.desc}</p>
                <div class="merch-row__meta">
                  <For each={item.specs}>{(spec) => <span class="merch-spec">{spec}</span>}</For>
                </div>
              </div>
            </article>
          )}
        </For>
      </div>
    </section>
  );
}
