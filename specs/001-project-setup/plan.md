# Implementation Plan: Setup do Projeto Gestio Frontend

**Branch**: `001-project-setup` | **Date**: 2026-12-21 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-project-setup/spec.md`

## Summary

Criar o projeto React + Vite + TypeScript estrito na raiz do repositório, com dependências
gerenciadas por Yarn 4 (Corepack, `node_modules`), Tailwind 4 e shadcn/ui inicializado, tema
claro/escuro automático por media query, e a aplicação subindo dentro de `QueryClientProvider` e
`RouterProvider` com uma única página vazia. Sem features, client de API, testes ou lint.
Detalhes e alternativas em [research.md](research.md).

## Technical Context

**Language/Version**: TypeScript 7 em modo `strict`; Node.js 24 LTS (`engines.node >=24`)

**Primary Dependencies**: React 19, Vite 8 + `@vitejs/plugin-react`, Tailwind CSS 4 +
`@tailwindcss/vite`, shadcn/ui 4 com base Radix e preset Nova (`shadcn`, `radix-ui`, `cn`,
`class-variance-authority`, `lucide-react`, `tw-animate-css`, `@fontsource-variable/geist`),
React Router 8, TanStack Query 5, React Hook Form 7, Zod 4, `@hookform/resolvers` 7

**Versões na implementação**: as versões maiores instaladas ficaram acima das previstas no plano
original (TypeScript 5+ → 7, React Router 7 → 8, `@hookform/resolvers` 5 → 7). As APIs usadas
(`tsc -b`, `createBrowserRouter`, `RouterProvider`) foram conferidas e funcionam.

**Package Manager**: Yarn 4 via Corepack, `nodeLinker: node-modules`

**Storage**: N/A

**Testing**: N/A (fora do escopo; constituição v2.0.0)

**Target Platform**: navegadores modernos, celular e desktop; dev em `http://localhost:5173`

**Project Type**: web application (SPA, só frontend; o backend fica em `gestio-backend`)

**Performance Goals**: página inicial visível em menos de 5 minutos a partir de um clone novo
(SC-001); sem metas de runtime nesta entrega

**Constraints**: porta 5173 fixa (CORS do backend); build falha com erro de tipo; nenhum
comentário no código; nenhuma dependência fora da stack sem confirmação

**Scale/Scope**: 1 página vazia, 2 rotas (`/` e `*`), 0 componentes de UI

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio / Regra | Status | Como o plano atende |
|-------------------|--------|---------------------|
| I. Backend como fonte da verdade | Pass | Nenhuma chamada à API nesta entrega. |
| II. Sessão por cookie HttpOnly | Pass | Sem sessão nesta entrega; nada lê ou guarda cookie. |
| III. Organização por feature | Pass | `src/app` (providers, rotas, página inicial) e `src/shared` (`ui`, `lib`). Nenhuma pasta de feature vazia. |
| IV. Context para global, Query para API | Pass | `QueryClientProvider` ligado. Tema por media query, sem Context. |
| V. Formulários e validação | Pass | RHF, Zod e resolvers instalados; nenhum formulário. |
| VI. UI mobile-first e acessível | Pass | Tailwind + shadcn/ui; viewport para celular; `lang="pt-BR"`. |
| VII. Sem comentários, inglês, pt-BR | Pass | Comentários do template removidos (R11); código em inglês; único texto visível é o título "Gestio" no `index.html`. |
| Stack: Yarn, `yarn.lock`, `packageManager` | Pass | R2. |
| Stack: dependências fora da lista nominal | Pass | Aprovadas pelo usuário em 2026-12-21. Ver abaixo. |
| Git | Pass | A IA não executa `git`; o usuário commita. |

**Dependências que precisam de confirmação explícita do usuário.** Não são tecnologias novas:
são exigidas pelas ferramentas da stack aprovada para funcionar, mas a constituição exige
confirmação para qualquer dependência adicionada.

| Pacote | Exigido por | Tipo |
|--------|-------------|------|
| `@vitejs/plugin-react` | Vite (suporte a React) | dev |
| `@tailwindcss/vite` | Tailwind 4 (integração com Vite) | dev |
| `@types/react`, `@types/react-dom`, `@types/node` | TypeScript (tipos de React e do `vite.config.ts`) | dev |
| `class-variance-authority` | shadcn/ui (variantes) | runtime |
| `lucide-react` | shadcn/ui (ícones dos componentes) | runtime |
| `tw-animate-css` | shadcn/ui (animações dos componentes) | runtime |
| `@hookform/resolvers` | ponte React Hook Form ↔ Zod (Princípio V) | runtime |

**Mudanças aprovadas pelo usuário durante a implementação (2026-12-21)**, porque o shadcn CLI 4
mudou em relação ao que o plano previa:

| Pacote | Mudança | Motivo |
|--------|---------|--------|
| `radix-ui` | adicionado | base de componentes escolhida (Radix) |
| `@fontsource-variable/geist` | adicionado | preset Nova com a fonte Geist (substitui a fonte do sistema) |
| `cn` | adicionado | `cn()` oficial do shadcn, substitui `clsx` + `tailwind-merge` |
| `shadcn` | adicionado | fornece `shadcn/tailwind.css`, importado pelo CSS do preset |
| `clsx`, `tailwind-merge` | removidos | substituídos por `cn` |

Fica fora: ESLint e plugins do template do Vite, Devtools do TanStack Query, qualquer biblioteca
de teste.

**Re-check pós-design**: sem violações. Todas as dependências acima foram aprovadas pelo
usuário em 2026-12-21; nenhum gate pendente.

## Project Structure

### Documentation (this feature)

```text
specs/001-project-setup/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── developer-interface.md
├── checklists/
│   └── requirements.md
└── tasks.md              # gerado por /speckit-tasks
```

### Source Code (repository root)

```text
.gitignore
.yarnrc.yml
README.md
components.json
index.html
package.json
tsconfig.json
tsconfig.app.json
tsconfig.node.json
vite.config.ts
yarn.lock
public/
└── favicon.svg
src/
├── main.tsx
├── app/
│   ├── App.tsx            # QueryClientProvider + RouterProvider
│   ├── HomePage.tsx       # página vazia
│   ├── query-client.ts
│   ├── router.tsx         # rotas "/" e "*"
│   └── styles.css         # gerado pelo shadcn init; dark ajustado para media query
└── shared/
    └── lib/
        └── utils.ts       # cn() gerado pelo shadcn init, movido de src/lib
```

`src/shared/ui/` (componentes do shadcn/ui) e `src/features/` serão criados quando o primeiro
componente ou a primeira feature forem adicionados.

**Structure Decision**: projeto único na raiz do repositório, seguindo o Princípio III. A página
inicial fica em `src/app` porque não pertence a nenhuma feature e só existe como rota base.

## Complexity Tracking

Nenhuma violação a justificar.
