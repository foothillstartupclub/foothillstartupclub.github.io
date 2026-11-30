# Foothill Startup Club

Website for the Foothill Startup Club: a student-led space for curiosity,
experimentation, and building projects.

Live site: https://foothillstartupclub.github.io/

## Stack

- React + TanStack Start (static SPA build)
- Vite
- Tailwind CSS v4
- Supabase (auth + Postgres, external project)

## Development

```bash
bun install
bun run dev
```

## Build

```bash
bun run build
```

The static site is generated in `.output/public` and deployed to GitHub Pages by
`.github/workflows/deploy-github-pages.yml` on push to `main`.

## Database

Schema and migrations live in `supabase/migrations/`. Apply with the Supabase CLI:

```bash
supabase link --project-ref <project-ref>
supabase db push
```