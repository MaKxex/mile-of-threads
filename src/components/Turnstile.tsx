import { onSettled } from 'solid-js';

export type TurnstileVariant = 'auto' | 'visible' | 'on-demand';
type TurnstileTheme = 'light' | 'dark' | 'auto';
type TurnstileSize = 'normal' | 'compact' | 'flexible';
type TurnstileRetry = 'auto' | 'never';
type TurnstileRefresh = 'auto' | 'manual' | 'never';

export interface TurnstileControls {
  widgetId: string;
  reset: () => void;
  execute: () => void;
  getResponse: () => string | undefined;
}

export interface TurnstileProps {
  sitekey?: string;
  /** Uses Cloudflare's always-pass test sitekey instead of the configured key. */
  testing?: boolean;
  /** auto = hidden background challenge, visible only if interaction is needed. */
  variant?: TurnstileVariant;
  theme?: TurnstileTheme;
  size?: TurnstileSize;
  language?: string;
  action?: string;
  cData?: string;
  tabIndex?: number;
  responseField?: boolean;
  responseFieldName?: string;
  retry?: TurnstileRetry;
  retryInterval?: number;
  refreshExpired?: TurnstileRefresh;
  refreshTimeout?: TurnstileRefresh;
  feedbackEnabled?: boolean;
  offlabelShowPrivacy?: boolean;
  offlabelShowHelp?: boolean;
  class?: string;
  onVerify: (token: string) => void;
  onLoad?: (controls: TurnstileControls) => void;
  onError?: (errorCode?: string) => void;
  onExpire?: () => void;
  onTimeout?: () => void;
  onBeforeInteractive?: () => void;
  onAfterInteractive?: () => void;
  onUnsupported?: () => void;
}

interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  remove(widgetId: string): void;
  reset(widgetId: string): void;
  execute(widgetId: string): void;
  getResponse(widgetId: string): string | undefined;
}

type TurnstileWindow = Window & {
  turnstile?: TurnstileApi;
  __turnstileOnLoad?: () => void;
};

const SCRIPT_ID = 'cf-turnstile-api';
const SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__turnstileOnLoad';
const TEST_SITE_KEY = '1x00000000000000000000AA';

const VARIANT_OPTIONS: Record<
  TurnstileVariant,
  Pick<Record<string, unknown>, 'appearance' | 'execution'>
> = {
  auto: { appearance: 'interaction-only', execution: 'render' },
  visible: { appearance: 'always', execution: 'render' },
  'on-demand': { appearance: 'execute', execution: 'execute' },
};

let scriptPromise: Promise<TurnstileApi> | undefined;

function loadTurnstile(): Promise<TurnstileApi> {
  const w = window as TurnstileWindow;
  if (w.turnstile) return Promise.resolve(w.turnstile);
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<TurnstileApi>((resolve, reject) => {
    w.__turnstileOnLoad = () => {
      if (w.turnstile) resolve(w.turnstile);
      else reject(new Error('Turnstile API is unavailable'));
    };

    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener('error', () => {
      scriptPromise = undefined;
      script.remove();
      reject(new Error('Failed to load Turnstile'));
    });
    document.head.appendChild(script);
  });

  return scriptPromise;
}

export function Turnstile(props: TurnstileProps) {
  let containerEl: HTMLDivElement | undefined;
  let widgetId: string | undefined;

  onSettled(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;
    let api: TurnstileApi | undefined;

    const options = (): Record<string, unknown> => {
      const variant = VARIANT_OPTIONS[props.variant ?? 'auto'];
      const sitekey =
        props.testing || import.meta.env.DEV
          ? TEST_SITE_KEY
          : (props.sitekey ?? import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '');
      const opts: Record<string, unknown> = {
        sitekey,
        theme: props.theme ?? 'light',
        size: props.size ?? 'normal',
        appearance: variant.appearance,
        execution: variant.execution,
        callback: (token: string) => {
          if (!cancelled) props.onVerify(token);
        },
        'error-callback': (errorCode?: string) => {
          if (!cancelled) props.onError?.(errorCode);
        },
        'expired-callback': () => {
          if (!cancelled) props.onExpire?.();
        },
        'timeout-callback': () => {
          if (!cancelled) props.onTimeout?.();
        },
        'before-interactive-callback': () => {
          if (!cancelled) props.onBeforeInteractive?.();
        },
        'after-interactive-callback': () => {
          if (!cancelled) props.onAfterInteractive?.();
        },
        'unsupported-callback': () => {
          if (!cancelled) props.onUnsupported?.();
        },
      };

      if (props.language !== undefined) opts.language = props.language;
      if (props.action !== undefined) opts.action = props.action;
      if (props.cData !== undefined) opts.cData = props.cData;
      if (props.tabIndex !== undefined) opts.tabindex = props.tabIndex;
      if (props.responseField !== undefined) opts['response-field'] = props.responseField;
      if (props.responseFieldName !== undefined) opts['response-field-name'] = props.responseFieldName;
      if (props.retry !== undefined) opts.retry = props.retry;
      if (props.retryInterval !== undefined) opts['retry-interval'] = props.retryInterval;
      if (props.refreshExpired !== undefined) opts['refresh-expired'] = props.refreshExpired;
      if (props.refreshTimeout !== undefined) opts['refresh-timeout'] = props.refreshTimeout;
      if (props.feedbackEnabled !== undefined) opts['feedback-enabled'] = props.feedbackEnabled;
      if (props.offlabelShowPrivacy !== undefined) opts['offlabel-show-privacy'] = props.offlabelShowPrivacy;
      if (props.offlabelShowHelp !== undefined) opts['offlabel-show-help'] = props.offlabelShowHelp;

      return opts;
    };

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !containerEl) return;
        api = turnstile;
        const id = turnstile.render(containerEl, options());
        widgetId = id;
        props.onLoad?.({
          widgetId: id,
          reset: () => turnstile.reset(id),
          execute: () => turnstile.execute(id),
          getResponse: () => turnstile.getResponse(id),
        });
      })
      .catch(() => {
        if (!cancelled) props.onError?.();
      });

    return () => {
      cancelled = true;
      if (widgetId && api) api.remove(widgetId);
      widgetId = undefined;
    };
  });

  return (
    <div
      ref={(el) => {
        containerEl = el;
      }}
      class={props.class}
    />
  );
}
