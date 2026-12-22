---

description: "Task list for feature 002-login"
---

# Tasks: Tela de Login e Sessão

**Input**: Design documents from `specs/002-login/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/api-consumption.md](contracts/api-consumption.md),
[contracts/ui-routes.md](contracts/ui-routes.md), [quickstart.md](quickstart.md)

**Tests**: nenhuma tarefa de teste automatizado (fora do escopo; constituição v2.0.0). A
validação é manual, pelos passos do [quickstart.md](quickstart.md), mais `yarn build`.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Todos os caminhos são relativos à raiz do repositório.

## Regras para todas as tarefas

- Nenhum comentário em código, configuração, HTML ou CSS (Princípio VII).
- Código em inglês; todo texto visível ao usuário em pt-BR e vindo de
  `src/features/auth/messages.ts` ou `src/shared/lib/messages.ts`, nunca escrito direto no JSX.
- TypeScript `strict`, sem `any`. Imports com o alias `@/`.
- Todo elemento de interface com equivalente no shadcn/ui usa o componente de `src/shared/ui`
  (Princípio VI). Cores só pelos tokens do tema (`bg-primary`, `text-muted-foreground`,
  `text-link` etc.), nunca hex nas classes.
- Comandos de pacote só com `yarn`; nunca `npm`, `npx` ou `pnpm`. A única troca de dependência
  aprovada é a da fonte (T001). Se qualquer comando quiser adicionar outro pacote ao
  `package.json`, pare e peça confirmação ao usuário.
- Não ler, copiar nem guardar o cookie `gestio_session` (Princípio II).
- Não executar `git` nem `gh`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: fonte, componentes do shadcn/ui e acesso à API em desenvolvimento

- [X] T001 Swap the font package at repo root: run `yarn remove @fontsource-variable/geist` and then `yarn add @fontsource-variable/hanken-grotesk` (approved by the user on 2026-12-22, research R11); confirm `package.json` lists `@fontsource-variable/hanken-grotesk` and no longer lists `@fontsource-variable/geist`
- [X] T002 Add shadcn/ui components with `yarn shadcn add button input label field input-group alert spinner` (generated into `src/shared/ui/` per `components.json`); then compare `package.json` with its previous content and, if the CLI added any package, stop and ask the user before continuing (research R7)
- [X] T003 [P] Add the dev proxy in `vite.config.ts`: use `defineConfig(({ mode }) => ...)` with `loadEnv(mode, process.cwd(), '')` to read `VITE_API_PROXY_TARGET` (default `http://localhost:5000`) and set `server.proxy` to `{ '/api': { target } }` **without** `changeOrigin` (research R1); keep the existing `plugins`, `resolve.alias`, `server.port: 5173` and `server.strictPort: true`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: tema e paleta, textos compartilhados, client HTTP, estado de sessão e rotas-base

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Update `src/app/styles.css` for font and dark mode (research R6, R11): replace `@import "@fontsource-variable/geist";` with `@import "@fontsource-variable/hanken-grotesk";`; set `--font-sans: 'Hanken Grotesk Variable', sans-serif;` in `@theme inline`; replace `@custom-variant dark (@media (prefers-color-scheme: dark));` with `@custom-variant dark (&:is(.dark *));`; replace the `@media (prefers-color-scheme: dark) { :root { ... } }` block with a top-level `.dark { ... }` block; set `color-scheme: light;` in `:root` and `color-scheme: dark;` in `.dark`
- [X] T005 Apply the prototype palette in `src/app/styles.css` (depends on T004), replacing the values in `:root` (light) and `.dark` (dark) exactly as in research R10: `--background` `#FFFFFF`/`#0E1626`; `--foreground`, `--card-foreground`, `--popover-foreground`, `--secondary-foreground`, `--accent-foreground`, `--sidebar-foreground`, `--sidebar-accent-foreground` `#131C2E`/`#E9EEF8`; `--card`, `--popover` `#FFFFFF`/`#162036`; `--primary`, `--sidebar-primary` `#14284B`/`#3A6CCB`; `--primary-foreground`, `--sidebar-primary-foreground` `#FFFFFF`/`#FFFFFF`; `--secondary`, `--muted` `#F2F5FA`/`#1E2A44`; `--muted-foreground` `#4E5B71`/`#A6B3CB`; `--accent`, `--sidebar-accent` `#F6F8FB`/`#1B2640`; `--destructive` `#96211A`/`#FFA99F`; `--border`, `--sidebar-border` `#DDE3EC`/`#2A3956`; `--input` `#8794AA`/`#53658A`; `--ring`, `--sidebar-ring` `#2F62B5`/`#5B8DEB`; `--sidebar` `#F2F5FA`/`#121B2E`. Add the new token `--link` `#14284B`/`#A9C8FF` and register it in `@theme inline` as `--color-link` (brand panel tokens removed on 2026-12-22). Leave `--chart-*` and `--radius` unchanged
- [X] T006 [P] Add the pre-paint theme script to `index.html`: an inline `<script>` in `<head>`, before any stylesheet, that in a `try/catch` reads `localStorage.getItem('gestio-theme')`, computes `dark = value === 'dark' || (value !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches)` and calls `document.documentElement.classList.toggle('dark', dark)` (research R6, FR-022)
- [X] T007 [P] Create `src/shared/lib/messages.ts` exporting a `sharedMessages` object with: `loading: 'Carregando…'`, `sessionExpired: 'Sua sessão expirou. Entre novamente.'`, `connectionError: 'Não foi possível conectar. Verifique sua internet e tente de novo.'`, `unexpectedError: 'Algo deu errado. Tente de novo em instantes.'`, `signOut: 'Sair'`, `useDarkTheme: 'Usar tema escuro'`, `useLightTheme: 'Usar tema claro'`, `brandName: 'Gestio'`
- [X] T008 [P] Create `src/shared/api/errors.ts` (data-model ApiError/NetworkError): `type ApiErrorItem = { code: string; message: string }`; `class ApiError extends Error` with `readonly status: number` and `readonly errors: ApiErrorItem[]`, plus `hasCode(code: string): boolean`; `class NetworkError extends Error`; and `getErrorMessages(error: unknown): string[]` returning the `message` of every item of an `ApiError` with items, `[sharedMessages.connectionError]` for `NetworkError`, and `[sharedMessages.unexpectedError]` otherwise (depends on T007)
- [X] T009 Create `src/shared/api/http-client.ts` (depends on T008; research R2): `request<T>(path: string, options?: { method?: 'GET' | 'POST'; body?: unknown }): Promise<T>` that calls `fetch('/api/v1' + path)` with `credentials: 'include'`, `headers: { Accept: 'application/json' }` plus `Content-Type: application/json` and `JSON.stringify(body)` when `body` is given; turns a rejected `fetch` into `NetworkError`; returns `undefined as T` for 204; parses JSON for other 2xx; for non-2xx, tries to parse `{ errors: [{ code, message }] }` and throws `new ApiError(status, errors)`, using an empty list when the body is missing or not in that shape
- [X] T010 [P] Create `src/shared/session/types.ts` (data-model): `type SessionUser = { id: string; name: string; email: string }`; `type SessionStatus = 'checking' | 'authenticated' | 'unauthenticated'`; `type SessionNotice = 'expired' | 'connection' | null`
- [X] T011 Create `src/shared/session/session-query.ts` (depends on T009, T010; contracts/api-consumption.md, GET /auth/me): export `sessionQueryKey = ['session'] as const` and `sessionQueryOptions` (TanStack Query `queryOptions`) with `queryFn` calling `request<{ id: string; name: string; email: string; isActive: boolean; createdAt: string }>('/auth/me')`, mapping to `SessionUser` (`id`, `name`, `email` only), returning `null` when the error is `ApiError` with status 401 or 404, rethrowing anything else; `retry: false`, `staleTime: Infinity`, `refetchOnWindowFocus: false`
- [X] T012 Create `src/shared/session/AuthProvider.tsx` and `src/shared/session/use-auth.ts` (depends on T011; research R3): `AuthContext` with value `{ status: SessionStatus; user: SessionUser | null; notice: SessionNotice; signIn(user: SessionUser): void; endSession(notice: SessionNotice): void; clearNotice(): void }`. `AuthProvider` uses `useQuery(sessionQueryOptions)` and keeps only `notice` in `useState`; `status` is `checking` while the query is pending, `authenticated` when data is a user, `unauthenticated` otherwise; a `useEffect` calls `setNotice('connection')` when the query becomes `isError`, so the notice lives only in state and `clearNotice()` removes it (never derive the notice from `isError` at render time, or it could not be cleared). `signIn` calls `queryClient.setQueryData(sessionQueryKey, user)` and clears the notice. `endSession` calls `queryClient.removeQueries({ predicate: (query) => query.queryKey[0] !== 'session' })`, then `queryClient.setQueryData(sessionQueryKey, null)`, then sets the notice. `useAuth()` reads the context and throws if used outside the provider. Do not store the user in React state
- [X] T013 [P] Create `src/shared/components/FullScreenLoader.tsx`: full-height (`min-h-dvh`) centered `Spinner` from `src/shared/ui`, inside an element with `role="status"` and an `sr-only` text `sharedMessages.loading`
- [X] T014 Create `src/app/GuestOnly.tsx` (depends on T012, T013; contracts/ui-routes.md): layout route component that renders `FullScreenLoader` while `status === 'checking'`, `<Navigate to="/" replace />` when `authenticated`, and `<Outlet />` otherwise (imports from `react-router`)
- [X] T015 Update `src/app/App.tsx` (depends on T012): wrap `RouterProvider` with `AuthProvider` inside `QueryClientProvider`

**Checkpoint**: `yarn build` passes; the app opens with the prototype palette and Hanken Grotesk, follows the device theme, and calls `GET /api/v1/auth/me` once through the proxy

---

## Phase 3: User Story 1 - Entrar no sistema com e-mail e senha (Priority: P1) 🎯 MVP

**Goal**: o usuário informa e-mail e senha e chega à área interna; erros de validação e do servidor aparecem em pt-BR

**Independent Test**: com o backend rodando e o usuário inicial criado, abrir `/login`, entrar com
as credenciais corretas e ver a página inicial com o nome do usuário; repetir com senha errada e
ver a mensagem do servidor (quickstart, seção 2)

### Implementation for User Story 1

- [X] T016 [P] [US1] Create `src/features/auth/messages.ts` exporting `authMessages` with: `title: 'Entrar'`, `subtitle: 'Use o e-mail cadastrado da sua empresa.'`, `emailLabel: 'E-mail'`, `emailPlaceholder: 'nome@empresa.com.br'`, `emailInvalid: 'Digite um e-mail válido, como nome@empresa.com.br.'`, `passwordLabel: 'Senha'`, `passwordRequired: 'Digite sua senha.'`, `showPassword: 'Mostrar'`, `hidePassword: 'Ocultar'`, `submit: 'Entrar'`, `submitting: 'Entrando…'`
- [X] T017 [P] [US1] Create `src/features/auth/schemas/login-schema.ts` (depends on T016; data-model LoginInput): `loginSchema` with `email`: "`trim`; obrigatório; formato de e-mail" with message `authMessages.emailInvalid` (trim must run before the format check, e.g. `z.string().trim().pipe(z.email({ error: authMessages.emailInvalid }))`), and `password`: "obrigatório (sem `trim`)" with `z.string().min(1, { error: authMessages.passwordRequired })`; export `LoginInput = z.input<typeof loginSchema>` and `LoginValues = z.output<typeof loginSchema>`
- [X] T018 [P] [US1] Create `src/features/auth/api/login.ts` (contracts/api-consumption.md, POST /auth/login): `login(values: LoginValues): Promise<SessionUser>` calling `request<{ id: string; name: string; email: string; expiresAt: string }>('/auth/login', { method: 'POST', body: { email, password } })` and returning only `{ id, name, email }`
- [X] T019 [US1] Create `src/features/auth/hooks/use-login.ts` (depends on T018): `useMutation` with `mutationFn: login`, `onMutate` calling `clearNotice()` and `onSuccess` calling `signIn(user)` from `useAuth()`; no navigation here (the `GuestOnly` route redirects when the status becomes `authenticated`)
- [X] T020 [P] [US1] Create `src/features/auth/components/PasswordInput.tsx` (contracts/ui-routes.md item 4): `InputGroup` + `InputGroupInput` (`type` `password` or `text`, `autoComplete="current-password"`, forwards `id`, `aria-invalid`, value/onChange/onBlur/name/ref from the form field) + `InputGroupAddon align="inline-end"` with `InputGroupButton` (`type="button"`, `aria-controls` = input `id`, `className="text-link"`) toggling between `authMessages.showPassword` and `authMessages.hidePassword`
- [X] T021 [US1] Create `src/features/auth/components/LoginForm.tsx` (depends on T017, T019, T020; research R8; contracts/ui-routes.md items 3–6): `useForm` with `zodResolver(loginSchema)`, `mode: 'onSubmit'`, `reValidateMode: 'onChange'`, default values empty; fields via `Controller` + `Field`/`FieldLabel`/`FieldError` inside `FieldGroup`; email `Input` with `type="email"`, `inputMode="email"`, `autoComplete="username"`, placeholder `authMessages.emailPlaceholder`; password with `PasswordInput`; when the mutation fails, show `Alert variant="destructive"` with `role="alert"` listing every string from `getErrorMessages(error)`; on any login failure (`ApiError` of any status or `NetworkError`), keep the email, clear only the password (`setValue('password', '')`) and `setFocus('password')`; submit `Button` (`type="submit"`, full width) disabled while `isPending`, showing `Spinner` and `authMessages.submitting` while pending, otherwise `authMessages.submit`; ignore submits while pending (FR-005); no autofocus
- [X] T022 [P] [US1] ~~Create `src/features/auth/components/BrandPanel.tsx`~~ Removed on 2026-12-22: the login screen has no brand panel (FR-016)
- [X] T023 [US1] Create `src/features/auth/pages/LoginPage.tsx` (depends on T021, T022): `min-h-dvh` layout, mobile-first: on mobile only the form column, centered with `max-w-sm`, with `sharedMessages.brandName` in the top-left corner, aligned with the theme toggle in the top-right; same single centered column at every width (no brand panel since 2026-12-22); the column has `h1` `authMessages.title`, `p` `authMessages.subtitle` in `text-muted-foreground`, and `LoginForm`; export `LoginPage` from `src/features/auth/index.ts` together with the future public components of the feature
- [X] T024 [US1] Update `src/app/router.tsx` (depends on T014, T023): routes `{ element: <GuestOnly />, children: [{ path: '/login', element: <LoginPage /> }] }`, `{ path: '/', element: <HomePage /> }` and `{ path: '*', element: <Navigate to="/" replace /> }`
- [X] T025 [US1] Update `src/app/HomePage.tsx` (depends on T012): header with `sharedMessages.brandName` and the signed-in user's `name` from `useAuth()`; page body stays empty

**Checkpoint**: login works end to end (quickstart, seção 2); the user story is usable as an MVP. At this point the user always lands on `/` after signing in; the return to the originally requested address (FR-003) is completed in US2 (T026, T031)

---

## Phase 4: User Story 2 - Continuar autenticado e proteger a área interna (Priority: P2)

**Goal**: a sessão sobrevive ao recarregar; a área interna exige sessão; sessão expirada leva ao login com aviso e retorno ao endereço

**Independent Test**: entrar e recarregar; abrir endereço interno sem sessão e voltar a ele após o login; expirar a sessão e ver o aviso; parar o backend e ver o aviso de conexão (quickstart, seção 3)

### Implementation for User Story 2

- [X] T026 [P] [US2] Create `src/shared/session/return-to.ts` (data-model ReturnTo): `resolveReturnTo(state: unknown): string` returning `state.from` only when it is a string that starts with `/`, does not start with `//` or `/\`, and whose path part (before `?` or `#`) is not `/login`; otherwise `'/'`
- [X] T027 [P] [US2] Create `src/shared/session/unauthorized-handler.ts` (research R4): module-level handler with `setUnauthorizedHandler(handler: (() => void) | null): void` and `notifyUnauthorized(error: unknown): void`, which calls the handler only when `error` is an `ApiError` with status 401 and `hasCode('unauthorized')` (never for `invalid_credentials`)
- [X] T028 [US2] Update `src/app/query-client.ts` (depends on T027): create the client with `new QueryCache({ onError: notifyUnauthorized })` and `new MutationCache({ onError: notifyUnauthorized })`
- [X] T029 [US2] Update `src/shared/session/AuthProvider.tsx` (depends on T027): in a `useEffect`, register `setUnauthorizedHandler(() => endSession('expired'))` and unregister with `setUnauthorizedHandler(null)` on cleanup; the session query's own 401 must not trigger it (it already resolves to `null` in `queryFn`)
- [X] T030 [US2] Create `src/app/RequireAuth.tsx` (depends on T013): layout route that renders `FullScreenLoader` while `checking`, `<Navigate to="/login" replace state={{ from: location.pathname + location.search + location.hash }} />` when `unauthenticated`, and `<Outlet />` when `authenticated`
- [X] T031 [US2] Update `src/app/GuestOnly.tsx` (depends on T026): when `authenticated`, navigate with `replace` to `resolveReturnTo(location.state)` instead of `/`
- [X] T032 [US2] Update `src/app/router.tsx` (depends on T030): wrap the `/` route in `{ element: <RequireAuth />, children: [...] }`; keep `*` redirecting to `/`
- [X] T033 [US2] Update `src/features/auth/pages/LoginPage.tsx`: above `LoginForm`, when `notice` from `useAuth()` is `expired` show `Alert` with `sharedMessages.sessionExpired`, when `connection` show `Alert variant="destructive"` with `sharedMessages.connectionError`; the notice is cleared by `onMutate` in `use-login.ts` (T019) on the next submit

**Checkpoint**: quickstart, seção 3, passa por inteiro

---

## Phase 5: User Story 3 - Sair do sistema (Priority: P3)

**Goal**: o usuário encerra a sessão e não consegue voltar à área interna

**Independent Test**: entrar, clicar "Sair", conferir `/login`, cookie removido e botão voltar sem acesso; repetir com o backend parado (quickstart, seção 4)

### Implementation for User Story 3

- [X] T034 [P] [US3] Create `src/features/auth/api/logout.ts` (contracts/api-consumption.md, POST /auth/logout): `logout(): Promise<void>` calling `request<void>('/auth/logout', { method: 'POST' })` without body
- [X] T035 [US3] Create `src/features/auth/hooks/use-logout.ts` (depends on T034): `useMutation` with `mutationFn: logout` and `onSettled` calling `endSession(null)` from `useAuth()`, so local sign-out happens on success and on any error
- [X] T036 [US3] Create `src/features/auth/components/LogoutButton.tsx` (depends on T035): `Button variant="outline"` with `sharedMessages.signOut`, disabled while the mutation is pending; export it from `src/features/auth/index.ts`
- [X] T037 [US3] Update `src/app/HomePage.tsx` (depends on T036): add `LogoutButton` to the header, aligned right

**Checkpoint**: quickstart, seção 4, passa por inteiro

---

## Phase 6: User Story 4 - Trocar entre tema claro e escuro (Priority: P3)

**Goal**: botão no canto superior direito alterna claro/escuro, a escolha é lembrada e vale sobre o aparelho

**Independent Test**: com o aparelho claro, alternar para escuro, recarregar e continuar escuro sem piscar; remover a escolha e acompanhar o aparelho (quickstart, seção 5)

### Implementation for User Story 4

- [X] T038 [US4] Create `src/shared/theme/ThemeProvider.tsx` and `src/shared/theme/use-theme.ts` (data-model ThemePreference; research R6): `ThemeContext` with `{ theme: 'light' | 'dark'; toggleTheme(): void }`. The provider keeps `preference: 'light' | 'dark' | null` in state, initialized from `localStorage.getItem('gestio-theme')` (unknown values treated as `null`, access wrapped in `try/catch`), and `systemTheme` from `matchMedia('(prefers-color-scheme: dark)')` with a `change` listener; `theme = preference ?? systemTheme`; a `useEffect` calls `document.documentElement.classList.toggle('dark', theme === 'dark')`; `toggleTheme` sets the preference to the opposite of `theme` and writes it to `localStorage` under `gestio-theme`. `useTheme()` throws outside the provider
- [X] T039 [US4] Create `src/shared/theme/ThemeToggle.tsx` (depends on T038; contracts/ui-routes.md, Botão de tema; FR-021): `Button variant="outline" size="icon"` calling `toggleTheme`; icon `Moon` from `lucide-react` when `theme === 'light'` and `Sun` when `dark`, with `aria-hidden="true"`; `aria-label` and `title` set to `sharedMessages.useDarkTheme` when light and `sharedMessages.useLightTheme` when dark
- [X] T040 [US4] Update `src/app/App.tsx` (depends on T038): `ThemeProvider` as the outermost provider, wrapping `QueryClientProvider`
- [X] T041 [US4] Update `src/features/auth/pages/LoginPage.tsx` (depends on T039): place `ThemeToggle` absolutely in the top-right corner of the form column (`absolute top-4 right-4`, `lg:top-7 lg:right-7`), visible on mobile and on wide screens
- [X] T042 [US4] Update `src/app/HomePage.tsx` (depends on T039): add `ThemeToggle` to the header, to the left of `LogoutButton` when present

**Checkpoint**: quickstart, seção 5, passa por inteiro

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: documentação, conferências e validação final

- [X] T043 [P] Update `README.md`: in "Pré-requisitos", add that login requires the `gestio-backend` running at `http://localhost:5000` and that local development of the session needs Chrome, Edge or Firefox (Safari rejects the `Secure` cookie on `http://localhost`); add a section "API em desenvolvimento" explaining that `yarn dev` forwards `/api` to `VITE_API_PROXY_TARGET` (default `http://localhost:5000`), which can be set in a git-ignored `.env.local`; fix the sentence about port 5173 so it mentions the proxy instead of CORS
- [X] T044 [P] Check `docs/design-reference.md` against the delivered screen: every difference from the prototype (name, logo, "Manter conectado", "Esqueci a senha", input border color) is in "Desvios aprovados"; add a row for any other difference found
- [X] T045 [P] Search `src/` and `index.html` for leftovers: no occurrence of `Lastro`, `geist`, `Geist`, hex colors in class names, `localStorage` outside `src/shared/theme` and `index.html`, `document.cookie`, `any`, or comments
- [X] T046 Run `yarn build` and fix every type error
- [ ] T047 Run every step of `specs/002-login/quickstart.md` (sections 1 to 6) in Chrome with the backend running, including the color contrast check in DevTools for both themes, and fix what fails. For the focus indicator (FR-024), check that the visible focus on inputs and buttons has at least 3:1 against the background: the shadcn `ring-ring/50` halo alone does not reach it, so the full-opacity `border-ring` must be visible on focus; if a control shows only the halo, raise its focus style to full `ring-ring` in that component's classes and record the change in `docs/design-reference.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: no dependencies; T001 and T002 run in sequence (both edit `package.json`), T003 in parallel
- **Foundational (Phase 2)**: depends on Setup; BLOCKS all user stories
- **US1 (Phase 3)**: depends on Foundational
- **US2 (Phase 4)**: depends on Foundational; touches `router.tsx`, `GuestOnly.tsx` and `LoginPage.tsx` created in US1, so run after US1
- **US3 (Phase 5)**: depends on Foundational and on `HomePage.tsx` from US1 (T025)
- **US4 (Phase 6)**: depends on Foundational; T041 and T042 touch `LoginPage.tsx` and `HomePage.tsx` from US1
- **Polish (Phase 7)**: depends on all user stories

### User Story Dependencies

- **US1 (P1)**: independent after Foundational
- **US2 (P2)**: builds on the US1 routes and login page
- **US3 (P3)**: independent of US2 and US4; needs the US1 home page
- **US4 (P3)**: independent of US2 and US3; the provider and toggle (T038–T040) can start right after Foundational

### Within Each User Story

- Messages and schema before form; API function before hook; hook before component; component before page; page before router
- Story complete before moving to the next priority

### Parallel Opportunities

- Setup: T003 alongside T001/T002
- Foundational: T006, T007, T010, T013 together; T008 after T007; T004 → T005 in sequence (same file)
- US1: T016, T018, T020, T022 together; T017 after T016
- US2: T026 and T027 together
- After US1: US3 (T034–T037) and US4 (T038–T040) can run in parallel; only T037/T042 share `HomePage.tsx`
- Polish: T043, T044, T045 together

---

## Parallel Example: User Story 1

```text
Task: "Create src/features/auth/messages.ts"
Task: "Create src/features/auth/api/login.ts"
Task: "Create src/features/auth/components/PasswordInput.tsx"
```

## Parallel Example: User Story 2

```text
Task: "Create src/shared/session/return-to.ts"
Task: "Create src/shared/session/unauthorized-handler.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1: Setup
2. Phase 2: Foundational
3. Phase 3: US1
4. **STOP and VALIDATE**: quickstart, seção 2

### Incremental Delivery

1. Setup + Foundational → visual base (paleta, fonte, tema do aparelho) e sessão verificada
2. US1 → login funcionando (MVP)
3. US2 → área interna protegida e sessão expirada tratada
4. US3 → sair
5. US4 → botão de tema
6. Polish → README, conferências e quickstart completo

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Pare em qualquer checkpoint para validar a história de forma independente
- Ao terminar, avise que está pronto para commit e proponha a mensagem; o usuário decide
