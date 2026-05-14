# Gestão EPI — Notas para Claude

Protótipo de design **front-end only** (POC) — React + Vite + TanStack Router + shadcn/ui. Sem back-end; dados mockados.

## Onde olhar

- `src/features/` — telas e lógica de UI por domínio (auth, colaboradores, registro de EPI, dashboard).
- `src/routes/` — definições de rota do TanStack Router (file-based).
- `src/components/` — UI compartilhada (shadcn).
- `src/lib/`, `src/hooks/`, `src/stores/`, `src/context/` — utilitários.
- `index.html`, `vite.config.ts`, `package.json` — entrypoint e config.

## Onde NÃO olhar (já bloqueado em `.claude/settings.local.json`)

- `node_modules/`, `dist/`, `.tanstack/` — dependências, build, cache.
- `pnpm-lock.yaml` — lockfile.
- `src/routeTree.gen.ts` — **auto-gerado** pelo plugin Vite do TanStack a cada `pnpm dev`. Nunca editar; é importado por `src/main.tsx`.
- `**/*.pdf`, `**/*.docx` — material de design (Figma exports em `../G3 - Blueterfly/` na raiz do workspace).

## Comandos

- `pnpm dev` — sobe dev server (Vite). Regenera `routeTree.gen.ts`.
- `pnpm build` — build de produção (gera `dist/`).
- `pnpm lint` — ESLint.

## Convenções

- Idioma da UI: **PT-BR**.
- Estilo: Tailwind v4 + shadcn/ui (componentes em `src/components/ui/`).
- Rotas auth: `/sign-in`, `/sign-up`, `/forgot-password`, `/otp`. A variante `sign-in-2` foi removida.
