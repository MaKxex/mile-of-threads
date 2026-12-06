import { For } from 'solid-js';
import { PartnerIcons } from './icons';

const PARTNERS = [
  { name: 'Fizz Pop Co.', icon: PartnerIcons.plus },
  { name: 'Sunbeam Club', icon: PartnerIcons.star },
  { name: 'Kiosk Skate', icon: PartnerIcons.square },
  { name: 'Peak Supply', icon: PartnerIcons.peak },
  { name: 'Soda Press', icon: PartnerIcons.drop },
  { name: 'Twin Looms', icon: PartnerIcons.rings },
];

export default function Partners() {
  return (
    <section class="partners-section" id="partners" aria-label="Our partners">
      <div class="partners-section__label">Trusted Worldwide</div>
      <h2 class="section-title partners-section__title">
        Our <span class="curvy-accent">partners</span>
      </h2>
      <div class="partners-grid">
        <For each={PARTNERS}>
          {(p) => (
            <div class="partner-pill">
              {p.icon()}
              <span>{p.name}</span>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
