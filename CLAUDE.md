# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Solid 2.0

This is a **Solid 2.0** app (`solid-js` ^2, `@solidjs/web`, `@solidjs/router` ^2), not 1.x. Read `AGENTS.md` before writing components — it lists the 1.x → 2.0 API changes (two-argument `createEffect`, store setters via draft, `<Loading>`/`<Errored>`, `onSettled`, etc.) and is the authoritative reference. Full reference: `node_modules/solid-js/CHEATSHEET.md`.

## Commands

Package manager is pnpm (lockfile present); any manager works.

- `pnpm dev` — Vite dev server on http://localhost:3000
- `pnpm build` — static build to `dist/client` (shell is prerendered; no server)
- `pnpm serve` — preview the production build
- `pnpm test` — vitest (jsdom); watch mode by default. Single file: `pnpm vitest run src/components/Counter.test.tsx`; single test: add `-t "name"`
- `pnpm lint` — `oxlint src` with `eslint-plugin-solid` v2 rules (`oxlint.config.ts`)

TypeScript is `noEmit`; there's no typecheck script — run `pnpm tsc` if needed.

## Architecture

Turnkey `@solidjs/vite-plugin` mode (`start: true` in `vite.config.ts`): there is **no `index.html` and no mount/entry file**. The plugin generates entries around two conventions:

- `src/App.tsx` — the app root. Renders the `<Router>` (from `src/router.ts`) around a shared nav and a `<Loading>` boundary that wraps `props.children`.
- `src/Document.tsx` — the HTML document shell, compiled only into the prerendered static shell (zero client JS). Site-wide `<head>` tags go here; per-page tags use `<Title>` from `@solidjs/meta` inside route modules.

### File-system routing

`fileRoutes()` from `filesystem-routing/vite` scans `src/routes` and exposes the `virtual:file-routes` module (types in the generated `file-routes.d.ts`). `src/router.ts` feeds it through `@solidjs/router/fs` into `createRouter`, and re-exports `Router` and typed `paths` — use `paths()` / `paths.users()` for links instead of string literals.

- `index.tsx` → `/`, `users/index.tsx` → `/users`, `users/[id].tsx` → `/users/:id`, `[...404].tsx` → catch-all.
- `users.tsx` next to a `users/` directory is a **layout** wrapping everything inside it.
- A file is a route only if it has a **default export**; it may also export a `route` config (e.g. `preload`).
- Routes are code-split automatically. `vite.config.ts` passes `extensions: ['.jsx', '.tsx']` so the plugin also compiles the `?pick=` route-module ids — keep that if editing the config.

### Data loading

Pattern in `src/routes/users/[id].tsx`: an async `query()` from `@solidjs/router` read via `createMemo`, suspended by the `<Loading>` boundary in `App.tsx`. `query()` caches by key so `route.preload` and render share one request. Data is the local `src/data/users.json`.

### SSR

Off by default (static output). Adding `ssr: true` next to `start: true` in `vite.config.ts` enables streaming SSR without changing app code; use `start: { nodeServer: true }` for a runnable `dist/server/node.js`. Under SSR, use absolute URLs and don't `fetch` your own origin from the server.

## Testing

Vitest + `@solidjs/testing-library` + jsdom, setup in `vitest-setup.ts`; tests live next to the code as `*.test.tsx` (see `src/components/Counter.test.tsx`). Solid 2.0 batches updates per microtask, so call `flush()` after firing events and before asserting on the DOM.
