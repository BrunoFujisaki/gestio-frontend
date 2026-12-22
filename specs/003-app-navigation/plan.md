# Implementation Plan: Navegação principal (sidebar e Tab Bar)

**Branch**: `003-app-navigation` | **Date**: 2026-12-22 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-app-navigation/spec.md`

## Summary

Estrutura comum da área interna com a navegação do protótipo:

- **Tela larga (≥ 1024 px)**: barra lateral cheia, com o `Sidebar` do shadcn/ui.
- **Tela média (768–1023 px)**: a mesma barra recolhida em ícones (`collapsible="icon"`).
- **Celular (< 768 px)**: Tab Bar própria fixa embaixo, com o painel "Registrar" em um `Sheet`
  que sobe de baixo.

Uma rota de layout `AppShell` dentro de `RequireAuth` envolve dez rotas novas: as cinco áreas e
as cinco ações rápidas. Por enquanto todas mostram uma tela provisória "Em construção". Um único
arquivo `src/app/navigation.ts` define áreas, abas e ações, e calcula o item ativo por prefixo
de caminho.

Tema e saída reaproveitam a spec 002: `useTheme`, `ThemeToggle` e `useLogout`, que passa a ser
exportado por `features/auth`. A forma da barra é decidida só pela largura (`useMediaQuery`). Por
isso o cookie e o atalho Ctrl+B do `sidebar.tsx` gerado são removidos.

## Technical Context

**Language/Version**: TypeScript 7 (`strict`), React 19, Node.js 24

**Primary Dependencies**: Vite 8, React Router 8, TanStack Query 5, shadcn/ui 4 (preset Nova,
`radix-ui`), Tailwind 4, lucide-react. Componentes novos pelo CLI: `sidebar`, `sheet`,
`tooltip`, `avatar`, `empty`, mais `skeleton` e o hook `use-mobile` que o `sidebar` traz. O
`cn` que o CLI lista já está no `package.json`, então nenhuma dependência nova entra (research
R1).

**Storage**: nenhum novo. A forma da barra não é persistida (research R3).

**Testing**: sem testes automatizados (constituição 2.0.0). Validação manual pelo
[quickstart.md](quickstart.md) e `yarn build` para checar os tipos.

**Target Platform**: navegadores atuais, no celular e no desktop, de 320 px a 1920 px

**Project Type**: web application (SPA) que consome a API do `gestio-backend`

**Performance Goals**: trocar de área sem recarregar e em menos de 1 s (SC-005); nenhuma
requisição nova à API por causa da navegação

**Constraints**: layout mobile-first; alvos de toque ≥ 44 px no celular; área segura inferior
respeitada; um único item ativo; textos em pt-BR centralizados; cores só por tokens

**Scale/Scope**: 1 layout, 2 formas de navegação (barra lateral e Tab Bar), 10 rotas
provisórias, nenhum endpoint

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano atende | Status |
|-----------|---------------------|--------|
| I. Backend como fonte da verdade | Nenhuma regra de negócio. O selo de atrasos, que dependeria de dados do backend, fica para a feature de A receber | ✅ |
| II. Sessão por cookie HttpOnly | A sessão não muda. O cookie `sidebar_state` do shadcn é removido, para a aplicação não criar cookie próprio (R3) | ✅ |
| III. Organização por feature | Layout, rotas e telas provisórias ficam em `app`. Hooks e utilitários genéricos em `shared`. `features/auth` exporta `useLogout`, e só `app` o importa | ✅ |
| IV. Context + TanStack Query | Nenhum dado de servidor novo. O usuário vem do `AuthContext` existente. O estado da barra fica no `SidebarProvider` (estado de UI) | ✅ |
| V. Formulários e validação | Não se aplica: a feature não tem formulários | ✅ |
| VI. UI mobile-first e acessível | `Sidebar`, `Sheet`, `Tooltip`, `Avatar`, `Empty` e `Button` do shadcn pelo CLI. A Tab Bar é o único componente próprio, porque o shadcn não tem equivalente (R7), e é composta com `Button` e `Sheet`. Celular primeiro, expandido com `md` e `lg`. `aria-current`, `aria-label` e foco visível. Desvios do protótipo registrados (R12) | ✅ |
| VII. Código sem comentários, inglês, pt-BR | Textos em `src/app/messages.ts` e `shared/lib/messages.ts`. Os comentários do `sidebar.tsx` gerado são removidos (R3). Sem `any` | ✅ |
| Stack e Restrições | Nada é adicionado à stack. Componentes entram por `yarn shadcn add`. Se o CLI pedir pacote novo, a implementação para e pede confirmação | ✅ |
| Workflow e Limites | Não muda backend, contrato, CORS nem autenticação. A IA não roda `git` | ✅ |

**Re-check pós-design**: os artefatos da Fase 1 não introduzem violação. Nenhuma entrada em
Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/003-app-navigation/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── ui-navigation.md
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
index.html                         # meta viewport com viewport-fit=cover
docs/design-reference.md           # + desvios da navegação (R12)
src/
├── app/
│   ├── router.tsx                 # RequireAuth > AppShell > 10 rotas; HomePage removida
│   ├── messages.ts                # novo: navigationMessages
│   ├── navigation.ts              # novo: áreas, abas, ações, getActiveDestination
│   ├── styles.css                 # --sidebar-accent e --sidebar-accent-foreground (R9)
│   ├── HomePage.tsx               # removido
│   └── layout/
│       ├── AppShell.tsx           # SidebarProvider + AppSidebar + conteúdo + TabBar/MobileHomeHeader
│       ├── AppSidebar.tsx         # marca, Nova venda, áreas, SidebarUserFooter
│       ├── SidebarUserFooter.tsx  # tema, Avatar, nome, e-mail, sair
│       ├── TabBar.tsx             # abas + RegisterSheet
│       ├── RegisterSheet.tsx      # Sheet bottom com as 5 ações
│       ├── MobileHomeHeader.tsx   # Gestio + ThemeToggle + sair, só em / no celular
│       └── PlaceholderPage.tsx    # h1 + Empty "Em construção"
├── shared/
│   ├── lib/
│   │   ├── initials.ts            # novo: getInitials
│   │   └── hooks/
│   │       ├── use-mobile.ts      # gerado pelo shadcn; reescrito sobre useMediaQuery (R2)
│   │       ├── use-media-query.ts # novo: useSyncExternalStore + matchMedia
│   │       └── use-editable-focus.ts # novo: campo editável focado
│   └── ui/                        # gerados: sidebar (ajustado, R3), sheet, tooltip,
│                                  # avatar, empty, skeleton; separator atualizado
└── features/
    └── auth/
        ├── index.ts               # + export useLogout; - LogoutButton
        └── components/
            └── LogoutButton.tsx   # removido (sem uso)
```

**Structure Decision**: a navegação é estrutura da aplicação, não de uma área de negócio. Por
isso fica em `src/app/layout`, que pode compor `shared` e `features` (Princípio III). As telas
provisórias também ficam em `app`. Cada feature futura substitui o `element` da sua rota em
`router.tsx` sem mexer no layout. O cabeçalho do celular fica no `AppShell` para que a futura
feature do Painel não precise importar `features/auth`. Hooks de mídia e foco e o cálculo de
iniciais são genéricos e ficam em `shared/lib`.

## Complexity Tracking

Sem violações.
