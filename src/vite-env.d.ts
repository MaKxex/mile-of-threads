/// <reference types="vite/client" />
/// <reference types="../file-routes.d.ts" />

interface ImportMetaEnv {
  readonly VITE_TURNSTILE_SITE_KEY?: string;
  readonly VITE_WEATHER_URL?: string;
}
