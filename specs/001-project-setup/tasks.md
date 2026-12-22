---

description: "Task list for feature 001-project-setup"
---

# Tasks: Setup do Projeto Gestio Frontend

**Input**: Design documents from `specs/001-project-setup/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/developer-interface.md](contracts/developer-interface.md),
[quickstart.md](quickstart.md)

**Tests**: nenhuma tarefa de teste automatizado (fora do escopo; constituição v2.0.0). A
validação é manual, pelos passos do [quickstart.md](quickstart.md).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Todos os caminhos são relativos à raiz do repositório.

## Regras para todas as tarefas

- Nenhum comentário em código, configuração, HTML ou CSS (Princípio VII).
- Código em inglês; texto visível ao usuário em pt-BR.
- Comandos de pacote só com `yarn`; nunca `npm`, `npx` ou `pnpm`.
- Nenhuma dependência além das listadas em T005 e T006 (aprovadas em 2026-12-21).
- Não executar `git` nem `gh`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: gerenciador de pacotes e arquivos-base do repositório

- [X] T001 Create `package.json` at repo root with `"name": "gestio-frontend"`, `"private": true`, `"version": "0.0.0"`, `"type": "module"`, `"engines": { "node": ">=24" }` and `"scripts": { "dev": "vite", "build": "tsc -b && vite build", "preview": "vite preview" }`
- [X] T002 Run `corepack use yarn@4` at repo root so `package.json` gets the `packageManager` field (`yarn@4.x.y+sha...`). If `corepack` or `yarn` is not available, stop and ask the user to run `corepack enable` (on Windows it may require an administrator terminal)
- [X] T003 [P] Create `.yarnrc.yml` with exactly `nodeLinker: node-modules`
- [X] T004 [P] Create `.gitignore` with: `node_modules`, `dist`, `*.local`, `*.log`, `.pnp.*`, `.yarn/*`, `!.yarn/patches`, `!.yarn/plugins`, `!.yarn/sdks`, `!.yarn/versions` (do not un-ignore `.yarn/releases`; research.md R2)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: dependências e configuração de TypeScript/Vite usadas por todas as histórias

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Install runtime dependencies at repo root: `yarn add react react-dom react-router @tanstack/react-query react-hook-form zod @hookform/resolvers class-variance-authority clsx tailwind-merge lucide-react tw-animate-css`
- [X] T006 Install dev dependencies at repo root: `yarn add -D typescript vite @vitejs/plugin-react tailwindcss @tailwindcss/vite @types/react @types/react-dom @types/node` (after T005; same `package.json` and `yarn.lock`)
- [X] T007 [P] Create `tsconfig.json` with `"files": []`, `"references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.node.json" }]` and `"compilerOptions": { "paths": { "@/*": ["./src/*"] } }`
- [X] T008 [P] Create `tsconfig.app.json` following the Vite `react-ts` template: `tsBuildInfoFile` `./node_modules/.tmp/tsconfig.app.tsbuildinfo`, `target` `ES2022`, `useDefineForClassFields` `true`, `lib` `["ES2022", "DOM", "DOM.Iterable"]`, `module` `ESNext`, `types` `["vite/client"]`, `skipLibCheck` `true`, `moduleResolution` `bundler`, `allowImportingTsExtensions` `true`, `verbatimModuleSyntax` `true`, `moduleDetection` `force`, `noEmit` `true`, `jsx` `react-jsx`, `strict` `true`, `noUnusedLocals` `true`, `noUnusedParameters` `true`, `noFallthroughCasesInSwitch` `true`, `noUncheckedSideEffectImports` `true`, `paths` `{ "@/*": ["./src/*"] }`, `include` `["src"]`; no comments
- [X] T009 [P] Create `tsconfig.node.json`: `tsBuildInfoFile` `./node_modules/.tmp/tsconfig.node.tsbuildinfo`, `target` `ES2023`, `lib` `["ES2023"]`, `module` `ESNext`, `types` `["node"]`, `skipLibCheck` `true`, `moduleResolution` `bundler`, `allowImportingTsExtensions` `true`, `verbatimModuleSyntax` `true`, `moduleDetection` `force`, `noEmit` `true`, `strict` `true`, `noUnusedLocals` `true`, `noUnusedParameters` `true`, `noFallthroughCasesInSwitch` `true`, `noUncheckedSideEffectImports` `true`, `include` `["vite.config.ts"]`; no comments
- [X] T010 Create `vite.config.ts` with `defineConfig`: `plugins: [react(), tailwindcss()]` (from `@vitejs/plugin-react` and `@tailwindcss/vite`), `resolve.alias` `{ '@': fileURLToPath(new URL('./src', import.meta.url)) }` (`fileURLToPath` from `node:url`), `server: { port: 5173, strictPort: true }`; no comments (FR-005)

**Checkpoint**: dependências instaladas e configuração pronta

---

## Phase 3: User Story 1 - Subir a aplicação localmente com poucos comandos (Priority: P1) 🎯 MVP

**Goal**: `yarn install` + `yarn dev` abrem a página inicial vazia em `http://localhost:5173`

**Independent Test**: quickstart.md passos 1 e 2

- [X] T011 [P] [US1] Create `public/favicon.svg`: a 32×32 rounded square in a neutral dark color with a white "G" centered
- [X] T012 [P] [US1] Create `index.html` at repo root: `<!doctype html>`, `<html lang="pt-BR">`, `<meta charset="UTF-8" />`, `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />`, `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`, `<title>Gestio</title>`, `<div id="root"></div>`, `<script type="module" src="/src/main.tsx"></script>`; no comments (FR-007)
- [X] T013 [P] [US1] Create `src/app/HomePage.tsx` exporting `function HomePage()` that returns an empty `<main className="min-h-dvh" />` (no text, no business content)
- [X] T014 [US1] Create `src/app/App.tsx` exporting `function App()` that returns `<HomePage />` (imported from `@/app/HomePage`); providers are added in T028
- [X] T015 [US1] Create `src/main.tsx`: get `document.getElementById('root')`, throw `new Error('Root element not found')` if it is `null`, then `createRoot(element).render(<StrictMode><App /></StrictMode>)`
- [X] T016 [US1] Validate with quickstart.md steps 1 and 2: `yarn dev` serves `http://localhost:5173`, tab title "Gestio", 0 console errors, editing `src/app/HomePage.tsx` hot-reloads, and a second `yarn dev` fails because port 5173 is in use

**Checkpoint**: aplicação roda localmente (MVP)

---

## Phase 4: User Story 2 - Gerar o build de produção (Priority: P1)

**Goal**: `yarn build` checa tipos em modo estrito e gera `dist/`; `yarn preview` serve o build

**Independent Test**: quickstart.md passos 5 e 6

- [X] T017 [US2] Run `yarn build` and confirm it finishes without errors and creates `dist/`; fix any type error in the source, never by relaxing `tsconfig.app.json` or `tsconfig.node.json`
- [X] T018 [US2] Validate FR-006: temporarily add `const value: number = 'text'` to `src/app/HomePage.tsx`, run `yarn build`, confirm it fails pointing to that line, then remove the line
- [X] T019 [US2] Run `yarn preview` and confirm the page opens at `http://localhost:4173` with title "Gestio" and 0 console errors

**Checkpoint**: build de produção funcionando

---

## Phase 5: User Story 3 - Instalação reproduzível em qualquer máquina (Priority: P2)

**Goal**: mesma versão do Yarn e das dependências em qualquer máquina

**Independent Test**: quickstart.md passo 7

- [X] T020 [US3] Verify `package.json` has `packageManager` set to `yarn@4.*`, `.yarnrc.yml` has `nodeLinker: node-modules`, and no `package-lock.json`, `pnpm-lock.yaml` or `.pnp.cjs` exists at repo root (delete any that appear)
- [X] T021 [US3] Record `Get-FileHash yarn.lock`, delete `node_modules`, run `yarn install`, and confirm the hash of `yarn.lock` is unchanged (SC-003)
- [X] T022 [P] [US3] Create `README.md` in pt-BR with: project name and one-line description; prerequisites (Node.js `>=24`; `corepack enable` once per machine, noting it may need an administrator terminal on Windows and that Node versions without Corepack need it installed globally first); commands `yarn install`, `yarn dev` (`http://localhost:5173`, fixed because it is the origin allowed by `gestio-backend` CORS), `yarn build`, `yarn preview`; rule "use apenas yarn" (FR-011)

**Checkpoint**: instalação reproduzível e documentada

---

## Phase 6: User Story 4 - Base pronta para as próximas funcionalidades (Priority: P3)

**Goal**: estilos e tema configurados, shadcn/ui pronto para `add`, app dentro do roteador e do cache de dados

**Independent Test**: quickstart.md passos 3, 4 e 8

- [X] T023 [US4] Create `src/app/styles.css` containing only `@import "tailwindcss";` and add `import './app/styles.css'` to `src/main.tsx` (prerequisite for the shadcn CLI to detect Tailwind 4; research.md R7)
- [X] T024 [US4] Run the official shadcn/ui CLI at repo root: `yarn dlx shadcn@latest init` in non-interactive mode with base color `neutral` (check `yarn dlx shadcn@latest init --help` for the current flags, e.g. `--yes` and `--base-color neutral`; if a prompt still appears, answer: base color neutral, CSS variables yes, CSS file `src/app/styles.css`). Before accepting, compare `package.json`: if the CLI adds any dependency not listed in T005/T006, stop and ask the user (research.md R7)
- [X] T025 [P] [US4] Adjust `components.json` generated by T024: keep everything else and set `"aliases": { "components": "@/shared", "ui": "@/shared/ui", "utils": "@/shared/lib/utils", "lib": "@/shared/lib", "hooks": "@/shared/lib/hooks" }`; confirm `"tailwind.css"` is `"src/app/styles.css"`
- [X] T026 [P] [US4] Move `src/lib/utils.ts` generated by T024 to `src/shared/lib/utils.ts` (keep the `cn` content unchanged), delete the empty `src/lib/` folder, and fix any import that still points to `@/lib/utils`
- [X] T027 [P] [US4] Adjust `src/app/styles.css` generated by T024 for the system theme (FR-008, research.md R6): replace the `dark` custom variant with `@custom-variant dark (@media (prefers-color-scheme: dark));`; turn the `.dark { ... }` block into `@media (prefers-color-scheme: dark) { :root { ... } }` keeping every value the CLI wrote; add `color-scheme: light dark;` to the light `:root`; keep all other generated content (variables, `@theme inline`, `@layer base`) and remove any comments
- [X] T028 [P] [US4] Create `src/app/query-client.ts` exporting `const queryClient = new QueryClient()` with library defaults (research.md R9)
- [X] T029 [P] [US4] Create `src/app/router.tsx` exporting `const router = createBrowserRouter([{ path: '/', element: <HomePage /> }, { path: '*', element: <HomePage /> }])` with `createBrowserRouter` from `react-router` (research.md R8)
- [X] T030 [US4] Update `src/app/App.tsx` to return `<QueryClientProvider client={queryClient}><RouterProvider router={router} /></QueryClientProvider>` (`RouterProvider` from `react-router`), removing the direct `<HomePage />` render (FR-010)
- [X] T031 [US4] Validate with quickstart.md steps 3, 4 and 8: `/qualquer-coisa` shows the same empty page with 0 console errors; toggling the OS light/dark mode changes the page background live; `yarn dlx shadcn@latest add button` creates `src/shared/ui/button.tsx` without prompts about paths; then delete that file and restore `package.json` and `yarn.lock` to their previous content (and run `yarn install`)

**Checkpoint**: todas as histórias funcionando

---

## Phase 7: Polish & Cross-Cutting Concerns

- [X] T032 Search `index.html`, `vite.config.ts`, `tsconfig*.json`, `components.json`, `src/**` and `src/app/styles.css` for comments (`//`, `/*`, `<!--`, ignoring `://` inside URLs) and remove any found (Princípio VII)
- [X] T033 Verify `package.json` `dependencies` and `devDependencies` contain exactly the packages from T005 and T006 plus the changes approved during T024 (`radix-ui`, `@fontsource-variable/geist`, `cn`, `shadcn` added; `clsx`, `tailwind-merge` removed; see plan.md) (no ESLint, no TanStack Query Devtools, no test libraries) (SC-005)
- [X] T034 Run the full [quickstart.md](quickstart.md) (steps 0 to 8) and confirm every expected result

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 → T002; T003 e T004 em paralelo a qualquer momento
- **Foundational (Phase 2)**: depende de T002 e T003 (o Yarn e o `nodeLinker` precisam estar definidos antes de instalar). T005 → T006; T007–T009 em paralelo; T010 depois de T006
- **US1 (Phase 3)**: depende da Phase 2
- **US2 (Phase 4)**: depende de US1 (o build precisa de `index.html` e `src/main.tsx`)
- **US3 (Phase 5)**: depende só da Phase 2; T022 pode ser feita a qualquer momento
- **US4 (Phase 6)**: depende de US1 (altera `src/main.tsx` e `src/app/App.tsx`)
- **Polish (Phase 7)**: depende de todas as histórias

### User Story Dependencies

```text
Setup → Foundational → US1 → US2
                     │     └→ US4
                     └→ US3
```

### Within Each User Story

- Arquivos novos marcados [P] primeiro; depois a tarefa que os conecta; validação por último
- US4: T023 → T024 (shadcn init) → T025, T026 e T027 em paralelo; T028 e T029 em paralelo a
  qualquer momento da fase → T030 → T031

---

## Parallel Example: User Story 4

```text
# Depois do shadcn init (T024):
Task: "Adjust components.json aliases (T025)"
Task: "Move src/lib/utils.ts to src/shared/lib/utils.ts (T026)"
Task: "Adjust src/app/styles.css for the system theme (T027)"

# Independentes do shadcn:
Task: "Create src/app/query-client.ts (T028)"
Task: "Create src/app/router.tsx (T029)"
```

## Parallel Example: User Story 1

```text
Task: "Create public/favicon.svg (T011)"
Task: "Create index.html (T012)"
Task: "Create src/app/HomePage.tsx (T013)"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 + Phase 2
2. Phase 3 (US1)
3. **STOP and VALIDATE**: quickstart.md passos 1 e 2

### Incremental Delivery

1. Setup + Foundational → dependências instaladas
2. US1 → app roda localmente (MVP)
3. US2 → build de produção
4. US3 → instalação reproduzível + README
5. US4 → tema, shadcn/ui, roteador e cache de dados
6. Polish → sem comentários, dependências conferidas, quickstart completo

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Validação manual pelo quickstart.md; não há testes automatizados nesta entrega
- Commits são feitos pelo usuário, nunca pela IA: ao terminar, avisar que está pronto para commit
  e propor a mensagem
