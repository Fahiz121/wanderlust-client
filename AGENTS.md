<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

- Single-package Next.js App Router app in `src/app`; React 19, TypeScript, Tailwind CSS v4, shadcn/ui. Use npm (`package-lock.json`).
- No test runner, CI workflow, or formatter config exists. `npm run lint` is the only lint check.
- `README.md` is the stock create-next-app text; treat `package.json`, `next.config.ts`, and `src/` as authoritative.

## Commands

- `npm run dev` — dev server; Turbopack is the default.
- `npm run build` — production build; also type-checks.
- `npm run lint` — ESLint only, no type-check.
- `npx eslint <file-or-dir>` — lint a focused path.
- `npx next typegen` then `npx tsc --noEmit` — standalone typecheck (there is no `typecheck` script). Route helper types such as `LayoutProps<"/">` are generated into `.next/types`, so `tsc` alone fails on a clean checkout.
- `npm start` — serve a completed production build.

## Next.js 16.5 gotchas

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`.
- Cache Components makes routes dynamic by default. Cache with `"use cache"` plus `cacheLife`/`cacheTag`; wrap uncached request-time data in `<Suspense>`. Do not export `dynamic`, `dynamicParams`, `revalidate`, `fetchCache`, or `runtime`; they are removed/unsupported with `cacheComponents`.
- Synchronous request-time IO in server components (`new Date()`, `Date.now()`, `Math.random()`, `crypto.randomUUID()`) fails prerender; wrap it in `<Suspense>` and `await io()` from `next/cache`, or cache the value.
- `params` and `searchParams` are Promises. Prefer the generated global `PageProps<'/route'>` / `LayoutProps<'/route'>` helpers (see `src/app/layout.tsx`) over hand-written prop types.
- With partial prefetching, `<Link>` prefetches only the route's App Shell; use `prefetch={true}` when a link needs cached URL-specific data.
- `next/image`: use `preload` for LCP/hero images; `priority` is deprecated in Next 16.
- Tailwind v4 loads through the `@tailwindcss/turbopack` loader in `next.config.ts`; there is no `tailwind.config.*` or PostCSS config. Theme tokens live in `src/app/globals.css`.

## UI conventions

- shadcn/ui is configured with the `base-nova` style (`components.json`) and is built on `@base-ui/react`, not Radix. Preserve the existing `data-slot` + `cva` composition patterns in `src/components/ui/*`.
- Base UI uses `render={<Component />}` instead of Radix's `asChild`, and state attributes such as `data-open`/`data-closed`.
- Import `cn` from `"cn"` (as the UI files do) or `@/lib/utils`, which re-exports it. There is no local `clsx`/`tailwind-merge` setup.
- Use the `@/*` alias for `src/*`.
- `src/lib/highlighter.tsx` is a lazy Shiki highlighter using the JavaScript regex engine; add languages to its `languages` map instead of importing all of Shiki.
