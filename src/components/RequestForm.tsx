import { For, Match, Show, Switch, createSignal, createStore, type ParentProps } from 'solid-js';
import { t } from '../i18n';
import { ArrowLeft, ArrowRight, Upload } from './icons';
import JellyRadio from './JellyRadio';
import { Pill } from './Pill';
import PlacementPicker from './PlacementPicker';
import { Turnstile } from './Turnstile';

const ITEMS = ['tshirt', 'hoodie', 'sweatshirt', 'longsleeve', 'patches', 'shopper', 'other'] as const;
const ITEM_IMAGES: Record<Item, string> = {
  tshirt: '/blank/blank-tee.png',
  hoodie: '/blank/blank-hoodie.png',
  sweatshirt: '/blank/blank-sweatshirt.png',
  longsleeve: '/blank/blank-longsleave.png',
  patches: '/blank/patches.png',
  shopper: '/blank/blank-shoper.png',
  other: '/hero-work-4.webp',
};
const PATCH_SIZES = ['s', 'm', 'l'] as const;
const CHANNELS = ['telegram', 'email', 'phone'] as const;
const STEP_IDS = [1, 2, 3, 4, 5] as const;
const LAST = STEP_IDS.length - 1;
const MAX_QTY = 100000;

type Item = (typeof ITEMS)[number];
type PatchSize = (typeof PATCH_SIZES)[number];
type Channel = (typeof CHANNELS)[number];
type ErrKey = 'pick' | 'placement' | 'file' | 'notes' | 'captcha' | Channel;

const EMPTY_ITEMS = (): Record<Item, number> => ({
  tshirt: 0,
  hoodie: 0,
  sweatshirt: 0,
  longsleeve: 0,
  patches: 0,
  shopper: 0,
  other: 0,
});

const EMPTY_PLACEMENTS = (): Record<Item, string[]> => ({
  tshirt: [],
  hoodie: [],
  sweatshirt: [],
  longsleeve: [],
  patches: [],
  shopper: [],
  other: [],
});

const FIELD_TYPE: Record<Channel, 'text' | 'email' | 'tel'> = { telegram: 'text', email: 'email', phone: 'tel' };
const FIELD_AUTOCOMPLETE: Record<Channel, string> = { telegram: 'off', email: 'email', phone: 'tel' };

function contactOk(channel: Channel, value: string) {
  const v = value.trim();
  if (channel === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  if (channel === 'telegram') return /^@?\w{5,32}$/.test(v);
  const digits = v.replace(/\D/g, '').length;
  return /^\+?[\d\s()-]+$/.test(v) && digits >= 7 && digits <= 15;
}

function Choice(props: ParentProps<{ on: boolean; radio?: boolean; onClick: () => void }>) {
  return (
    <button
      type="button"
      role={props.radio ? 'radio' : undefined}
      aria-checked={props.radio ? (props.on ? 'true' : 'false') : undefined}
      aria-pressed={props.radio ? undefined : props.on ? 'true' : 'false'}
      class={[
        'h-11 rounded-pill px-6 text-base font-bold transition-[background-color,color,scale] duration-[150ms,150ms,120ms] ease-snappy active:scale-98',
        props.on ? 'bg-ink text-pill' : 'bg-pill text-ink hover:bg-pill/80',
      ]}
      onClick={() => props.onClick()}
    >
      {props.children}
    </button>
  );
}

function StepHead(props: { n: number }) {
  return (
    <>
      <h3 class="text-xl/7 font-bold text-ink">{t(`quote.q${props.n}.title`)}</h3>
      <p class="mt-1 mb-5 text-sm text-ink-muted">{t(`quote.q${props.n}.hint`)}</p>
    </>
  );
}

export default function RequestForm() {
  const [step, setStep] = createSignal(0);
  const [done, setDone] = createSignal(false);
  const [error, setError] = createSignal<ErrKey | ''>('');
  const [files, setFiles] = createSignal<File[]>([]);
  const [captchaToken, setCaptchaToken] = createSignal('');
  const [form, setForm] = createStore({
    owner: '' as '' | 'ours' | 'own',
    items: EMPTY_ITEMS(),
    placements: EMPTY_PLACEMENTS(),
    patchSize: '' as '' | PatchSize,
    upload: false,
    describe: false,
    notes: '',
    channel: 'telegram' as Channel,
    contact: '',
    urgent: false,
  });

  const touch = () => setError('');

  const toggleSpot = (item: Item, value: string) => {
    setForm((s) => {
      const list = s.placements[item];
      const i = list.indexOf(value);
      if (i < 0) list.push(value);
      else list.splice(i, 1);
    });
    touch();
  };

  const setPatchSize = (size: PatchSize) => {
    setForm((s) => {
      s.patchSize = size;
    });
    touch();
  };

  const stepItem = (item: Item, delta: number) => {
    setForm((s) => {
      s.items[item] = Math.min(MAX_QTY, Math.max(0, s.items[item] + delta));
    });
    touch();
  };

  const selectedItems = () => ITEMS.filter((it) => form.items[it] > 0);

  const check = (n: number): ErrKey | '' => {
    switch (n) {
      case 0:
        return form.owner ? '' : 'pick';
      case 1:
        return selectedItems().length ? '' : 'pick';
      case 2: {
        for (const it of selectedItems()) {
          if (it === 'patches') {
            if (!form.patchSize) return 'placement';
          } else if (!form.placements[it].length) {
            return 'placement';
          }
        }
        return '';
      }
      case 3:
        if (!form.upload && !form.describe) return 'pick';
        if (form.upload && !files().length) return 'file';
        if (form.describe && !form.notes.trim()) return 'notes';
        return '';
      case LAST:
        if (!contactOk(form.channel, form.contact)) return form.channel;
        if (!captchaToken()) return 'captcha';
        return '';
      default:
        return '';
    }
  };

  const next = () => {
    const problem = check(step());
    if (problem) {
      setError(problem);
      return;
    }
    if (step() === LAST) {
      setDone(true);
      return;
    }
    setStep(step() + 1);
  };

  const back = () => {
    touch();
    if (step() === LAST) setCaptchaToken('');
    setStep(Math.max(0, step() - 1));
  };

  const reset = () => {
    setForm((s) => {
      s.owner = '';
      s.items = EMPTY_ITEMS();
      s.placements = EMPTY_PLACEMENTS();
      s.patchSize = '';
      s.upload = false;
      s.describe = false;
      s.notes = '';
      s.channel = 'telegram';
      s.contact = '';
      s.urgent = false;
    });
    setFiles([]);
    setCaptchaToken('');
    setStep(0);
    setDone(false);
  };

  const channelItems = () => CHANNELS.map((c) => ({ value: c, label: t(`quote.q5.${c}`) }));

  return (
    <>
      <p class="text-base text-ink-muted">{t('quote.intro')}</p>

      <Show
        when={!done()}
        fallback={
          <div class="mt-9 flex flex-col items-start gap-5" role="status">
            <p class="text-xl/7 font-bold text-ink">{t('quote.thanks')}</p>
            <Pill onClick={reset}>{t('quote.again')}</Pill>
          </div>
        }
      >
        <form
          class="mt-8 flex flex-col"
          novalidate
          onSubmit={(e) => {
            e.preventDefault();
            next();
          }}
        >
          <p class="text-caption font-bold text-ink-muted" role="status">
            {t('quote.step', { n: step() + 1, total: STEP_IDS.length })}
          </p>
          <div class="mt-2 mb-7 flex gap-1.5" aria-hidden="true">
            <For each={STEP_IDS}>
              {(_, i) => (
                <span
                  class={['h-1.5 flex-1 rounded-full transition-colors duration-300', i() <= step() ? 'bg-ink' : 'bg-ink/12']}
                />
              )}
            </For>
          </div>

          <div class="min-h-56 phone:min-h-0">
            <Switch>
              <Match when={step() === 0}>
                <StepHead n={1} />
                <div class="flex flex-wrap gap-2.5" role="radiogroup" aria-label={t('quote.q1.title')}>
                  <For each={['ours', 'own'] as const}>
                    {(o) => (
                      <Choice
                        radio
                        on={form.owner === o}
                        onClick={() => {
                          setForm((s) => {
                            s.owner = o;
                          });
                          touch();
                        }}
                      >
                        {t(`quote.q1.${o}`)}
                      </Choice>
                    )}
                  </For>
                </div>
              </Match>

              <Match when={step() === 1}>
                <StepHead n={2} />
                <div class="grid grid-cols-3 gap-3 phone:grid-cols-2" role="group" aria-label={t('quote.q2.title')}>
                  <For each={ITEMS}>
                    {(it) => {
                      const name = () => t(`quote.q2.${it}`);
                      return (
                        <div
                          class={[
                            'flex flex-col overflow-hidden rounded-preview border-2 bg-pill/60 transition-[border-color,background-color] duration-200',
                            form.items[it] > 0 ? 'border-ink bg-pill' : 'border-transparent',
                          ]}
                          role="group"
                          aria-label={name()}
                        >
                          <img
                            class="aspect-square w-full object-contain"
                            src={ITEM_IMAGES[it]}
                            alt={name()}
                            loading="lazy"
                            draggable="false"
                          />
                          <div class="flex flex-1 flex-col gap-2 p-2.5">
                            <span class="text-sm leading-tight font-bold text-ink">{name()}</span>
                            <div class="mt-auto flex items-center justify-between gap-1.5">
                              <button
                                type="button"
                                class="flex size-8 shrink-0 items-center justify-center rounded-full bg-pill text-ink transition-[background-color,scale] duration-[150ms,120ms] ease-snappy hover:bg-card active:scale-95 disabled:cursor-default disabled:opacity-35 disabled:hover:bg-pill"
                                aria-label={t('quote.q2.dec', { item: name() })}
                                disabled={form.items[it] === 0}
                                onClick={() => stepItem(it, -1)}
                              >
                                <ArrowLeft class="size-3.5" />
                              </button>
                              <span class="flex items-baseline gap-1 text-base leading-none font-bold text-ink tabular-nums">
                                {form.items[it]}
                                <span class="text-caption font-normal text-ink-muted">{t('quote.q2.unit')}</span>
                              </span>
                              <button
                                type="button"
                                class="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink text-pill transition-[background-color,scale] duration-[150ms,120ms] ease-snappy hover:bg-ink/90 active:scale-95"
                                aria-label={t('quote.q2.inc', { item: name() })}
                                onClick={() => stepItem(it, 1)}
                              >
                                <ArrowRight class="size-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    }}
                  </For>
                </div>
              </Match>

              <Match when={step() === 2}>
                <StepHead n={3} />
                <div class="flex flex-col gap-5">
                  <For each={selectedItems()}>
                    {(it) => (
                      <Show
                        when={it === 'patches'}
                        fallback={
                          <div>
                            <div class="mb-3 flex items-baseline justify-between gap-3">
                              <h4 class="text-base font-bold text-ink">{t(`quote.q2.${it}`)}</h4>
                              <span class="text-caption text-ink-muted">
                                {form.items[it]} {t('quote.q2.unit')}
                              </span>
                            </div>
                            <PlacementPicker
                              label={t(`quote.q2.${it}`)}
                              selected={form.placements[it]}
                              onToggle={(s) => toggleSpot(it, s)}
                            />
                            <div class="mt-3 flex flex-wrap gap-2.5">
                              <Choice
                                on={form.placements[it].includes('other')}
                                onClick={() => toggleSpot(it, 'other')}
                              >
                                {t('quote.q3.other')}
                              </Choice>
                            </div>
                          </div>
                        }
                      >
                        <div>
                          <div class="mb-2 flex items-baseline justify-between gap-3">
                            <h4 class="text-base font-bold text-ink">{t('quote.q3.patchSize')}</h4>
                            <span class="text-caption text-ink-muted">
                              {form.items[it]} {t('quote.q2.unit')}
                            </span>
                          </div>
                          <p class="mb-3 text-sm text-ink-muted">{t('quote.q3.patchSizeHint')}</p>
                          <div class="flex flex-wrap gap-2.5" role="radiogroup" aria-label={t('quote.q3.patchSize')}>
                            <For each={PATCH_SIZES}>
                              {(size) => (
                                <Choice radio on={form.patchSize === size} onClick={() => setPatchSize(size)}>
                                  {t(`quote.q3.size.${size}`)}
                                </Choice>
                              )}
                            </For>
                          </div>
                        </div>
                      </Show>
                    )}
                  </For>
                </div>
              </Match>

              <Match when={step() === 3}>
                <StepHead n={4} />
                <div class="flex flex-wrap gap-2.5" role="group" aria-label={t('quote.q4.title')}>
                  <Choice
                    on={form.upload}
                    onClick={() => {
                      setForm((s) => {
                        s.upload = !s.upload;
                      });
                      touch();
                    }}
                  >
                    {t('quote.q4.upload')}
                  </Choice>
                  <Choice
                    on={form.describe}
                    onClick={() => {
                      setForm((s) => {
                        s.describe = !s.describe;
                      });
                      touch();
                    }}
                  >
                    {t('quote.q4.describe')}
                  </Choice>
                </div>

                <Show when={form.upload}>
                  <label class="mt-5 flex cursor-pointer flex-col items-center gap-1.5 rounded-preview border-2 border-dashed border-ink/20 bg-pill/60 px-6 py-7 text-center transition-colors duration-150 hover:border-ink/40 hover:bg-pill/80 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                    <Upload class="size-6 text-ink" />
                    <span class="text-base font-bold text-ink">{t('quote.q4.drop')}</span>
                    <span class="text-caption text-ink-muted">{t('quote.q4.dropHint')}</span>
                    <input
                      class="sr-only"
                      type="file"
                      name="files"
                      multiple
                      onChange={(e) => {
                        const picked = Array.from(e.currentTarget.files ?? []);
                        e.currentTarget.value = '';
                        setFiles((list) => [...list, ...picked]);
                        touch();
                      }}
                    />
                  </label>
                  <ul class="mt-3 flex flex-wrap gap-2">
                    <For each={files()}>
                      {(f, i) => (
                        <li class="flex h-9 max-w-full items-center gap-2 rounded-pill bg-pill pr-1.5 pl-4 text-sm text-ink">
                          <span class="truncate">{f.name}</span>
                          <button
                            type="button"
                            class="flex size-6 shrink-0 items-center justify-center rounded-full bg-pill text-base leading-none hover:bg-card"
                            aria-label={t('quote.q4.remove', { name: f.name })}
                            onClick={() => setFiles((list) => list.filter((_, idx) => idx !== i()))}
                          >
                            ×
                          </button>
                        </li>
                      )}
                    </For>
                  </ul>
                </Show>

                <Show when={form.describe}>
                  <label class="mt-5 block text-base font-bold text-ink" for="reqNotes">
                    {t('quote.q4.notes')}
                  </label>
                  <textarea
                    id="reqNotes"
                    name="notes"
                    rows="4"
                    class="mt-2 w-full resize-y rounded-preview bg-pill px-5 py-3 text-base text-ink placeholder:text-ink-placeholder"
                    placeholder={t('quote.q4.notesPlaceholder')}
                    value={form.notes}
                    onInput={(e) => {
                      const v = e.currentTarget.value;
                      setForm((s) => {
                        s.notes = v;
                      });
                      touch();
                    }}
                  />
                </Show>
              </Match>

              <Match when={step() === LAST}>
                <StepHead n={5} />
                <div class="-mx-4">
                  <JellyRadio
                    ariaLabel={t('quote.q5.title')}
                    items={channelItems()}
                    value={form.channel}
                    onChange={(v) => {
                      setForm((s) => {
                        s.channel = v as Channel;
                        s.contact = '';
                      });
                      touch();
                    }}
                    chipColor="var(--color-pill)"
                    activeColor="var(--color-ink)"
                    textColor="var(--color-ink)"
                    activeTextColor="#eaeaeb"
                  />
                </div>
                <label class="mt-4 block text-base font-bold text-ink" for="reqContact">
                  {t(`quote.q5.${form.channel}`)}
                </label>
                <input
                  id="reqContact"
                  name="contact"
                  class="mt-2 h-12 w-full max-w-100 rounded-pill bg-pill px-5 text-base text-ink placeholder:text-ink-placeholder"
                  type={FIELD_TYPE[form.channel]}
                  inputmode={form.channel === 'phone' ? 'tel' : form.channel === 'email' ? 'email' : 'text'}
                  autocomplete={FIELD_AUTOCOMPLETE[form.channel]}
                  autocapitalize="off"
                  spellcheck="false"
                  placeholder={t(`quote.q5.ph.${form.channel}`)}
                  value={form.contact}
                  onInput={(e) => {
                    const v = e.currentTarget.value;
                    setForm((s) => {
                      s.contact = v;
                    });
                    touch();
                  }}
                />
                <label class="mt-5 flex w-fit cursor-pointer items-center gap-3 text-base font-bold text-ink">
                  <input
                    class="size-5 accent-accent"
                    type="checkbox"
                    name="urgent"
                    checked={form.urgent}
                    onChange={(e) => {
                      const v = e.currentTarget.checked;
                      setForm((s) => {
                        s.urgent = v;
                      });
                    }}
                  />
                  {t('quote.q5.urgent')}
                </label>
                <Turnstile
                  variant="auto"
                  onVerify={(token) => {
                    setCaptchaToken(token);
                    if (error() === 'captcha') touch();
                  }}
                  onExpire={() => setCaptchaToken('')}
                  onError={() => setCaptchaToken('')}
                />
              </Match>
            </Switch>
          </div>

          <div class="mt-3 min-h-5 text-caption text-accent" role="alert">
            {error() ? t(`quote.err.${error() as ErrKey}`) : ''}
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-3">
            <Show when={step() > 0}>
              <Pill onClick={back} ink icon={<ArrowLeft />}>
                {t('quote.back')}
              </Pill>
            </Show>
            <Pill type="submit" ink solid icon={step() === LAST ? <Upload /> : <ArrowRight />} lift={step() === LAST}>
              {step() === LAST ? t('quote.submit') : t('quote.next')}
            </Pill>
          </div>
        </form>
      </Show>
    </>
  );
}
