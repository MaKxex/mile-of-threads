import { LOCALES, LOCALE_LABELS, locale, setLocale, t } from '../i18n';
import GlideSelect from './GlideSelect';
import JellyRadio from './JellyRadio';
import Logo from './Logo';

const NAV_IDS = ['merch', 'studio', 'partners', 'commission'] as const;
const NAV_LABEL_KEYS = { merch: 'nav.merch', studio: 'nav.studio', partners: 'nav.partners', commission: 'nav.order' } as const;

const navItems = () => NAV_IDS.map((value) => ({ value, label: t(NAV_LABEL_KEYS[value]) }));
const langOptions = LOCALES.map((value) => ({ value, label: LOCALE_LABELS[value] }));

export default function Header() {
  return (
    <nav
      aria-label={t('nav.primary')}
      class="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 px-gutter pt-6 transition-opacity duration-450 delay-900 ease-snappy js:opacity-0 ready:opacity-100 phone:flex-wrap phone:pt-[18px]"
    >
      <Logo />
      <div class="flex items-center gap-2 phone:flex-wrap">
        <JellyRadio
          ariaLabel={t('nav.jump')}
          items={navItems()}
          chipColor="var(--color-pill)"
          activeColor="var(--color-ink)"
          textColor="var(--color-ink)"
          activeTextColor="#ffffff"
          onChange={(id) =>
            document.getElementById(id)?.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
            })
          }
        />
        <div class="contents [&_button]:h-9 [&_button]:px-4">
          <GlideSelect
            ariaLabel={t('nav.language')}
            options={langOptions}
            value={locale()}
            onChange={setLocale}
            // Match the nav pills: 36px tall, fully rounded, 16px side padding, same hover tint.
            radius={22}
            jelly
            surfaceColor="var(--color-pill)"
            highlightColor="color-mix(in srgb, var(--color-ink) 11%, var(--color-pill))"
            textColor="var(--color-ink)"
            accentColor="var(--color-ink)"
            align="right"
            menuWidth={0}
          />
        </div>
      </div>
    </nav>
  );
}
