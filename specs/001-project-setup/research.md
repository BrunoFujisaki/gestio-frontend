# Research: Setup do Projeto Gestio Frontend

Decisões técnicas da spec 001. Versões exatas de pacotes são resolvidas na instalação e ficam
registradas no `yarn.lock`; este documento fixa apenas as versões maiores.

## R1. Runtime JavaScript

- **Decision**: Node.js 24 (LTS), declarado em `engines.node` como `>=24` no `package.json`.
- **Rationale**: é a linha LTS instalada na máquina de desenvolvimento (24.22.2), atende ao
  requisito mínimo do Vite e ainda traz o Corepack embutido, o que simplifica a preparação do
  Yarn (R2).
- **Alternatives considered**: Node 26 (versão LTS mais recente, mas não traz o Corepack, que
  teria de ser instalado à parte); Node 22 (LTS em manutenção, mais próximo do fim do suporte).

## R2. Gerenciador de pacotes

- **Decision**: Yarn 4, fixado via Corepack no campo `packageManager` do `package.json`
  (`corepack use yarn@4`), com `nodeLinker: node-modules` no `.yarnrc.yml`.
- **Rationale**: atende à constituição (Yarn, versão fixada em `packageManager`) e à
  clarificação de 2026-12-21 (Yarn 4 com `node_modules`). Com o Corepack, cada máquina usa a
  versão fixada sem versionar o binário do Yarn no repositório.
- **Preparação única da máquina**: `corepack enable`. No Windows, se o Node estiver em pasta
  protegida, o comando precisa de terminal como administrador. Em Node sem Corepack embutido,
  instalar o Corepack globalmente antes. Isso vai documentado no README (FR-011).
- **Arquivos versionados**: `package.json`, `yarn.lock`, `.yarnrc.yml`. Ignorados: `.yarn/*`
  (com as exceções recomendadas pelo Yarn: `patches`, `plugins`, `sdks`, `versions`) e
  `node_modules`. `.yarn/releases` não é versionado porque o Corepack fornece o binário.
- **Alternatives considered**: Plug'n'Play (rejeitado na clarificação); Yarn 1 (rejeitado na
  clarificação); versionar `.yarn/releases` com `yarnPath` (dispensa Corepack, mas coloca um
  binário de ~3 MB no repositório).

## R3. Criação do projeto

- **Decision**: criar os arquivos à mão, seguindo o template oficial `react-ts` do Vite, em vez
  de executar `yarn create vite` na raiz.
- **Rationale**: a raiz já contém `.claude/`, `.specify/`, `specs/` e `.git/`, e o gerador pede
  confirmação interativa para pasta não vazia. Além disso, boa parte do template seria removida:
  ESLint (fora do escopo), contador de demonstração, `App.css`, logos e comentários (Princípio
  VII).
- **Alternatives considered**: gerar em pasta temporária e copiar (mesmo resultado, mais passos e
  mais limpeza).

## R4. Build e servidor de desenvolvimento

- **Decision**: Vite (versão maior estável atual) com `@vitejs/plugin-react`. Scripts:
  `dev` = `vite`, `build` = `tsc -b && vite build`, `preview` = `vite preview`.
  `server.port = 5173` e `server.strictPort = true`.
- **Rationale**: `tsc -b` antes do build faz a checagem de tipos estrita falhar o build (FR-006).
  `strictPort` faz o `dev` falhar com a porta ocupada em vez de usar outra (FR-005), mantendo a
  origem liberada no CORS do backend.
- **Alternatives considered**: deixar a checagem de tipos só no editor (não atende FR-006).

## R5. TypeScript

- **Decision**: configuração em três arquivos do template do Vite (`tsconfig.json` com
  referências, `tsconfig.app.json`, `tsconfig.node.json`), com `strict: true`,
  `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch` e
  `noUncheckedSideEffectImports`. Alias `@/*` → `src/*` em `tsconfig.json` e `tsconfig.app.json`
  (exigência do CLI do shadcn/ui) e no `vite.config.ts`. Tipos do Vite via
  `"types": ["vite/client"]` no `tsconfig.app.json`, sem `src/vite-env.d.ts` (a diretiva `///`
  desse arquivo tem forma de comentário; Princípio VII).
- **Rationale**: `strict` é exigido pelo Princípio VII; os demais flags já vêm no template e pegam
  erros comuns sem custo. O alias evita imports relativos longos entre `app`, `shared` e
  `features`.
- **Alternatives considered**: um único `tsconfig.json` (mistura tipos do navegador com os do
  Node usados no `vite.config.ts`).

## R6. Estilo e tema

> **Atualização na implementação (2026-12-21)**: a fonte passou a ser a Geist do preset Nova
> (`@fontsource-variable/geist`, empacotada no build), por decisão do usuário; o restante desta
> decisão (tema por media query) se mantém.

- **Decision**: Tailwind CSS 4 via `@tailwindcss/vite`, CSS de entrada em `src/app/styles.css`.
  Fonte: pilha padrão do sistema do Tailwind (`font-sans`), sem fonte externa. Tema: variáveis de
  cor do shadcn/ui, com o tema escuro ativado por `@media (prefers-color-scheme: dark)` em vez da
  classe `.dark`, e `color-scheme: light dark` no `:root`.
- **Rationale**: a media query segue a preferência do aparelho e troca ao vivo, sem JavaScript,
  sem estado em Context e sem "piscar" no carregamento (FR-008, clarificação de 2026-12-21). As
  utilities `dark:` continuam funcionando ao redefinir a variante:
  `@custom-variant dark (@media (prefers-color-scheme: dark));`.
- **Alternatives considered**: classe `.dark` controlada por script (só faz sentido com botão de
  troca, rejeitado na clarificação); fonte web (dependência ou requisição externa sem necessidade).

## R7. Biblioteca de componentes

> **Atualização na implementação (2026-12-21)**: o shadcn CLI 4.24 não tem mais a opção de cor
> base; pede a biblioteca de base e um preset. Decisões do usuário: base **Radix**, preset **Nova**
> (com a fonte Geist). O `init` também adicionou `cn` (substitui `clsx` + `tailwind-merge`, que
> foram removidos), `shadcn` (fornece `shadcn/tailwind.css`) e `radix-ui`, e criou um `button.tsx`
> que foi apagado. Todas as mudanças foram aprovadas pelo usuário.

- **Decision**: shadcn/ui inicializado com o CLI oficial (`yarn dlx shadcn@latest init`, em modo
  não interativo, cor base `neutral`), seguido de três ajustes: (1) aliases do `components.json`
  alinhados ao Princípio III: `components` → `@/shared`, `ui` → `@/shared/ui`,
  `utils` → `@/shared/lib/utils`, `lib` → `@/shared/lib`, `hooks` → `@/shared/lib/hooks`;
  (2) `src/lib/utils.ts` movido para `src/shared/lib/utils.ts`; (3) tema escuro trocado da classe
  `.dark` para `@media (prefers-color-scheme: dark)` (R6). Nenhum componente é adicionado nesta
  entrega.
- **Rationale**: o CLI grava os valores oficiais das variáveis de cor (`oklch`) e a estrutura
  atual do `components.json`, sem depender de valores escritos de memória. Os ajustes são
  pequenos e localizados. Atende FR-009 (novos componentes entram com
  `yarn dlx shadcn@latest add <nome>` no lugar certo) sem criar UI que a spec não pede.
- **Pré-requisitos do `init`**: alias `@/*` nos tsconfig (R5) e um CSS com
  `@import "tailwindcss";` já importado pela aplicação, para o CLI detectar o Tailwind 4.
- **Salvaguarda**: se o `init` tentar adicionar dependência fora da lista aprovada, a
  implementação para e pede confirmação ao usuário.
- **Dependências que o shadcn/ui exige**: `class-variance-authority`, `clsx`, `tailwind-merge`,
  `lucide-react` e `tw-animate-css`. Não são novas tecnologias, mas são pacotes fora da lista
  nominal da constituição; ver Constitution Check no plano.
- **Alternatives considered**: escrever `components.json`, `cn` e variáveis à mão (evita ajustes,
  mas as dezenas de valores `oklch` ficariam sujeitas a erro de digitação ou de versão); instalar
  as dependências só quando o primeiro componente for adicionado (o `cn` em `shared/lib/utils`
  já depende de `clsx` e `tailwind-merge`).

## R8. Roteamento

- **Decision**: React Router 7 em modo "data" (`createBrowserRouter` + `RouterProvider`,
  importados de `react-router`). Rotas: `/` e `*`, ambas exibindo a `HomePage` vazia.
- **Rationale**: atende FR-010 (só a rota `/`) e o caso de borda de endereço inexistente, que
  mostra a mesma página sem tela de erro (a tela de erro padrão do React Router registra erro no
  console, o que violaria SC-004). O modo "data" é o que as próximas specs vão usar para rotas
  protegidas.
- **Alternatives considered**: `BrowserRouter` declarativo (funciona, mas migrar depois para o
  modo "data" exigiria reescrever as rotas).

## R9. Cache de dados de servidor

- **Decision**: TanStack Query 5 com um `QueryClient` único em `src/app/query-client.ts`, opções
  padrão da biblioteca, e `QueryClientProvider` envolvendo o `RouterProvider`. Sem Devtools.
- **Rationale**: atende FR-010 e o Princípio IV. Ajustes de `staleTime` e de retry ficam para a
  spec que fizer a primeira busca, quando houver um caso real para calibrar. Devtools não estão
  na stack aprovada.
- **Alternatives considered**: configurar `staleTime` e retry já agora (decisão sem dado real).

## R10. Formulários

- **Decision**: instalar `react-hook-form` 7, `zod` 4 e `@hookform/resolvers` 5. Nenhum
  formulário é criado.
- **Rationale**: US4 pede a stack instalada. `@hookform/resolvers` é a ponte oficial entre os
  dois e é necessária para o Princípio V; ver Constitution Check.
- **Alternatives considered**: adiar a instalação para a spec de login (setup menor, mas
  contradiz US4/FR-001).

## R11. Comentários do template

- **Decision**: remover todos os comentários dos arquivos gerados (`vite.config.ts`, `tsconfig*`,
  CSS do shadcn).
- **Rationale**: Princípio VII proíbe comentário explicativo no código.
