import { createSignal, For, Match, onSettled, Show, Switch } from 'solid-js';
import { LOCALES, LOCALE_LABELS, locale, setLocale, t } from '../i18n';
import { auto, toggleAuto } from '../state/auto';
import { theme, toggleTheme } from '../state/theme';
import { cycleWeather, weather } from '../state/weather';
import GlideSelect from './GlideSelect';
import { Auto, Cloud, CloudRain, CloudSun, Moon, Snowflake, Sun, Sunrise, Sunset } from './icons';
import JellyRadio from './JellyRadio';
import Logo from './Logo';

const NAV_IDS = ['services', 'studio', 'partners', 'commission'] as const;
const NAV_LABEL_KEYS = { services: 'nav.services', studio: 'nav.studio', partners: 'nav.partners', commission: 'nav.order' } as const;

const navItems = () => NAV_IDS.map((value) => ({ value, label: t(NAV_LABEL_KEYS[value]) }));
const langOptions = LOCALES.map((value) => ({ value, label: LOCALE_LABELS[value] }));

// Fraction of the viewport height past which a section counts as "current".
const SPY_LINE = 0.4;

export default function Header() {
  const [active, setActive] = createSignal<string>(NAV_IDS[0]);
  // Phone only: the burger menu.
  const [open, setOpen] = createSignal(false);
  let navEl: HTMLElement | undefined;
  let locked = false;
  let unlockTimer: ReturnType<typeof setTimeout> | undefined;

  const unlock = () => {
    locked = false;
    clearTimeout(unlockTimer);
  };

  const spy = () => {
    if (locked) return;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current: string = NAV_IDS[0];
    if (atBottom) current = NAV_IDS[NAV_IDS.length - 1];
    else {
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * SPY_LINE) current = id;
      }
    }
    setActive(current);
  };

  const jump = (id: string) => {
    setOpen(false);
    setActive(id);
    locked = true;
    clearTimeout(unlockTimer);
    // `scrollend` isn't everywhere; the timer is the fallback.
    unlockTimer = setTimeout(unlock, 1200);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  onSettled(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(spy);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('scrollend', unlock);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (open() && !navEl?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    spy();
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(unlockTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('scrollend', unlock);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  });

  return (
    <nav
      ref={navEl}
      aria-label={t('nav.primary')}
      class="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-x-4 px-gutter pt-6 transition-opacity duration-450 delay-900 ease-snappy js:opacity-0 ready:opacity-100 phone:pt-4"
    >
      <Logo />
      <div class="flex items-center gap-2">
        <div class="phone:hidden">
          <JellyRadio
            ariaLabel={t('nav.jump')}
            items={navItems()}
            value={active()}
            chipColor="var(--color-pill)"
            activeColor="var(--color-ink)"
            textColor="var(--color-ink)"
            activeTextColor="#eaeaeb"
            onChange={jump}
          />
        </div>
        <div class="contents [&_button]:h-9 [&_button]:px-4 phone:hidden">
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
        <button
          type="button"
          class="flex size-9 shrink-0 items-center justify-center text-pill drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-[opacity,scale,color] duration-150 ease-snappy hover:opacity-70 active:scale-90 aria-pressed:text-[#ffd166]"
          aria-label={t('nav.auto')}
          title={t('nav.auto')}
          aria-pressed={auto() ? 'true' : 'false'}
          onClick={toggleAuto}
        >
          <Auto class="size-5" />
        </button>
        <Show when={!auto()}>
          <button
            type="button"
            class="flex size-9 shrink-0 items-center justify-center text-pill drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-[opacity,scale] duration-150 ease-snappy hover:opacity-70 active:scale-90"
            aria-label={t('nav.theme')}
            title={t('nav.theme')}
            onClick={toggleTheme}
          >
            <Switch>
              <Match when={theme() === 'night'}>
                <Moon class="size-5" />
              </Match>
              <Match when={theme() === 'dawn'}>
                <Sunrise class="size-5" />
              </Match>
              <Match when={theme() === 'day'}>
                <Sun class="size-5" />
              </Match>
              <Match when={theme() === 'sunset'}>
                <Sunset class="size-5" />
              </Match>
            </Switch>
          </button>
          <button
            type="button"
            class="flex size-9 shrink-0 items-center justify-center text-pill drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)] transition-[opacity,scale] duration-150 ease-snappy hover:opacity-70 active:scale-90"
            aria-label={t('nav.weather')}
            title={t('nav.weather')}
            onClick={cycleWeather}
          >
            <Switch>
              <Match when={weather() === 'clear'}>
                <CloudSun class="size-5" />
              </Match>
              <Match when={weather() === 'overcast'}>
                <Cloud class="size-5" />
              </Match>
              <Match when={weather() === 'rain'}>
                <CloudRain class="size-5" />
              </Match>
              <Match when={weather() === 'snow'}>
                <Snowflake class="size-5" />
              </Match>
            </Switch>
          </button>
        </Show>
        <button
          type="button"
          class="hidden size-11 items-center justify-center rounded-full bg-pill text-ink transition-[background-color,scale] duration-[150ms,120ms] ease-snappy active:scale-95 phone:flex"
          aria-label={t('nav.menu')}
          aria-expanded={open() ? 'true' : 'false'}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open())}
        >
          <span class="relative block h-3 w-5" aria-hidden="true">
            <span class="absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform duration-300 ease-snappy in-aria-expanded:translate-y-[5px] in-aria-expanded:rotate-45" />
            <span class="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current transition-transform duration-300 ease-snappy in-aria-expanded:-translate-y-[5px] in-aria-expanded:-rotate-45" />
          </span>
        </button>
      </div>

      <ul
        id="mobile-menu"
        data-open={open() ? '' : undefined}
        aria-label={t('nav.jump')}
        class="invisible absolute inset-x-gutter top-full mt-2 hidden -translate-y-2 flex-col gap-1 rounded-quote bg-pill/90 p-2 opacity-0 shadow-lg backdrop-blur-xl transition-[opacity,translate,visibility] duration-250 ease-snappy phone:flex data-open:visible data-open:translate-y-0 data-open:opacity-100"
      >
        <For each={navItems()}>
          {(item) => (
            <li>
              <button
                type="button"
                aria-current={active() === item.value ? 'true' : undefined}
                class="h-12 w-full rounded-pill px-5 text-left text-base font-bold text-ink transition-colors duration-150 aria-current:bg-ink aria-current:text-pill"
                onClick={() => jump(item.value)}
              >
                {item.label}
              </button>
            </li>
          )}
        </For>
        <li class="mt-1 flex gap-1 border-t border-ink/10 px-1 pt-3 pb-1" role="group" aria-label={t('nav.language')}>
          <For each={LOCALES}>
            {(code) => (
              <button
                type="button"
                aria-pressed={locale() === code ? 'true' : 'false'}
                class="h-10 flex-1 rounded-pill bg-pill text-sm font-bold text-ink transition-colors duration-150 aria-pressed:bg-ink aria-pressed:text-pill"
                onClick={() => setLocale(code)}
              >
                {LOCALE_LABELS[code]}
              </button>
            )}
          </For>
        </li>
      </ul>
    </nav>
  );
}
