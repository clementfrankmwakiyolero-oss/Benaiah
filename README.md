# Benaiah

Fine jewellery, quietly made. A production-shaped storefront and back office for a
small London jewellery atelier, built with Next.js App Router, PostgreSQL and Prisma.

---

## What is included

**Storefront**

- Home, shop with search / category / price filters / sorting / pagination, product detail
- Cart with quantity controls, guest checkout, order confirmation
- Atelier story, bespoke service, commission pricing, journal (4 articles), contact, FAQ
- Terms, privacy, 404 and error boundaries
- Light and dark themes (cookie-based, no flash), loading skeletons, empty and error states

**Accounts**

- Register, sign in, sign out, forgot password, reset password, e-mail verification
- Dashboard, profile, order history and detail, wishlist, notifications, activity log
- Settings: password change, active sessions, JSON data export, account deletion

**Atelier admin** (role-gated)

- Overview with revenue, orders, commissions and stock signals
- Product CRUD with draft/published/archived states and image upload
- Order management with status transitions and automatic customer notifications
- Bespoke commission pipeline with internal notes
- Customer accounts: role changes, password resets
- Append-only audit log

**Backend**

- Session-based auth: bcrypt hashes, hashed session tokens, http-only cookies
- Zod validation on every input, both actions and API routes
- Rate limiting on auth, checkout, enquiries and uploads
- Server-side authorisation for every mutation
- Transactional checkout that cannot oversell
- Signed, tamper-resistant cart cookie
- Notifications, audit logging, data export

---

## Stack

| Layer      | Choice                                             |
| ---------- | -------------------------------------------------- |
| Framework  | Next.js 15 (App Router, React Server Components)   |
| Language   | TypeScript (strict, `noUncheckedIndexedAccess`)     |
| Database   | PostgreSQL + Prisma ORM                            |
| Styling    | Tailwind CSS with a CSS-variable design system      |
| Auth       | Custom sessions (bcryptjs, SHA-256 token storage)   |
| Validation | Zod                                                |
| Tests      | Vitest (unit + integration), Playwright (e2e)       |

---

## Getting started

### 1. Requirements

- Node.js 20.9+
- PostgreSQL 14+

### 2. Install

```bash
npm install
```

### 3. Database

With Docker:

```bash
docker compose up -d
```

Or point `DATABASE_URL` at any PostgreSQL instance.

### 4. Environment

```bash
cp .env.example .env
```

Generate a secret:

```bash
openssl rand -base64 48
```

| Variable              | Required | Purpose                                            |
| --------------------- | -------- | -------------------------------------------------- |
| `DATABASE_URL`        | yes      | PostgreSQL connection string                       |
| `AUTH_SECRET`         | yes      | 32+ chars; signs cart cookies                      |
| `NEXT_PUBLIC_SITE_URL`| yes      | Canonical URLs, sitemap, e-mail links              |
| `EMAIL_FROM`          | no       | Sender for transactional e-mail                    |
| `RESEND_API_KEY`      | no       | Without it, e-mails are logged to the server console |
| `SEED_ADMIN_EMAIL`    | no       | Seeded admin address                               |
| `SEED_ADMIN_PASSWORD` | no       | Seeded admin password                              |

### 5. Migrate and seed

```bash
npm run db:migrate   # apply migrations (creates the database schema)
npm run db:seed      # 8 products, an admin, a customer, a demo order
```

### 6. Run

```bash
npm run dev
```

Open http://localhost:3000.

**Seeded accounts**

| Role     | E-mail                | Password        |
| -------- | --------------------- | --------------- |
| Admin    | admin@benaiah.example | Atelier2026!    |
| Customer | amara@example.com     | Customer2026!   |

Change these before deploying anywhere public.

---

## Project structure

```
src/
├─ app/
│  ├─ (auth)/               sign-in, sign-up, forgot/reset password, verify e-mail
│  ├─ account/              customer dashboard, orders, wishlist, notifications, settings
│  ├─ admin/                back office (products, orders, commissions, customers, audit)
│  ├─ api/                  health, products, uploads, account export
│  ├─ shop/, cart/, checkout/, order/, journal/, legal/ …
│  ├─ layout.tsx            fonts, metadata, theme, header/footer
│  ├─ sitemap.ts, robots.ts
├─ components/
│  ├─ ui/                   design-system primitives (button, field, card, badge…)
│  ├─ site/                 header, footer, nav, search, theme toggle
│  ├─ products/             product card, filters, add-to-cart, wishlist
│  ├─ forms/                auth, profile, checkout, commission
│  ├─ account/, admin/      feature components
├─ lib/                     env, prisma, auth, cart, validation, rate limit, seo, mail
├─ server/
│  ├─ products.ts, orders.ts, account.ts, commissions.ts, wishlist.ts, stats.ts
│  └─ actions/              server actions (auth, account, cart, admin, wishlist, public)
└─ content/                 journal articles and FAQ copy
prisma/
├─ schema.prisma
├─ migrations/
└─ seed.ts
tests/
├─ unit/                    formatting, validation, cart, rate limiting, hashing
├─ integration/             catalogue queries and transactional checkout
└─ e2e/                     Playwright journeys
```

**Rules of the codebase**

- Components never talk to Prisma directly for writes; server actions validate, authorise and delegate.
- `src/server/*` holds all database logic so it can be reused by actions and API routes.
- `src/lib/*` is environment-agnostic; only `env.ts`, `prisma.ts`, `auth.ts` and `cart.ts` touch the server.
- Every mutation asserts same-origin and re-checks the session server-side — the UI is never the security boundary.

---

## Data model

| Model                | Purpose                                                      |
| -------------------- | ------------------------------------------------------------ |
| `User`               | Accounts with `CUSTOMER` / `ADMIN` roles                      |
| `Session`            | Server-side sessions, stored as SHA-256 token hashes          |
| `AuthToken`          | Single-use e-mail verification and password reset tokens      |
| `Product`            | Catalogue with status, stock, images, category, price in cents |
| `Order` / `OrderItem`| Snapshotted purchases with delivery details and status        |
| `WishlistItem`       | Unique per user + product                                    |
| `Notification`       | In-app updates for orders, commissions and account events     |
| `Commission`         | Bespoke enquiries with a pipeline status and internal notes   |
| `NewsletterSubscriber` | Opt-ins, unique by e-mail                                  |
| `Upload`             | Admin image uploads stored as bytes and served by a route     |
| `AuditLog`           | Append-only record of privileged and account actions          |

Indexes cover the query shapes used by the app: product status/category/price, order
user/status/date, notification user/read state, audit date and actor.

Money is stored as integer cents everywhere; it is only formatted at the edges.

---

## Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Development server                           |
| `npm run build`     | Prisma generate + production build           |
| `npm start`         | Run the production build                     |
| `npm run typecheck` | TypeScript, no emit                          |
| `npm run lint`      | ESLint (Next.js core web vitals + TS)        |
| `npm test`          | Vitest unit and integration tests            |
| `npm run test:e2e`  | Playwright (starts the dev server)           |
| `npm run db:migrate`| Create and apply a migration                 |
| `npm run db:deploy` | Apply migrations in CI/production            |
| `npm run db:seed`   | Seed development data                        |
| `npm run db:studio` | Prisma Studio                                |

---

## Testing

```bash
npm test
```

- **Unit** — price/date formatting, all Zod schemas, cart merging, rate limiting, magic-byte
  image validation, bcrypt and token hashing.
- **Integration** — runs against PostgreSQL: catalogue search, filtering, sorting and
  pagination; unpublished products never leak; checkout decrements stock, refuses to
  oversell, and notifies the customer.

```bash
npx playwright install chromium   # once
npm run test:e2e
```

- **E2E** — storefront rendering, category/search filtering, add-to-cart through checkout,
  redirect for protected pages, successful and failed sign-in, 404 handling.

Integration and E2E tests need a database with migrations applied and (for the customer
journey) seed data.

---

## Security notes

- Passwords hashed with bcrypt (cost 12); session and reset tokens stored hashed so a
  database leak cannot be replayed.
- Session cookies are `httpOnly`, `SameSite=Lax`, `Secure` in production, 30-day expiry,
  revocable per device.
- Server actions and mutating API routes assert the request origin; actions additionally
  carry Next.js's encrypted action ids.
- All queries go through Prisma's parameterised API — no string-built SQL.
- Zod schemas bound every length, enum and format; unknown fields are dropped.
- Uploads are admin-only, capped at 3 MB, and validated by magic bytes rather than the
  client-supplied MIME type. Image responses set `X-Content-Type-Options: nosniff`.
- Responses never include stack traces; generic auth errors prevent account enumeration.
- Security headers (CSP, HSTS, frame options, referrer policy, permissions policy) are set
  in `next.config.ts`.
- Rate limits are in-memory. For multi-instance deployments, swap the store in
  `src/lib/rate-limit.ts` for Redis — the call sites stay the same.

**Known trade-off:** the CSP allows `'unsafe-inline'` for scripts because Next.js emits
inline bootstrap scripts on statically rendered routes. Tightening it requires nonce-based
rendering (which forces every page dynamic) — worth doing if you accept that cost.

---

## Deployment (Vercel + managed PostgreSQL)

1. **Database** — create a PostgreSQL instance (Neon, Supabase, RDS…). Use a pooled
   connection string where available and append `?sslmode=require`.
2. **Environment** — add `DATABASE_URL`, `AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL` (your real
   origin), `EMAIL_FROM` and optionally `RESEND_API_KEY` in Vercel → Settings → Environment
   Variables. Never expose these with a `NEXT_PUBLIC_` prefix.
3. **Migrations** — run once against production:

   ```bash
   DATABASE_URL="postgres://…" npm run db:deploy
   ```

   `npm run build` runs `prisma generate` automatically.
4. **Deploy** — import the repository into Vercel; the default build command works as is.
5. **Optional seed** — run `npm run db:seed` locally against the production URL only if you
   want the demo catalogue, then immediately change the seeded passwords.
6. **Post-deploy** — check `/api/health`, sign in as an admin, and place a test order.

For a non-Vercel host, `npm run build && npm start` works on any Node 20+ environment with
a reachable PostgreSQL instance.

---

## Design system

- **Type** — Fraunces (display) and Inter (text), loaded through `next/font` and exposed as
  `--font-display` / `--font-sans`.
- **Palette** — warm paper `#faf7f2`, ink `#1a1815`, brass `#a37d48`, with a dedicated dark
  palette. All colours are CSS variables mapped into Tailwind, so dark mode is a class
  toggle rather than duplicated styles.
- **Rhythm** — a 4px spacing scale, a single `container-page` measure, hairline borders and
  two shadow levels.
- **Motion** — short fades and 900ms image easing, all disabled under
  `prefers-reduced-motion`.
- **Accessibility** — semantic landmarks, skip link, visible focus rings, labelled inputs
  with `aria-invalid`/`aria-describedby`, `aria-current` navigation, live regions for cart
  and form feedback, and colour pairings aimed at WCAG 2.2 AA.
