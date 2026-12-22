# Research: Navegação principal (sidebar e Tab Bar)

Decisões técnicas da feature 003. Referências: [spec.md](spec.md), protótipo de
`docs/design-reference.md` (artboards `Main.dc.html` e `Mobile.dc.html`) e
`specs/002-login/research.md` (R6 tema, R10 paleta).

## R1. Componentes do shadcn/ui

- **Decision**: adicionar pelo CLI (`yarn shadcn add sidebar sheet tooltip avatar empty`):
  - `sidebar` para a barra lateral cheia e recolhida (`collapsible="icon"`);
  - `sheet` (`side="bottom"`) para o painel "Registrar";
  - `tooltip` para as dicas da barra recolhida (já usado pelo `SidebarMenuButton`);
  - `avatar` (`AvatarFallback`) para as iniciais do usuário;
  - `empty` para o conteúdo das telas provisórias.

  O CLI também cria `skeleton.tsx` e `shared/lib/hooks/use-mobile.ts` e reescreve
  `separator.tsx` (só remove a linha `"use client"`). Ele lista `cn` como dependência, que já está
  no `package.json`: nenhum pacote novo entra. Se o CLI pedir outro pacote novo, a implementação
  para e pede confirmação (constituição, Stack e Restrições).
- **Rationale**: o Princípio VI exige o componente do shadcn quando existe equivalente. O
  `Sidebar` já cobre recolher para ícones, dicas no modo recolhido, `aria-current` por
  `isActive` e os tokens `--sidebar-*` que a spec 002 preencheu com a paleta do protótipo.
- **Alternatives considered**: barra lateral própria com `nav` e `Button` (rejeitada: o shadcn
  tem equivalente); `drawer` (vaul) para o painel "Registrar" (rejeitado: adiciona a dependência
  `vaul`; o `Sheet` usa o Dialog do `radix-ui` já instalado e dá foco preso, Esc e clique fora).

## R2. Faixas de largura e controle da barra

- **Decision**: três faixas, pelos pontos de quebra padrão do Tailwind:

  | Faixa | Largura | Navegação |
  |-------|---------|-----------|
  | celular | < 768 px (`md`) | Tab Bar; barra lateral não renderiza |
  | média | 768–1023 px | barra lateral recolhida (só ícones) |
  | larga | ≥ 1024 px (`lg`) | barra lateral cheia |

  O `SidebarProvider` é controlado: `open` = `useMediaQuery('(min-width: 1024px)')` e
  `onOpenChange` ignorado, então só a largura decide entre cheia e recolhida. O hook novo
  `shared/lib/hooks/use-media-query.ts` usa `useSyncExternalStore` com `matchMedia`, para ter o
  valor certo já na primeira renderização. O `useIsMobile` gerado pelo shadcn é reescrito sobre
  esse hook (`'(max-width: 767.98px)'`), mantendo a assinatura, e a Tab Bar renderiza quando
  `useIsMobile()` é verdadeiro: o `Sidebar` e a Tab Bar usam o mesmo critério e nunca aparecem
  juntos nem somem juntos.
- **Rationale**: o `useIsMobile` do shadcn usa 768 px, igual ao `md`, então a versão mobile do
  `Sidebar` (um `Sheet` que nunca abrimos) e a Tab Bar trocam no mesmo ponto. Desmontar a Tab Bar
  fora do celular fecha o painel "Registrar" quando a tela alarga (edge case da spec). Zoom de
  200 % reduz a largura útil e cai na faixa menor sozinho.
- **Alternatives considered**: 760 px e 1080 px do protótipo (rejeitado: fora dos pontos de
  quebra do Tailwind e da constituição; desvio registrado); deixar o usuário recolher a barra com
  `SidebarTrigger` (rejeitado: a spec define a forma pela largura, FR-013).

## R3. Ajustes no `sidebar.tsx` gerado

- **Decision**: depois de gerar, editar `src/shared/ui/sidebar.tsx` para:
  1. remover a gravação do cookie `sidebar_state` em `setOpen`;
  2. remover o atalho Ctrl/Cmd+B (`SIDEBAR_KEYBOARD_SHORTCUT` e o `useEffect` de `keydown`);
  3. remover os comentários do arquivo (Princípio VII).
- **Rationale**: o estado vem da largura, então nem cookie nem atalho fazem sentido. O atalho
  trocaria a barra contra a regra de largura, e o cookie seria um segundo cookie da aplicação sem
  função. O Princípio II trata só do `gestio_session`, mas não há motivo para criar outro.
- **Alternatives considered**: manter o arquivo intacto (rejeitado pelos motivos acima).

## R4. Rotas e item atual

- **Decision**: a rota protegida passa a ter uma rota de layout `AppShell` com `<Outlet />`:

  ```text
  RequireAuth
  └── AppShell
      ├── /                      Painel
      ├── /vendas                Vendas
      ├── /vendas/nova           Nova venda
      ├── /clientes              Clientes
      ├── /clientes/novo         Novo cliente
      ├── /financeiro            Financeiro
      ├── /financeiro/entrada    Registrar entrada
      ├── /financeiro/saida      Registrar saída
      ├── /a-receber             A receber
      └── /a-receber/recebimento Registrar recebimento
  ```

  Um único arquivo `src/app/navigation.ts` descreve áreas e ações (ver
  [data-model.md](data-model.md)). O item atual é calculado por prefixo de caminho com
  `matchPath` (`end: true` para `/`, `end: false` para as demais), na barra lateral e na Tab Bar.
  O link usa o `Link` do React Router com `aria-current="page"` quando ativo; no `Sidebar`, via
  `SidebarMenuButton asChild isActive`.
- **Rationale**: endereços em pt-BR, legíveis e recarregáveis (FR-002). Uma tabela só evita
  divergência entre barra e Tab Bar e garante um item ativo por vez (FR-009). `NavLink` sozinho
  não resolve a aba Caixa, que fica ativa em duas áreas.
- **Alternatives considered**: `NavLink` em cada item (rejeitado pela aba Caixa); endereços em
  inglês (rejeitado: são vistos pelo usuário).

## R5. Telas provisórias

- **Decision**: um componente `src/app/layout/PlaceholderPage.tsx` recebe o título, mostra um
  `h1` com ele e um `Empty` com "Em construção" e "Esta área ainda está sendo construída.". Cada
  rota de [R4](#r4-rotas-e-item-atual) usa esse componente até a feature da área substituir o
  `element` no `router.tsx`.
- **Rationale**: FR-003 e FR-010b. Fica em `app` porque é provisório e some feature por feature.
- **Alternatives considered**: uma página por área já dentro de `features/<area>` (rejeitado:
  criaria pastas de features que ainda não foram especificadas).

## R6. Painel "Registrar"

- **Decision**: `Sheet side="bottom"` com `SheetTitle` "Registrar" e as cinco ações como links
  de largura total, com ícone, na ordem do protótipo: Nova venda, Entrada, Saída, Receber,
  Cliente. O `Sheet` controla o estado aberto; o painel fecha:
  - ao escolher uma ação (o link navega e o `onClick` fecha);
  - por clique fora, Esc ou o botão de fechar do `SheetContent` (comportamento do Radix);
  - quando o endereço muda (efeito em `location.key`), o que cobre o botão Voltar do navegador;
  - quando a tela sai da faixa de celular (a Tab Bar desmonta, R2).

  O Radix prende o foco no painel e devolve ao botão "Registrar" ao fechar.
- **Rationale**: cobre os cenários 4–6 da User Story 2 e FR-010a sem código de foco próprio.
- **Alternatives considered**: empilhar uma entrada no histórico ao abrir, para o Voltar fechar
  sem navegar (rejeitado: complexo, interfere no endereço de retorno da spec 002, e a spec só
  exige que o painel feche).

## R7. Tab Bar

- **Decision**: componente próprio `src/app/layout/TabBar.tsx`: `nav` com `aria-label`
  "Principal", grade de cinco colunas, fixo embaixo (`fixed inset-x-0 bottom-0`), fundo `card`,
  borda superior `border`. Itens comuns são `Link` com ícone (24 px) e rótulo (13 px), altura de
  54 px, cor `muted-foreground` e, quando ativos, `text-link` e negrito. O central é um `Button`
  (`SheetTrigger`) de 54 × 54 px, `bg-primary`, cantos de 17 px, só com ícone `Plus` e
  `aria-label` "Registrar".

  Área segura: `viewport-fit=cover` no `meta viewport` do `index.html` e
  `pb-[env(safe-area-inset-bottom)]` na barra. O conteúdo ganha `padding-bottom` igual à altura
  da barra mais a área segura, para o fim da rolagem ficar visível (FR-015).

  Teclado virtual: o hook `shared/lib/hooks/use-editable-focus.ts` observa `focusin`/`focusout`
  no `document` e a Tab Bar não renderiza enquanto um `input`, `textarea`, `select` ou elemento
  `contenteditable` estiver focado.
- **Rationale**: o shadcn/ui não tem barra de abas de navegação. `Tabs` troca conteúdo dentro da
  página (`role="tablist"`), o que é semântica errada para links de rota, e `NavigationMenu` é
  menu suspenso de desktop. O Princípio VI permite componente próprio nesse caso, composto com
  `Button` e `Sheet`.
- **Alternatives considered**: `Tabs` do shadcn (rejeitado pela semântica); esconder a barra
  pelo evento `resize` do `visualViewport` (rejeitado: impreciso entre navegadores).

## R8. Tema, sair e bloco do usuário

- **Decision**:
  - `features/auth` passa a exportar `useLogout`. `LogoutButton` deixa de ser usado e é
    removido. O layout em `app` monta os botões de sair que precisa, com o texto
    `sharedMessages.signOut`, desabilitados enquanto a saída está em andamento.
  - **Barra cheia**: `SidebarFooter` com o controle de tema como `SidebarMenuButton` (ícone + o
    rótulo de `useTheme`, "Usar tema escuro"/"Usar tema claro"), separador e o bloco do usuário:
    `Avatar` com iniciais, nome e e-mail (cortados com reticências) e botão só com ícone
    `LogOut`, `aria-label` "Sair".
  - **Barra recolhida**: tema e sair como `SidebarMenuButton` só com ícone e `tooltip`; o
    `Avatar` aparece acima do botão de sair.
  - **Celular**: na rota `/`, o `AppShell` mostra acima do conteúdo um cabeçalho com "Gestio", o
    `ThemeToggle` existente e um botão só com ícone para sair. As demais áreas não têm esse
    cabeçalho, como no protótipo.
- **Rationale**: reaproveita o comportamento da spec 002 (FR-011) e respeita o Princípio III: a
  ação de sair continua em `features/auth`, e `app` compõe. Pôr o cabeçalho do celular no
  `AppShell`, e não na página do Painel, evita que a futura feature do Painel precise importar
  `features/auth`.
- **Alternatives considered**: `DropdownMenu` no avatar com "Sair" (padrão `sidebar-07` do
  shadcn) (rejeitado: o protótipo mostra o botão direto e é uma ação a menos); cabeçalho com tema
  e sair em todas as telas do celular (rejeitado: diverge do protótipo sem pedido).

## R9. Medidas e cores da barra

- **Decision**:
  - Larguras no `SidebarProvider`: `--sidebar-width: 14.5rem` (232 px) e
    `--sidebar-width-icon: 4.75rem` (76 px), como no protótipo.
  - Itens com 42 px de altura (`size="lg"` ajustado) e ícones de 20 px. No modo recolhido, os
    botões ficam centralizados com 44 × 44 px, por `className` no uso, sem editar as variantes
    do `sidebar.tsx`.
  - Tokens em `src/app/styles.css`: `--sidebar-accent` passa ao fundo do item ativo do protótipo
    (`#DAE4F3` claro, `#22365E` escuro) e `--sidebar-accent-foreground` à cor de link (`#14284B`
    claro, `#A9C8FF` escuro). O hover dos itens usa o mesmo token, como no `SidebarMenuButton`.
  - "Nova venda": `SidebarMenuButton` com `bg-sidebar-primary text-sidebar-primary-foreground`,
    ícone `Plus`, rótulo visível só na barra cheia e `tooltip` na recolhida.
  - Marca: "Gestio" em texto (20 px, negrito) na barra cheia; na recolhida, um quadrado de
    28 px `bg-sidebar-primary` com a letra "G".
- **Rationale**: FR-017 e o visual do protótipo, sem cor fixa nas classes. Contraste do item
  ativo: `#14284B` sobre `#DAE4F3` = 11,4:1 e `#A9C8FF` sobre `#22365E` = 7,1:1. Abas inativas:
  `#4E5B71` sobre `#FFFFFF` = 6,9:1 e `#A6B3CB` sobre `#162036` = 7,7:1. Ativas: `#14284B` sobre
  `#FFFFFF` = 14,6:1 e `#A9C8FF` sobre `#162036` = 9,6:1. Todos acima de 4,5:1.
- **Alternatives considered**: hover diferente do ativo com um token novo (rejeitado: mais um
  token para um efeito pequeno; o ativo continua distinto pelo negrito e por `aria-current`).

## R10. Iniciais do usuário

- **Decision**: função pura `getInitials(name, email)` em `src/shared/lib/initials.ts`: primeira
  letra da primeira e da última palavra do nome, em maiúsculas ("Beatriz Aroeira" → "BA"; "Ana"
  → "A"). Com nome vazio, a primeira letra do e-mail.
- **Rationale**: FR-012. Fica em `shared` porque outras telas (equipe, ficha) podem usar.

## R11. Textos

- **Decision**: textos da navegação em `src/app/messages.ts` (`navigationMessages`): rótulos das
  áreas, "Início", "Caixa", "Registrar", "Nova venda", "Entrada", "Saída", "Receber", "Cliente",
  "Principal" (rótulo do `nav`), títulos das telas provisórias, "Em construção" e a descrição.
  Os textos compartilhados existentes (`signOut`, `useDarkTheme`, `useLightTheme`,
  `brandName`) continuam em `shared/lib/messages.ts`.
- **Rationale**: Princípio VII e FR-016.

## R12. Desvios do protótipo a registrar

A implementação acrescenta à tabela de `docs/design-reference.md` (FR-018):

| Tela/área | O protótipo faz | O Gestio faz |
|-----------|-----------------|--------------|
| Navegação | Troca em 760 px e 1080 px | Troca em 768 px e 1024 px |
| Barra lateral | Bloco do usuário com nome da empresa e nome da pessoa | Nome e e-mail do usuário; o backend não informa empresa |
| Barra lateral | Selo com a quantidade de atrasos em "A receber" | Não exibe; fica para a feature de A receber |
| Barra lateral recolhida | Símbolo do logotipo | Letra "G" em um quadrado da cor primária |
| Barra lateral | Hover sutil, diferente do fundo do item ativo | Hover e item ativo com o mesmo fundo; o ativo se distingue pelo negrito |
| Registrar | Entrada, Saída, Receber e Cliente abrem janelas sobre a tela | Abrem telas próprias, provisórias até a feature de cada ação |
| Nova venda (celular) | Ocupa a tela inteira, sem Tab Bar | Tela provisória com a Tab Bar; a feature de vendas decide |
