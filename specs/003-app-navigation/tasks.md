---

description: "Task list for feature 003-app-navigation"
---

# Tasks: Navegação principal (sidebar e Tab Bar)

**Input**: Design documents from `specs/003-app-navigation/`

**Prerequisites**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/ui-navigation.md](contracts/ui-navigation.md),
[quickstart.md](quickstart.md)

**Tests**: nenhuma tarefa de teste automatizado (fora do escopo; constituição v2.0.0). A
validação é manual, pelos passos do [quickstart.md](quickstart.md), mais `yarn build`.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Todos os caminhos são relativos à raiz do repositório.

## Regras para todas as tarefas

- Nenhum comentário em código, configuração, HTML ou CSS (Princípio VII).
- Código em inglês. Todo texto visível ao usuário em pt-BR, vindo de `src/app/messages.ts`
  (`navigationMessages`) ou `src/shared/lib/messages.ts` (`sharedMessages`), nunca escrito
  direto no JSX.
- TypeScript `strict`, sem `any`. Imports com o alias `@/`.
- Todo elemento de interface com equivalente no shadcn/ui usa o componente de `src/shared/ui`
  (Princípio VI). Cores só pelos tokens do tema (`bg-sidebar-primary`, `text-link`,
  `text-muted-foreground` etc.), nunca hex nas classes.
- Ícones do `lucide-react` com `aria-hidden="true"`; botão só com ícone tem `aria-label`.
- Comandos de pacote só com `yarn`; nunca `npm`, `npx` ou `pnpm`. Nenhuma dependência nova é
  aprovada nesta feature: se qualquer comando quiser adicionar pacote ao `package.json`, pare e
  peça confirmação ao usuário.
- `src/features/*` não importa de `src/app` nem de outra feature (Princípio III).
- Não executar `git` nem `gh`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: componentes do shadcn/ui e ajuste do HTML base

- [X] T001 Rodar `yarn shadcn add sidebar sheet tooltip avatar empty` na raiz e aceitar a sobrescrita de `src/shared/ui/separator.tsx` (só remove `"use client"`). Conferir que foram criados `src/shared/ui/sidebar.tsx`, `sheet.tsx`, `tooltip.tsx`, `avatar.tsx`, `empty.tsx`, `skeleton.tsx` e `src/shared/lib/hooks/use-mobile.ts`, e que o bloco `dependencies`/`devDependencies` do `package.json` não ganhou pacote novo (o `cn` já existe). Se ganhou, desfazer e parar (research R1)
- [X] T002 Editar `src/shared/ui/sidebar.tsx` (research R3): remover `SIDEBAR_COOKIE_NAME`, `SIDEBAR_COOKIE_MAX_AGE` e a linha `document.cookie = ...` de `setOpen`; remover `SIDEBAR_KEYBOARD_SHORTCUT` e o `React.useEffect` que registra o `keydown`; remover todos os comentários. Manter o restante da API (`SidebarProvider` com `open`/`onOpenChange`, `useSidebar`, `SidebarMenuButton` com `tooltip` e `isActive`) inalterado
- [X] T003 [P] Remover comentários dos demais arquivos gerados no T001, se houver, em `src/shared/ui/sheet.tsx`, `src/shared/ui/tooltip.tsx`, `src/shared/ui/avatar.tsx`, `src/shared/ui/empty.tsx` e `src/shared/ui/skeleton.tsx` (Princípio VII)
- [X] T004 [P] Em `index.html`, trocar o `meta viewport` para `width=device-width, initial-scale=1.0, viewport-fit=cover`, para `env(safe-area-inset-bottom)` funcionar no celular (research R7)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: hooks, textos, configuração de navegação, tela provisória, layout base e rotas

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 [P] Criar `src/shared/lib/hooks/use-media-query.ts` exportando `useMediaQuery(query: string): boolean`, implementado com `useSyncExternalStore`: `subscribe` registra `change` em `window.matchMedia(query)` e devolve a remoção; `getSnapshot` devolve `window.matchMedia(query).matches` (research R2)
- [X] T006 Reescrever `src/shared/lib/hooks/use-mobile.ts` mantendo a assinatura `export function useIsMobile(): boolean`, agora como `return useMediaQuery('(max-width: 767.98px)')` importado de `@/shared/lib/hooks/use-media-query` (depende de T005; research R2)
- [X] T007 [P] Criar `src/shared/lib/initials.ts` exportando `getInitials(name: string, email: string): string`: separar `name.trim()` por espaços; com uma palavra, a 1ª letra dela; com duas ou mais, a 1ª letra da 1ª e da última; resultado em maiúsculas (`toLocaleUpperCase('pt-BR')`); com nome vazio, a 1ª letra de `email` em maiúsculas ("Beatriz Aroeira" → "BA", "Ana" → "A") (data-model UserBadge, research R10)
- [X] T008 [P] Criar `src/app/messages.ts` exportando `navigationMessages` (`as const`) com: `mainNav: 'Principal'`, `dashboard: 'Painel'`, `sales: 'Vendas'`, `customers: 'Clientes'`, `finance: 'Financeiro'`, `receivables: 'A receber'`, `home: 'Início'`, `cash: 'Caixa'`, `register: 'Registrar'`, `registerDescription: 'Escolha o que registrar.'`, `newSale: 'Nova venda'`, `income: 'Entrada'`, `expense: 'Saída'`, `receive: 'Receber'`, `newCustomer: 'Cliente'`, `incomeTitle: 'Registrar entrada'`, `expenseTitle: 'Registrar saída'`, `receiveTitle: 'Registrar recebimento'`, `newCustomerTitle: 'Novo cliente'`, `underConstructionTitle: 'Em construção'`, `underConstructionDescription: 'Esta área ainda está sendo construída.'` (research R11)
- [X] T009 Criar `src/app/navigation.ts` (depende de T008) com os tipos e dados exatamente como em [data-model.md](data-model.md): `NavDestinationId = 'dashboard' | 'sales' | 'customers' | 'finance' | 'receivables'`; `navDestinations` na ordem Painel `/` `LayoutDashboard`, Vendas `/vendas` `ReceiptText`, Clientes `/clientes` `Users`, Financeiro `/financeiro` `Wallet`, A receber `/a-receber` `HandCoins`; `tabItems` com `home` → `/` (`activeFor: ['dashboard']`), `sales` → `/vendas` (`['sales']`), `register` (`to: null`), `cash` → `/financeiro` (`['finance', 'receivables']`), `customers` → `/clientes` (`['customers']`), com ícones `LayoutDashboard`, `ReceiptText`, `Plus`, `Wallet`, `Users`; `quickActions` com `newSale` `/vendas/nova` `ShoppingCart` (título "Nova venda"), `income` `/financeiro/entrada` `ArrowDownToLine` ("Registrar entrada"), `expense` `/financeiro/saida` `ArrowUpFromLine` ("Registrar saída"), `receive` `/a-receber/recebimento` `HandCoins` ("Registrar recebimento"), `newCustomer` `/clientes/novo` `UserPlus` ("Novo cliente"), cada um com `label` curto do painel e `title` da tela; e `getActiveDestination(pathname: string): NavDestinationId | null` usando `matchPath` do `react-router`, com `end: true` só para `/` e `end: false` para as demais. Rótulos e títulos vêm de `navigationMessages`
- [X] T010 [P] Criar `src/app/layout/PlaceholderPage.tsx` exportando `PlaceholderPage({ title }: { title: string })`: contêiner `w-full px-4 py-6 md:px-6 lg:px-8`, sem largura máxima, `h1` com `title` (`text-3xl font-bold tracking-tight`) e abaixo um `Empty` com `EmptyHeader`, `EmptyMedia variant="icon"` com o ícone `Construction`, `EmptyTitle` `navigationMessages.underConstructionTitle` e `EmptyDescription` `navigationMessages.underConstructionDescription` (depende de T008; contrato, Tela provisória)
- [X] T011 [P] Em `src/features/auth/index.ts`, adicionar `export { useLogout } from '@/features/auth/hooks/use-logout'` (research R8)
- [X] T012 Criar `src/app/layout/AppShell.tsx` exportando `AppShell`: `SidebarProvider` com `open={true}`, `onOpenChange` que não faz nada e `style` com `--sidebar-width: 14.5rem` e `--sidebar-width-icon: 4.75rem` (tipado como `React.CSSProperties`); dentro, `SidebarInset` com `<Outlet />`. Se o `Tooltip` gerado em `src/shared/ui/tooltip.tsx` não envolver o próprio `TooltipProvider`, envolver o `SidebarProvider` com `TooltipProvider` (research R1, R9)
- [X] T013 Atualizar `src/app/router.tsx` (depende de T009, T010, T012): dentro de `RequireAuth`, uma rota de layout com `element: <AppShell />` e os filhos `/`, `/vendas`, `/vendas/nova`, `/clientes`, `/clientes/novo`, `/financeiro`, `/financeiro/entrada`, `/financeiro/saida`, `/a-receber` e `/a-receber/recebimento`, cada um com `<PlaceholderPage title=... />` usando o `label` da área ou o `title` da ação de `src/app/navigation.ts`; manter `/login` com `GuestOnly` e `*` → `Navigate to="/" replace`. Remover `src/app/HomePage.tsx`, `src/features/auth/components/LogoutButton.tsx` e o export de `LogoutButton` em `src/features/auth/index.ts` (contrato, Rotas)
- [ ] T014 Rodar `yarn build` e confirmar que compila; com `yarn dev`, entrar e abrir cada uma das 10 rotas: cada uma mostra o título e "Em construção", ainda sem navegação

**Checkpoint**: rotas e tela provisória prontas; as histórias podem começar

---

## Phase 3: User Story 1 - Navegar pelas áreas no computador pela barra lateral (Priority: P1) 🎯 MVP

**Goal**: em tela larga, barra lateral cheia com marca, "Nova venda", as cinco áreas com item
ativo, controle de tema e bloco do usuário com "Sair".

**Independent Test**: [quickstart.md](quickstart.md), seção 2, em janela ≥ 1024 px.

- [X] T015 [P] [US1] Em `src/app/styles.css`, trocar no `:root` `--sidebar-accent: #DAE4F3` e `--sidebar-accent-foreground: #14284B`, e no `.dark` `--sidebar-accent: #22365E` e `--sidebar-accent-foreground: #A9C8FF`; nenhum outro token muda (research R9)
- [X] T016 [P] [US1] Criar `src/app/layout/SidebarUserFooter.tsx` exportando `SidebarUserFooter`, renderizado dentro de `SidebarFooter`: (1) `SidebarMenu` com um `SidebarMenuItem` cujo `SidebarMenuButton` (`size="lg"`, `onClick={toggleTheme}`) mostra `Moon` no tema claro ou `Sun` no escuro (20 px) e o texto `sharedMessages.useDarkTheme`/`useLightTheme` conforme `useTheme()`, com `tooltip` igual ao texto; (2) `SidebarSeparator`; (3) linha com `Avatar` 34 px (`AvatarFallback` `bg-sidebar-primary text-sidebar-primary-foreground` com `getInitials(user.name, user.email)`), bloco `min-w-0` com nome (`font-semibold truncate`) e e-mail (`text-sm text-muted-foreground truncate`) do `useAuth().user`, e `Button` `variant="outline"` `size="icon"` 36 px com ícone `LogOut`, `aria-label` e `title` `sharedMessages.signOut`, `disabled` enquanto `useLogout()` está `isPending`, `onClick={() => logout.mutate()}` (`useLogout` de `@/features/auth`) (contrato, Barra lateral; research R8)
- [X] T017 [US1] Criar `src/app/layout/AppSidebar.tsx` exportando `AppSidebar` (depende de T016): `Sidebar collapsible="icon"`; `SidebarHeader` com `sharedMessages.brandName` em texto (`text-xl font-bold tracking-tight`, altura 32 px, `px-2`); `SidebarContent` com (a) `SidebarGroup` contendo `SidebarMenu` com um item "Nova venda": `SidebarMenuButton asChild size="lg" tooltip={navigationMessages.newSale}` com `className` `bg-sidebar-primary text-sidebar-primary-foreground justify-center hover:bg-sidebar-primary/90 hover:text-sidebar-primary-foreground`, envolvendo `Link to="/vendas/nova"` com `Plus` e `<span>` do rótulo; (b) `SidebarGroup` com `<nav aria-label={navigationMessages.mainNav}>` e `SidebarMenu` gerado de `navDestinations`, cada `SidebarMenuItem` com `SidebarMenuButton asChild size="lg" isActive={active === d.id} tooltip={d.label}` envolvendo `Link to={d.path} aria-current={active === d.id ? 'page' : undefined}` com ícone (20 px) e `<span>` do rótulo, item ativo em negrito (`data-[active=true]:font-bold`), onde `active = getActiveDestination(useLocation().pathname)`; `SidebarFooter` com `SidebarUserFooter`. Itens com 42 px de altura (contrato, Barra lateral)
- [X] T018 [US1] Em `src/app/layout/AppShell.tsx`, renderizar `<AppSidebar />` antes do `SidebarInset` (depende de T017)
- [ ] T019 [US1] Validar pelo [quickstart.md](quickstart.md), seção 2, nos temas claro e escuro: item ativo único e destacado, recarga mantém a área, "Nova venda" leva a `/vendas/nova` com Vendas ativo, só o conteúdo rola, tema e "Sair" funcionam

**Checkpoint**: em tela larga, a navegação está completa e utilizável

---

## Phase 4: User Story 2 - Navegar pelas áreas no celular pela Tab Bar (Priority: P1)

**Goal**: no celular, Tab Bar fixa com Início, Vendas, Registrar, Caixa e Clientes; painel
"Registrar" com as cinco ações; cabeçalho com tema e "Sair" em `/`.

**Independent Test**: [quickstart.md](quickstart.md), seção 4, em 390 × 844.

- [X] T020 [P] [US2] Criar `src/shared/lib/hooks/use-editable-focus.ts` exportando `useEditableFocus(): boolean`: estado verdadeiro quando `document.activeElement` é `input` (exceto `type` `button`, `checkbox`, `radio`, `submit`, `reset`, `range`, `color`, `file`), `textarea`, `select` ou elemento com `isContentEditable`; atualizado por `focusin` e `focusout` no `document`, com o `focusout` reavaliando no próximo quadro (`requestAnimationFrame`) (research R7)
- [X] T021 [P] [US2] Criar `src/app/layout/RegisterSheet.tsx` exportando `RegisterSheet({ open, onOpenChange, trigger })` onde `trigger: React.ReactNode`: `Sheet open onOpenChange` com `SheetTrigger asChild` envolvendo `trigger`; `SheetContent side="bottom"` com `rounded-t-2xl` e `pb-[calc(1rem+env(safe-area-inset-bottom))]`, `SheetHeader` com `SheetTitle` `navigationMessages.register` e `SheetDescription className="sr-only"` `navigationMessages.registerDescription`; lista de `quickActions` na ordem Nova venda, Entrada, Saída, Receber, Cliente, cada uma `Button asChild variant="ghost"` de largura total, altura ≥ 48 px, alinhada à esquerda, envolvendo `Link to={a.path} onClick={() => onOpenChange(false)}` com ícone (22 px) e `label` (contrato, Painel "Registrar"; research R6)
- [X] T022 [US2] Criar `src/app/layout/TabBar.tsx` exportando `TabBar` (depende de T021): estado `open` local; `useEffect` que chama `setOpen(false)` quando `useLocation().key` muda; `nav` com `aria-label={navigationMessages.mainNav}` e classes `fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 items-center border-t bg-card px-2 pt-1.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]`; para cada item de `tabItems`: se `to` não é nulo, `Link` com altura 54 px, coluna com ícone 24 px e rótulo `text-[13px]`, `aria-current="page"` e `text-link font-bold` quando `item.activeFor` contém `getActiveDestination(pathname)`, senão `text-muted-foreground font-medium`; se é `register`, `RegisterSheet` com `trigger` = `Button` 54 × 54 px, `rounded-[17px] bg-primary text-primary-foreground`, ícone `Plus` 26 px e `aria-label={navigationMessages.register}`, centralizado na coluna (contrato, Tab Bar; research R7)
- [X] T023 [P] [US2] Criar `src/app/layout/MobileHomeHeader.tsx` exportando `MobileHomeHeader`: `header` com `flex items-center justify-between gap-3 px-4 pt-4`; à esquerda `sharedMessages.brandName` (`text-xl font-bold tracking-tight`); à direita `ThemeToggle` de `@/shared/theme/ThemeToggle` e `Button variant="outline" size="icon-lg"` com ícone `LogOut`, `aria-label` e `title` `sharedMessages.signOut`, `disabled` durante `useLogout().isPending`, `onClick={() => logout.mutate()}` (contrato, Cabeçalho do celular; research R8)
- [X] T024 [US2] Em `src/app/layout/AppShell.tsx` (depende de T020, T022, T023): `const isMobile = useIsMobile()` de `@/shared/lib/hooks/use-mobile`, `const editing = useEditableFocus()`, `pathname` de `useLocation()`; dentro do `SidebarInset`, antes do `Outlet`, renderizar `MobileHomeHeader` quando `isMobile && pathname === '/'`; dar ao `SidebarInset` a classe `pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0`; após o `SidebarInset`, renderizar `<TabBar />` quando `isMobile && !editing` (FR-015; research R2, R7)
- [ ] T025 [US2] Validar pelo [quickstart.md](quickstart.md), seção 4, itens 1 a 10, nos temas claro e escuro

**Checkpoint**: no celular, a navegação está completa; US1 e US2 funcionam juntas

---

## Phase 5: User Story 3 - Barra lateral recolhida em telas médias (Priority: P2)

**Goal**: entre 768 e 1023 px, barra só com ícones, dicas e caminho para "Sair"; troca automática
ao redimensionar.

**Independent Test**: [quickstart.md](quickstart.md), seção 3.

- [X] T026 [US3] Em `src/app/layout/AppShell.tsx`, trocar `open={true}` por `open={isWide}`, com `const isWide = useMediaQuery('(min-width: 1024px)')` de `@/shared/lib/hooks/use-media-query`; `onOpenChange` continua sem efeito (FR-013; research R2)
- [X] T027 [US3] Em `src/app/layout/AppSidebar.tsx`, usando `useSidebar().state === 'collapsed'`: no `SidebarHeader`, mostrar em vez do nome um quadrado 28 px `rounded-md bg-sidebar-primary text-sidebar-primary-foreground` com a letra "G" (`aria-hidden`) e um `span` `sr-only` com `sharedMessages.brandName`, centralizado; nos `SidebarMenuButton` (Nova venda e áreas), adicionar `group-data-[collapsible=icon]:size-11! group-data-[collapsible=icon]:justify-center` e centralizar os itens do menu no modo recolhido (`group-data-[collapsible=icon]:items-center` no `SidebarMenu`), para alvos de 44 × 44 px; confirmar que o `tooltip` aparece no hover e no foco (contrato, Barra lateral; research R9)
- [X] T028 [US3] Em `src/app/layout/SidebarUserFooter.tsx`, no estado `collapsed`: o botão de tema já vira só ícone com `tooltip` (aplicar as mesmas classes `size-11!` e centralização do T027); trocar a linha do usuário por uma coluna centralizada com o `Avatar` e, abaixo, `SidebarMenuButton` só com ícone `LogOut`, `tooltip={sharedMessages.signOut}`, `aria-label={sharedMessages.signOut}`, `disabled` durante a saída e o mesmo `onClick` de sair (US3 cenário 3)
- [ ] T029 [US3] Validar pelo [quickstart.md](quickstart.md), seção 3, e redimensionar entre as três faixas com uma área aberta, conferindo que a área e o item ativo se mantêm

**Checkpoint**: as três formas de navegação funcionam e trocam pela largura

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T030 [P] Acrescentar à tabela "Desvios aprovados" de `docs/design-reference.md` as sete linhas de [research.md](research.md#r12-desvios-do-protótipo-a-registrar), com data 2026-12-22 e as colunas Tela/área, O protótipo faz, O Gestio faz (FR-018)
- [X] T031 [P] Revisar `src/app/**`, `src/shared/lib/**` e `src/shared/ui/sidebar.tsx`: sem comentários, sem texto em pt-BR fora de `src/app/messages.ts` e `src/shared/lib/messages.ts`, sem hex em classes, sem `any`, sem import de `src/app` dentro de `src/features`, e sem `document.cookie` em `src/shared/ui/sidebar.tsx`
- [X] T032 Rodar `yarn build` e corrigir qualquer erro de tipos
- [ ] T033 Validar o [quickstart.md](quickstart.md), seções 1, 5 e 6, incluindo 320 px e 1920 px sem rolagem horizontal, zoom de 200 %, nome longo, `/qualquer-coisa` → `/` e `/login` sem navegação
- [X] T034 Avisar o usuário que a feature está pronta para commit e propor a mensagem `feat: sidebar and tab bar navigation (spec 003)` (Workflow e Limites)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: sem dependências. T002 e T003 dependem de T001; T004 é independente.
- **Foundational (Phase 2)**: depende do Setup. Bloqueia todas as histórias.
- **US1 (Phase 3)** e **US2 (Phase 4)**: dependem só da Phase 2 e são independentes entre si.
  Ambas editam `src/app/layout/AppShell.tsx` (T018 e T024), então essas duas tarefas não rodam
  ao mesmo tempo.
- **US3 (Phase 5)**: depende de US1 (edita `AppSidebar.tsx` e `SidebarUserFooter.tsx`).
- **Polish (Phase 6)**: depende das histórias desejadas.

### Within Each Phase

- T005 → T006; T008 → T009, T010; T009, T010, T012 → T013 → T014.
- T016 → T017 → T018 → T019.
- T021 → T022; T020, T022, T023 → T024 → T025.
- T026, T027, T028 → T029 (T027 e T028 em arquivos diferentes, mas T028 reaproveita as classes
  definidas no T027).

### Parallel Opportunities

- Setup: T003 e T004 juntas, depois do T001.
- Foundational: T005, T007, T008 e T011 juntas; depois T010 junto com T009.
- US1: T015 e T016 juntas.
- US2: T020, T021 e T023 juntas.
- US1 e US2 podem ser feitas por pessoas diferentes depois da Phase 2, combinando as edições do
  `AppShell.tsx`.
- Polish: T030 e T031 juntas.

## Parallel Example: User Story 2

```text
Task: "T020 [US2] use-editable-focus em src/shared/lib/hooks/use-editable-focus.ts"
Task: "T021 [US2] RegisterSheet em src/app/layout/RegisterSheet.tsx"
Task: "T023 [US2] MobileHomeHeader em src/app/layout/MobileHomeHeader.tsx"
```

## Implementation Strategy

### MVP First (User Story 1)

1. Phase 1 e Phase 2.
2. Phase 3 (US1): navegação completa em tela larga.
3. Parar e validar pela seção 2 do quickstart.

### Incremental Delivery

1. Setup + Foundational → rotas com telas provisórias.
2. US1 → barra lateral cheia (MVP para desktop).
3. US2 → Tab Bar e painel "Registrar" (celular, prioridade de uso do produto).
4. US3 → barra recolhida em telas médias.
5. Polish → desvios documentados, revisão e build.

Como US1 e US2 são ambas P1 e o celular é o uso principal (Princípio VI), US2 deve vir logo
depois de US1, antes de qualquer entrega.
