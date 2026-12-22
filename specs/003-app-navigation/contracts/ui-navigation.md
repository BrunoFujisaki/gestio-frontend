# Contrato: Navegação e Rotas

Contrato de interface da feature 003. Dados das áreas, abas e ações em
[data-model.md](../data-model.md); decisões em [research.md](../research.md).

## Rotas

| Rota | Guarda | Layout | Conteúdo | Área ativa |
|------|--------|--------|----------|------------|
| `/login` | `GuestOnly` | nenhum | tela de login (spec 002) | — |
| `/` | `RequireAuth` | `AppShell` | provisória "Painel" | `dashboard` |
| `/vendas` | `RequireAuth` | `AppShell` | provisória "Vendas" | `sales` |
| `/vendas/nova` | `RequireAuth` | `AppShell` | provisória "Nova venda" | `sales` |
| `/clientes` | `RequireAuth` | `AppShell` | provisória "Clientes" | `customers` |
| `/clientes/novo` | `RequireAuth` | `AppShell` | provisória "Novo cliente" | `customers` |
| `/financeiro` | `RequireAuth` | `AppShell` | provisória "Financeiro" | `finance` |
| `/financeiro/entrada` | `RequireAuth` | `AppShell` | provisória "Registrar entrada" | `finance` |
| `/financeiro/saida` | `RequireAuth` | `AppShell` | provisória "Registrar saída" | `finance` |
| `/a-receber` | `RequireAuth` | `AppShell` | provisória "A receber" | `receivables` |
| `/a-receber/recebimento` | `RequireAuth` | `AppShell` | provisória "Registrar recebimento" | `receivables` |
| `*` | — | — | redireciona para `/` | — |

Guardas e redirecionamentos de sessão não mudam (spec 002, `contracts/ui-routes.md`).
`app/HomePage.tsx` deixa de existir.

## Tela provisória

- `h1` com o título da rota.
- `Empty` com ícone `Construction`, título "Em construção" e descrição "Esta área ainda está
  sendo construída.".
- Conteúdo ocupa toda a largura disponível ao lado da barra, sem largura máxima nem margem
  automática; espaçamento interno 16 px no celular, 24 px em `md` e 32 px em `lg`.

## Layout por largura

| Faixa | Barra lateral | Tab Bar | Cabeçalho do celular |
|-------|---------------|---------|----------------------|
| < 768 px | não renderiza | fixa embaixo | só em `/` |
| 768–1023 px | recolhida (76 px) | não renderiza | não |
| ≥ 1024 px | cheia (232 px) | não renderiza | não |

A barra lateral fica fixa na altura da tela; só o conteúdo rola. A troca entre faixas acontece
ao redimensionar, sem recarregar e sem mudar a rota.

## Barra lateral

`Sidebar collapsible="icon"` dentro de `SidebarProvider` controlado pela largura. Raiz semântica:
`nav` com `aria-label="Principal"` envolvendo o menu de áreas.

De cima para baixo:

| Bloco | Barra cheia | Barra recolhida |
|-------|-------------|-----------------|
| Marca (`SidebarHeader`) | "Gestio" em texto | "G" em quadrado `bg-sidebar-primary`, com `aria-label` "Gestio" |
| Nova venda | botão primário de largura total com ícone `Plus` e rótulo; leva a `/vendas/nova` | só ícone; `tooltip` "Nova venda" |
| Áreas (`SidebarMenu`) | ícone + rótulo, na ordem do data model | só ícone; `tooltip` com o rótulo |
| Tema (`SidebarFooter`) | ícone `Moon`/`Sun` + "Usar tema escuro"/"Usar tema claro" | só ícone; `tooltip` com o rótulo |
| Usuário | `Avatar` com iniciais, nome e e-mail truncados, botão ícone `LogOut` com `aria-label` "Sair" | `Avatar` com iniciais e, abaixo, botão `LogOut` com `tooltip` "Sair" |

Item de área ativo: `isActive`, `aria-current="page"`, fundo `sidebar-accent`, texto
`sidebar-accent-foreground`, negrito. Só um ativo por vez.

## Tab Bar

`nav` com `aria-label="Principal"`, fixa embaixo, grade de 5 colunas, respeita
`env(safe-area-inset-bottom)`. Não renderiza enquanto um campo editável estiver focado.

| Posição | Elemento | Conteúdo | Ação |
|---------|----------|----------|------|
| 1 | `Link` | ícone `LayoutDashboard` + "Início" | `/` |
| 2 | `Link` | ícone `ReceiptText` + "Vendas" | `/vendas` |
| 3 | `Button` (`SheetTrigger`) | ícone `Plus` em quadrado primário de 54 px; `aria-label` "Registrar" | abre o painel |
| 4 | `Link` | ícone `Wallet` + "Caixa" | `/financeiro` |
| 5 | `Link` | ícone `Users` + "Clientes" | `/clientes` |

Aba ativa: `aria-current="page"`, cor `text-link`, negrito. Inativa: `text-muted-foreground`.
Altura de cada alvo ≥ 54 px. O conteúdo da página reserva espaço embaixo para a barra.

## Painel "Registrar"

`Sheet side="bottom"` com `SheetTitle` "Registrar" e `SheetDescription` só para leitor de tela
("Escolha o que registrar.").

| Ordem | Ícone | Rótulo | Destino |
|-------|-------|--------|---------|
| 1 | `ShoppingCart` | Nova venda | `/vendas/nova` |
| 2 | `ArrowDownToLine` | Entrada | `/financeiro/entrada` |
| 3 | `ArrowUpFromLine` | Saída | `/financeiro/saida` |
| 4 | `HandCoins` | Receber | `/a-receber/recebimento` |
| 5 | `UserPlus` | Cliente | `/clientes/novo` |

Cada ação é um link de largura total com altura ≥ 48 px. O painel fecha ao escolher uma ação,
por Esc, clique fora, botão de fechar, mudança de endereço (inclusive Voltar do navegador) e ao
sair da faixa de celular. Foco preso no painel enquanto aberto; ao fechar, volta ao botão
"Registrar".

## Cabeçalho do celular (`/`)

Linha no topo do conteúdo, só na faixa de celular e só em `/`: "Gestio" à esquerda; à direita o
`ThemeToggle` existente e um botão só com ícone `LogOut`, `aria-label` "Sair", desabilitado
durante a saída. Alvos de 44 × 44 px.

## Acessibilidade

- Todos os itens alcançáveis por Tab, com foco visível (`ring`).
- Ícones decorativos com `aria-hidden="true"`; botões só com ícone têm `aria-label`.
- O item atual tem `aria-current="page"` na barra e na Tab Bar.
- Na barra recolhida, `tooltip` aparece no hover e no foco do teclado.
- Textos em `navigationMessages` (`src/app/messages.ts`) e `sharedMessages`.
