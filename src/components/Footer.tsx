import { Mark } from './icons';

export default function Footer() {
  return (
    <footer class="footer">
      <a href="#hero" class="footer__mark" aria-label="Loop & Needle home">
        <Mark />
      </a>

      <div class="footer__groups">
        <div class="footer__group">
          <span class="footer__label">Merch</span>
          <a href="#merch" class="pill">Completed runs</a>
        </div>
        <div class="footer__group">
          <span class="footer__label">Studio</span>
          <a href="#studio" class="pill">Our machines</a>
        </div>
        <div class="footer__group">
          <span class="footer__label">Order</span>
          <a href="#commission" class="pill">Get a quote</a>
        </div>
      </div>

      <p class="footer__copy">© Loop &amp; Needle Studio 2025</p>
    </footer>
  );
}
