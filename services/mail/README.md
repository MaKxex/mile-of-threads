```txt
npm install
npm run dev
```

```txt
npm run deploy
```

Bindings are declared in `cloudflare.config.ts`. To generate the `Env` type from it, run:

```txt
npm run typecheck
```

## Emails

- `src/emails/request-received.tsx` — client confirmation, in the user's language (`en`, `ru`, `lv`).
- `src/emails/request-internal.tsx` — studio notification: Russian interface copy, with the user's answers and notes in the user's language.

Preview them locally:

```txt
npm run email
```

Export static HTML:

```txt
npx react-email export --dir src/emails --outDir out
```

## Request endpoint

`POST /api/request` accepts JSON or `multipart/form-data` (`data` field with JSON + `files`), validates the payload with `src/schema.ts`, verifies the Turnstile token, and sends both emails through the `EMAIL` binding. The client confirmation is sent only when the contact channel is email. For local development copy `.dev.vars.example` to `.dev.vars`.
