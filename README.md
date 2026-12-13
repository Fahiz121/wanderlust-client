# Wanderlast

A travel discovery and booking front end built with the Next.js App Router. Wanderlast lets travelers browse curated destinations, view trip details, book a package, and manage their bookings, while authenticated users can publish, edit, and delete destinations.

> This repository contains the **client** only. It expects a Wanderlast Express API (default `http://localhost:8000`).

## Features

- **Marketing home page** with hero banner, featured destination carousel, "why choose us" section, testimonials carousel, and CTA.
- **Destination catalog** (`/destinations`) with search, category filter, sorting, loading skeletons, empty states, and image fallbacks.
- **Destination detail** (`/destinations/[id]`) with hero image, trip information, a sticky booking card, and Edit/Delete actions for authenticated users.
- **Add destination** (`/add-destination`) form backed by the API.
- **My bookings** (`/my-bookings`) with status badges, booking details, and a cancel flow.
- **Authentication** with email/password via Better Auth (MongoDB adapter + JWT plugin), including sign in, sign up, session-aware navbar, and protected routes.
- **Responsive UI** built on shadcn/ui (Base UI) with a cyan brand accent and Josefin Sans typography.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16.5 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4, shadcn/ui (`base-nova` style, Base UI primitives) |
| Icons | lucide-react |
| Carousels | Embla Carousel via shadcn `carousel` |
| Auth | Better Auth (MongoDB adapter, JWT plugin) |
| Database | MongoDB (users/sessions) |
| Language | TypeScript (strict) |

## Getting started

### Prerequisites

- Node.js 20.9+ (22 LTS recommended)
- npm (the repo uses `package-lock.json`)
- A running Wanderlast Express API, default `http://localhost:8000`
- A MongoDB connection string for Better Auth

### Install

```bash
npm install
```

### Configure environment

Create a `.env` (or `.env.local`) file in the project root. `.env*` files are git-ignored.

```dotenv
# Better Auth
BETTER_AUTH_SECRET=replace-with-a-long-random-string
BETTER_AUTH_URL=http://localhost:3000

# MongoDB (Better Auth user/session storage)
MONGODB_URI=mongodb://user:password@host:27017/?authSource=admin

# Wanderlast Express API
NEXT_BACKEND_URL=http://localhost:8000

# Optional public API base URL; defaults to http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:8000
```

`BETTER_AUTH_URL` must match the URL the app is served from. When deploying, set it to the public origin.

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Turbopack is the default bundler.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server with Turbopack |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve a completed production build |
| `npm run lint` | Run ESLint (no type-check) |

There is no test runner, CI workflow, or formatter configured. For a standalone type-check:

```bash
npx next typegen
npx tsc --noEmit
```

## Routes

| Route | Description | Protected |
| --- | --- | --- |
| `/` | Home page with banner, featured carousel, testimonials | No |
| `/destinations` | All destinations with search, filter, and sort | No |
| `/destinations/[id]` | Destination detail + booking card | Yes |
| `/add-destination` | Create a new travel package | Yes |
| `/my-bookings` | Bookings for the signed-in user | Yes |
| `/login` | Email/password sign in | No |
| `/signup` | Email/password sign up | No |
| `/api/auth/[...all]` | Better Auth route handler | — |

Protected routes are enforced in [`src/proxy.ts`](src/proxy.ts) (Next.js 16 proxy, matcher: `/add-destination`, `/my-bookings`, `/destinations/:path`). Unauthenticated visitors are redirected to `/login`.

## API integration

Requests go to the Express API resolved from `NEXT_PUBLIC_API_URL` or `NEXT_BACKEND_URL` (the home page's featured section defaults to `http://localhost:8000` when `NEXT_PUBLIC_API_URL` is unset).

| Method | Endpoint | Used by |
| --- | --- | --- |
| `GET` | `/destinations` | Destinations catalog |
| `GET` | `/featured-destinations` | Home featured carousel |
| `GET` | `/destination/:id` | Destination detail page |
| `POST` | `/add-destination` | Add destination form |
| `PATCH` | `/destination/:id` | Edit destination dialog |
| `DELETE` | `/destination/:id` | Delete destination dialog |
| `POST` | `/booking` | Booking card on the detail page |
| `GET` | `/my-bookings/:email` | My bookings page |
| `DELETE` | `/my-bookings/:id` | Cancel booking |

Protected backend calls (destination detail, add/edit/delete, bookings list/cancel) attach a JWT as `Authorization: Bearer <token>`. Tokens are read with `getTokenFromServer()` in server components and `getTokenFromClient()` in client components. The booking form posts to `/booking` without a token.

> Some demo API deployments are read-only for destinations, so Edit/Delete/Cancel may respond with `404`. The UI surfaces this as a friendly "demo API does not support..." message rather than failing silently.

## Project structure

```text
src/
├─ app/
│  ├─ layout.tsx                    # Root layout: fonts, metadata, global Navbar/Footer
│  ├─ page.tsx                      # Home
│  ├─ add-destination/page.tsx      # Create destination form
│  ├─ destinations/
│  │  ├─ page.tsx                   # Catalog (hero + Suspense)
│  │  └─ [id]/page.tsx              # Detail + booking sidebar
│  ├─ my-bookings/page.tsx          # Bookings list
│  ├─ login/page.tsx                # Sign in
│  ├─ signup/page.tsx               # Sign up
│  └─ api/auth/[...all]/route.ts    # Better Auth handler
├─ components/
│  ├─ banner.tsx, featured.tsx, why-choose.tsx, testimonials.tsx, cta.tsx
│  ├─ destinations-grid.tsx         # Client-side search/filter/sort + cards
│  ├─ booking/BookingCard.tsx       # Booking form sidebar
│  ├─ MyBookingCard.tsx             # Booking row + cancel dialog
│  ├─ destination-image.tsx         # Image with local fallback
│  ├─ edit-destination-dialog.tsx   # PATCH /destination/:id
│  ├─ delete-destination-dialog.tsx # DELETE /destination/:id
│  └─ ui/                           # shadcn/ui primitives
├─ hooks/
├─ lib/
│  ├─ auth.ts / auth-client.ts      # Better Auth server + client
│  ├─ getTokenFromServer.ts         # JWT helper (server)
│  ├─ getTokenFromClient.ts         # JWT helper (client)
│  ├─ destination-image.ts          # Fallback image mapping + resolver
│  └─ types/                        # IDestination, IBooking
├─ proxy.ts                         # Route protection
public/
└─ images/                          # Hero, CTA, feature icons, destination photos
```

## Design system

- Brand accent: **`#1BA7C4`** (hover `#1795AE`, tint `#E9F8FB`).
- Headings use **Josefin Sans Light**, loaded with `next/font/google` in the root layout.
- shadcn/ui is configured with the `base-nova` style and is built on **Base UI**, not Radix:
  - Use `render={<Component />}` instead of `asChild`.
  - Preserve the existing `data-slot` + `cva` composition patterns in `src/components/ui/*`.
  - `cn` is re-exported from `@/lib/utils` (the UI files import it from `"cn"`).
- Tailwind v4 theme tokens live in [`src/app/globals.css`](src/app/globals.css). There is no `tailwind.config.*` or PostCSS config.
- Use the `@/*` alias for `src/*`.
- Destination images go through `resolveDestinationImage()`; bare or invalid hostnames are replaced with local artwork from `public/images/destinations/`.

## Next.js 16 notes

`next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`.

- Routes are dynamic by default; cache with `"use cache"` plus `cacheLife`/`cacheTag`.
- Wrap request-time data in `<Suspense>` with a skeleton fallback (see the destinations and bookings pages).
- Avoid synchronous request-time IO (`Date.now()`, `Math.random()`, `crypto.randomUUID()`) in server components outside Suspense.
- `params` and `searchParams` are Promises; prefer the generated `PageProps<'/route'>` / `LayoutProps<'/route'>` helpers.
- Use `preload` on `next/image` for LCP images (`priority` is deprecated).
- With partial prefetching, `<Link>` prefetches only the App Shell; pass `prefetch={true}` when a link needs URL-specific cached data.

## Deployment

1. Set the environment variables above in your hosting provider.
2. Set `BETTER_AUTH_URL` to the deployed origin.
3. Point `NEXT_BACKEND_URL` / `NEXT_PUBLIC_API_URL` at the deployed Express API.
4. Run `npm run build` and serve with `npm start` (or deploy to a Next.js-compatible platform such as Vercel).
