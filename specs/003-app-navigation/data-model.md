# Data Model: Navegação principal

A feature não cria dado de servidor nem chama endpoint novo. Os modelos abaixo são
configuração estática do frontend (`src/app/navigation.ts`) e dados derivados da sessão já
existente (spec 002).

## NavDestination

Área da navegação principal.

| Campo | Tipo | Regra |
|-------|------|-------|
| `id` | `'dashboard' \| 'sales' \| 'customers' \| 'finance' \| 'receivables'` | único |
| `path` | `string` | endereço da área; único |
| `label` | `string` | rótulo na barra lateral e título da tela provisória (de `navigationMessages`) |
| `icon` | componente de ícone do `lucide-react` | |

Valores:

| `id` | `path` | `label` | Ícone |
|------|--------|---------|-------|
| `dashboard` | `/` | Painel | `LayoutDashboard` |
| `sales` | `/vendas` | Vendas | `ReceiptText` |
| `customers` | `/clientes` | Clientes | `Users` |
| `finance` | `/financeiro` | Financeiro | `Wallet` |
| `receivables` | `/a-receber` | A receber | `HandCoins` |

Ordem na barra lateral: a da tabela.

## TabItem

Posição da Tab Bar (só celular).

| Campo | Tipo | Regra |
|-------|------|-------|
| `id` | `'home' \| 'sales' \| 'register' \| 'cash' \| 'customers'` | único |
| `label` | `string` | rótulo visível; no `register`, só `aria-label` |
| `to` | `string \| null` | destino; `null` no `register`, que abre o painel |
| `activeFor` | `NavDestination['id'][]` | áreas em que a aba fica ativa |

| `id` | `label` | `to` | `activeFor` |
|------|---------|------|-------------|
| `home` | Início | `/` | `dashboard` |
| `sales` | Vendas | `/vendas` | `sales` |
| `register` | Registrar | `null` | — |
| `cash` | Caixa | `/financeiro` | `finance`, `receivables` |
| `customers` | Clientes | `/clientes` | `customers` |

## QuickAction

Ação do painel "Registrar" e, no caso de `newSale`, do botão "Nova venda" da barra lateral.

| `id` | `label` | `path` | Área ativa (`NavDestination.id`) | Título da tela provisória |
|------|---------|--------|----------------------------------|---------------------------|
| `newSale` | Nova venda | `/vendas/nova` | `sales` | Nova venda |
| `income` | Entrada | `/financeiro/entrada` | `finance` | Registrar entrada |
| `expense` | Saída | `/financeiro/saida` | `finance` | Registrar saída |
| `receive` | Receber | `/a-receber/recebimento` | `receivables` | Registrar recebimento |
| `newCustomer` | Cliente | `/clientes/novo` | `customers` | Novo cliente |

## Regra do item ativo

`getActiveDestination(pathname): NavDestination['id'] | null`

1. `/` só casa com o endereço exato `/` (`end: true`).
2. As demais áreas casam com o próprio caminho e qualquer subcaminho (`end: false`), então
   `/vendas/nova` → `sales`.
3. Nenhum caminho casa com duas áreas, porque os prefixos são disjuntos; logo há no máximo um
   item ativo (FR-009).
4. Na Tab Bar, a aba ativa é a que tem a área ativa em `activeFor`.

## UserBadge (derivado)

Derivado de `SessionUser` (spec 002), sem estado próprio.

| Campo | Origem | Regra |
|-------|--------|-------|
| `name` | `user.name` | exibido cortado com reticências se não couber |
| `email` | `user.email` | idem |
| `initials` | `getInitials(name, email)` | 1ª letra da 1ª e da última palavra do nome, maiúsculas; nome vazio → 1ª letra do e-mail |

## Estado de interface

| Estado | Onde | Origem |
|--------|------|--------|
| barra cheia ou recolhida | `SidebarProvider open` | `useMediaQuery('(min-width: 1024px)')` |
| Tab Bar visível | `AppShell` | `useIsMobile()` e nenhum campo editável focado |
| painel "Registrar" aberto | `TabBar` (estado local) | fecha ao navegar, por Esc, clique fora ou ao sair da faixa de celular |
