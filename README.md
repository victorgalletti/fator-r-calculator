# Fator R Calculator

A personal **Fator R calculator** for Brazil's **Simples Nacional** tax regime.
You log your **gross revenue** and **pró-labore / payroll** month by month, and
the app tells you whether your company falls under **Anexo III** (lower tax
rates) or **Anexo V** (higher rates) — and, when you're below target, how much to
raise the pró-labore and what that costs in INSS.

> ⚠️ This is a **simulator**, not tax advice. Always check with an accountant
> before making tax decisions.

## What it does

- **Fator R = pró-labore ÷ gross revenue.** When it's **≥ 28%** (the editable
  target), service companies can be taxed under **Anexo III**; below that, they
  fall under **Anexo V**.
- Aggregates every month you log and shows the **global Fator R**, the resulting
  **anexo**, and a **gauge** against the target.
- When under target, a **strategy card** shows the extra pró-labore needed (the
  "gap") and the **INSS cost** (default 11%) of that increase.
- Quick-fill buttons for the **minimum wage** (2025 / 2026) on the entry form.
- Tax parameters (Fator R target, INSS rate, minimum wages) are **editable data**
  on the Settings page — not hard-coded constants.

### Pages

| Route | What |
|-------|------|
| `/` | Dashboard — stat cards, Fator R gauge, strategy, add-month form, history |
| `/historico` | Full month history with inline edit / delete |
| `/configuracoes` | Editable calculation parameters + explainer |

## Tech stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (Radix primitives via `radix-ui`)
- **Prisma 7** + **SQLite** — driver adapter `@prisma/adapter-better-sqlite3`
  (no Rust engine)
- **zod** + **Server Actions** for mutations
- **sonner** (toasts) · **lucide-react** (icons)
- Dark mode by default (custom implementation, no `next-themes`)
- Package manager: **pnpm**

## Getting started

Requires Node.js 22+ and pnpm.

```bash
pnpm install        # generates the Prisma client (postinstall)
pnpm db:migrate     # create / apply migrations
pnpm db:seed        # seed: settings + 3 example months
pnpm dev            # http://localhost:7777
```

Other scripts: `build`, `start`, `lint`, `db:reset`.

## Docker (optional, for running a production build locally)

```bash
pnpm docker:update  # build + start  ->  http://localhost:7777
pnpm docker:stop    # stop the container
pnpm docker:down    # remove the container (keeps the data volume)
```

The SQLite database lives in a named volume (`fator-r_fator-r-db`), so your data
survives restarts. `pnpm dev` and Docker use **separate** databases — move data
between them with `pnpm docker:import-db` / `pnpm docker:export-db`.

## Data & privacy

This repository contains **code only** — no personal financial data.

- The SQLite database (`*.db`), the `.env` file, and the generated Prisma client
  (`src/generated/`) are listed in [`.gitignore`](.gitignore) and are **never
  committed**.
- Cloning the repo gives you an **empty** database; `pnpm db:seed` then loads a
  few neutral example months so the UI isn't blank.
- Your real numbers stay only on your machine (`./dev.db` in dev, the named
  Docker volume in production). Nothing is sent anywhere — the app has no
  external services or telemetry.

## Project layout

```
src/
  app/          # routes, layout, server actions, global styles
  components/   # dashboard widgets + shadcn ui
  lib/          # calc (Fator R), zod schemas, data access, prisma, format
prisma/         # schema, migrations, seed
```

> `fator-wise-dash-main/` is the original Vite/React/localStorage prototype,
> kept only for reference and excluded from the build, TypeScript and lint.

## License

Personal project — no warranty. Use at your own risk.
