import { For, Match, Show, Switch, createSignal, createStore, type ParentProps } from 'solid-js';
import { t } from '../i18n';
import { ArrowLeft, ArrowRight, Upload } from './icons';
import JellyRadio from './JellyRadio';
import { Pill } from './Pill';
import { Turnstile } from './Turnstile';

const ITEMS = ['tshirt', 'polo', 'hoodie', 'sweatshirt', 'longsleeve', 'other'] as const;
const SPOTS = ['frontS', 'frontM', 'frontL', 'backS', 'backM', 'backL', 'other'] as const;
const CHANNELS = ['telegram', 'email', 'phone'] as const;
const STEP_IDS = [1, 2, 3, 4, 5, 6] as const;
const LAST = STEP_IDS.length - 1;
const MAX_QTY = 100000;

type Channel = (typeof CHANNELS)[number];
type ErrKey = 'pick' | 'file' | 'notes' | 'captcha' | Channel;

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

function StepHead(props: { n: (typeof STEP_IDS)[number] }) {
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
    items: [] as string[],
    qty: 1,
    spots: [] as string[],
    upload: false,
    describe: false,
    notes: '',
    channel: 'telegram' as Channel,
    contact: '',
    urgent: false,
  });

  const touch = () => setError('');

  const toggle = (key: 'items' | 'spots', value: string) => {
    setForm((s) => {
      const i = s[key].indexOf(value);
      if (i < 0) s[key].push(value);
      else s[key].splice(i, 1);
    });
    touch();
  };

  const setQty = (n: number) => {
    setForm((s) => {
      s.qty = Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1));
    });
  };

  const check = (n: number): ErrKey | '' => {
    switch (n) {
      case 0:
        return form.owner ? '' : 'pick';
      case 1:
        return form.items.length ? '' : 'pick';
      case 3:
        return form.spots.length ? '' : 'pick';
      case 4:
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
      s.items = [];
      s.qty = 1;
      s.spots = [];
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

  const channelItems = () => CHANNELS.map((c) => ({ value: c, label: t(`quote.q6.${c}`) }));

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
                <div class="flex flex-wrap gap-2.5" role="group" aria-label={t('quote.q2.title')}>
                  <For each={ITEMS}>
                    {(it) => (
                      <Choice on={form.items.includes(it)} onClick={() => toggle('items', it)}>
                        {t(`quote.q2.${it}`)}
                      </Choice>
                    )}
                  </For>
                </div>
              </Match>

              <Match when={step() === 2}>
                <StepHead n={3} />
                <div class="flex items-center gap-3">
                  <button
                    type="button"
                    class="flex size-11 items-center justify-center rounded-full bg-pill text-2xl leading-none font-bold text-ink transition-[background-color,scale] duration-[150ms,120ms] ease-snappy hover:bg-pill/80 active:scale-95"
                    aria-label={t('quote.q3.dec')}
                    onClick={() => setQty(form.qty - 1)}
                  >
                    −
                  </button>
                  <input
                    class="h-11 w-28 rounded-pill bg-pill text-center text-xl font-bold text-ink"
                    type="number"
                    inputmode="numeric"
                    min="1"
                    max={MAX_QTY}
                    name="quantity"
                    aria-label={t('quote.q3.label')}
                    value={form.qty}
                    onInput={(e) => {
                      const n = e.currentTarget.valueAsNumber;
                      if (Number.isFinite(n)) setForm((s) => {
                        s.qty = Math.min(MAX_QTY, Math.max(1, Math.round(n)));
                      });
                    }}
                    onBlur={(e) => {
                      e.currentTarget.value = String(form.qty);
                    }}
                  />
                  <button
                    type="button"
                    class="flex size-11 items-center justify-center rounded-full bg-pill text-2xl leading-none font-bold text-ink transition-[background-color,scale] duration-[150ms,120ms] ease-snappy hover:bg-pill/80 active:scale-95"
                    aria-label={t('quote.q3.inc')}
                    onClick={() => setQty(form.qty + 1)}
                  >
                    +
                  </button>
                  <span class="text-base text-ink-muted">{t('quote.q3.unit')}</span>
                </div>
              </Match>

              <Match when={step() === 3}>
                <StepHead n={4} />
                <div class="flex flex-wrap gap-2.5" role="group" aria-label={t('quote.q4.title')}>
                  <For each={SPOTS}>
                    {(s) => (
                      <Choice on={form.spots.includes(s)} onClick={() => toggle('spots', s)}>
                        {t(`quote.q4.${s}`)}
                      </Choice>
                    )}
                  </For>
                </div>
              </Match>

              <Match when={step() === 4}>
                <StepHead n={5} />
                <div class="flex flex-wrap gap-2.5" role="group" aria-label={t('quote.q5.title')}>
                  <Choice
                    on={form.upload}
                    onClick={() => {
                      setForm((s) => {
                        s.upload = !s.upload;
                      });
                      touch();
                    }}
                  >
                    {t('quote.q5.upload')}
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
                    {t('quote.q5.describe')}
                  </Choice>
                </div>

                <Show when={form.upload}>
                  <label class="mt-5 flex cursor-pointer flex-col items-center gap-1.5 rounded-preview border-2 border-dashed border-ink/20 bg-pill/60 px-6 py-7 text-center transition-colors duration-150 hover:border-ink/40 hover:bg-pill/80 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                    <Upload class="size-6 text-ink" />
                    <span class="text-base font-bold text-ink">{t('quote.q5.drop')}</span>
                    <span class="text-caption text-ink-muted">{t('quote.q5.dropHint')}</span>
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
                            aria-label={t('quote.q5.remove', { name: f.name })}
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
                    {t('quote.q5.notes')}
                  </label>
                  <textarea
                    id="reqNotes"
                    name="notes"
                    rows="4"
                    class="mt-2 w-full resize-y rounded-preview bg-pill px-5 py-3 text-base text-ink placeholder:text-ink-placeholder"
                    placeholder={t('quote.q5.notesPlaceholder')}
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
                <StepHead n={6} />
                <div class="-mx-4">
                  <JellyRadio
                    ariaLabel={t('quote.q6.title')}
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
                  {t(`quote.q6.${form.channel}`)}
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
                  placeholder={t(`quote.q6.ph.${form.channel}`)}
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
                  {t('quote.q6.urgent')}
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
