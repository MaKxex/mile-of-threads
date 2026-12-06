import { For } from 'solid-js';
import { STATS } from '../data/studio';
import { reveal } from '../lib/reveal';

export default function Stats() {
  return (
    <section class="stats-section" id="stats" aria-label="Studio numbers">
      <div class="stats-grid">
        <For each={STATS}>
          {(s) => (
            <div class="stat-card" ref={reveal}>
              <div class="stat-card__num">
                {s.num}
                <span class="curvy-accent">{s.unit}</span>
              </div>
              <div class="stat-card__label">{s.label}</div>
              <p class="stat-card__sub">{s.sub}</p>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
