import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './src/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: 'mail',
    compatibilityDate: '2026-12-16',
    entrypoint,
    env: {
      EMAIL: bindings.sendEmail({
        allowedSenderAddresses: ['info@mileofthreads.com'],
      }),
      MAIL_FROM: bindings.text('info@mileofthreads.com'),
      MAIL_TO: bindings.text('info@mileofthreads.com'),
      TURNSTILE_SECRET: bindings.secret(),
    },
  },
})
