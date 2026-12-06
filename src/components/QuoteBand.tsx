import { createSignal } from 'solid-js';
import { reveal } from '../lib/reveal';
import { Heart, Upload } from './icons';

export default function QuoteBand() {
  const [status, setStatus] = createSignal('');

  return (
    <section class="quote-band" id="testimonials">
      <div class="quote-card" id="commission" ref={reveal}>
        <p class="quote-card__text">
          “Loop &amp; Needle brought our 300-piece merch drop to life in ten days. The machine
          stitch density, bright pop colors, and razor-sharp 3D puff made every hoodie and cap
          feel like a collectible.”
        </p>
        <div class="quote-card__author">
          <span class="quote-card__badge" aria-hidden="true" />
          <div>
            <div class="quote-card__name">Maya Chen</div>
            <div class="quote-card__role">Creative Director, Fizz Pop Co.</div>
          </div>
        </div>

        <form
          class="subscribe-form"
          novalidate
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const email = new FormData(form).get('email')?.toString().trim() ?? '';
            if (!email.includes('@')) {
              setStatus('Please enter a valid email address.');
              return;
            }
            setStatus('Thanks! We will send our pricing guide and production slots shortly.');
            form.reset();
          }}
        >
          <div class="form-field">
            <label class="form-label" for="subName">Name</label>
            <input
              class="form-input"
              id="subName"
              name="name"
              type="text"
              placeholder="Your name"
              autocomplete="name"
            />
          </div>
          <div class="form-field">
            <label class="form-label" for="subEmail">Email</label>
            <input
              class="form-input"
              id="subEmail"
              name="email"
              type="email"
              placeholder="Your email"
              autocomplete="email"
              required
            />
          </div>
          <button type="submit" class="pill form-submit">
            <Upload class="pill__icon pill__icon--up" />
            <span>Request a quote</span>
          </button>
          <div class="form-status" role="status" aria-live="polite">
            {status()}
          </div>
        </form>
      </div>

      <a href="#merch" class="pill pill--sm quote-more">
        <Heart class="pill__icon" />
        <span>More Client Love</span>
      </a>
    </section>
  );
}
