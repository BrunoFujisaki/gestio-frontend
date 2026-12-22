<!--
Sync Impact Report
- Version change: 2.1.0 → 2.1.1 (PATCH: clarificação do uso de componentes shadcn/ui)
- Modified principles:
  - VI. UI mobile-first e acessível: elemento com equivalente no shadcn/ui MUST usar esse
    componente; componente próprio só sem equivalente
- Modified sections: nenhuma
- Histórico: 2.1.0 permitiu usar o protótipo de `docs/design-reference.md` como referência, sem
  prevalecer sobre a constituição, a spec ou pedido do usuário; 2.0.0 removeu as regras sobre testes (Princípio VII, Stack e Restrições, Workflow);
  1.0.1 passou a citar `specs/*/contracts/http-api.md` do `gestio-backend` no Princípio I
- Princípios adotados na 1.0.0:
  - I. Backend como fonte da verdade
  - II. Sessão por cookie HttpOnly
  - III. Organização por feature
  - IV. Estado: Context para global, TanStack Query para API
  - V. Formulários e validação
  - VI. UI mobile-first e acessível
  - VII. Código sem comentários, em inglês, texto em pt-BR
- Added sections: Core Principles (I–VII), Stack e Restrições (inclui gerenciamento de
  dependências com Yarn), Workflow e Limites de Autonomia, Governance
- Removed sections: nenhuma
- Templates: nenhum template alterado (lidos em tempo de execução)
- Follow-up TODOs: nenhum
-->

# Gestio Frontend Constitution

## Core Principles

### I. Backend como fonte da verdade

O frontend MUST consumir a API do repositório `gestio-backend` e MUST seguir os contratos em
`specs/*/contracts/http-api.md` desse repositório. O frontend MUST NOT reimplementar regra de negócio; valores
calculados pelo backend (totais, saldos, situação) MUST ser exibidos como recebidos. Aritmética
de dinheiro MUST NOT usar `number` de ponto flutuante.

Rationale: evita divergência entre o que o backend persiste e o que o usuário vê.

### II. Sessão por cookie HttpOnly

A autenticação MUST usar exclusivamente o cookie `gestio_session`, que o frontend MUST NOT ler,
copiar nem armazenar (nem em `localStorage`, `sessionStorage` ou memória). Toda chamada à API
MUST usar `credentials: 'include'` por meio do client único em `shared/api`. A sessão MUST ser
restaurada via `GET /api/v1/auth/me` e exposta por um `AuthContext`. Resposta `401` MUST levar o
usuário ao login.

Rationale: o cookie é `HttpOnly; Secure; SameSite=Strict` e o header `Authorization` é ignorado
pelo backend.

### III. Organização por feature

O código MUST ser organizado em `src/app` (providers, rotas, layout), `src/shared` (api, ui, lib)
e `src/features/<feature>` (api, hooks, schemas, components, pages). Uma feature MUST NOT
importar de outra feature; só de `shared`. Código reutilizado por duas ou mais features MUST ir
para `shared`.

Rationale: espelha a separação por módulo do backend e limita acoplamento.

### IV. Estado: Context para global, TanStack Query para API

Dados vindos da API MUST ser buscados e mutados por TanStack Query, com invalidação explícita
das queries afetadas após cada mutação. Context API MUST ser usada apenas para estado global de
aplicação (sessão, tema, avisos). Dado de servidor MUST NOT ser copiado para Context ou para
estado local sem necessidade.

Rationale: cache e invalidação ficam em um só lugar.

### V. Formulários e validação

Formulários MUST usar React Hook Form com schema Zod. Erros `{ errors: [{ code, message }] }`
devolvidos pela API MUST ser exibidos ao usuário com a `message` recebida (já em pt-BR) e,
quando possível, associados ao campo. Respostas da API MUST ser tipadas; schemas Zod MUST ser
usados para validar entrada do usuário.

Rationale: validação de cliente é conveniência; o backend continua sendo a validação definitiva.

### VI. UI mobile-first e acessível

Estilo MUST usar Tailwind e componentes shadcn/ui. Todo elemento de interface que tenha
equivalente no shadcn/ui MUST usar esse componente, adicionado pelo CLI do shadcn; componente
próprio MUST ser criado só quando o shadcn/ui não oferecer um equivalente, e MUST ser composto a
partir dos componentes do shadcn/ui quando possível. Todo layout MUST ser projetado primeiro para
tela de celular e expandido com breakpoints (`sm:`, `md:`, `lg:`). Listas MUST ser cards no
mobile e MAY ser tabelas no desktop. Componentes interativos MUST ser acessíveis por teclado e
ter rótulo.

Telas MAY usar como referência de layout e estilo o protótipo visual registrado em
`docs/design-reference.md`. A referência MUST NOT prevalecer sobre esta constituição, sobre a
spec da feature nem sobre pedido explícito do usuário; em conflito, vale nesta ordem:
constituição, pedido do usuário e spec, protótipo. Todo desvio aprovado em relação ao protótipo
MUST ser registrado em `docs/design-reference.md`.

Rationale: o sistema é usado em celular e desktop, com prioridade para o celular. O protótipo
acelera o desenho das telas, mas é guia, não especificação.

### VII. Código sem comentários, em inglês, texto em pt-BR

Código MUST NOT conter comentário explicativo. Código (tipos, funções, arquivos) MUST ser
escrito em inglês. Todo texto exibido ao usuário MUST estar em português do Brasil e MUST estar
centralizado em arquivos de mensagens, não espalhado em componentes. TypeScript MUST usar
`strict` e MUST NOT usar `any` sem justificativa na revisão.

Rationale: a clareza vem de nomes e funções pequenas.

## Stack e Restrições

A stack aprovada é: React, Vite, TypeScript (strict), Tailwind, shadcn/ui, React Hook Form, Zod,
Context API, TanStack Query e React Router.

O gerenciador de dependências MUST ser o Yarn:

- instalação, adição, remoção e atualização de dependências MUST usar `yarn` (`yarn install`,
  `yarn add`, `yarn remove`, `yarn up`/`yarn upgrade`); `npm`, `npx` e `pnpm` MUST NOT ser usados
  para gerenciar dependências do projeto;
- o arquivo `yarn.lock` MUST ser versionado; `package-lock.json` e `pnpm-lock.yaml` MUST NOT
  existir no repositório;
- a versão do Yarn MUST ser fixada no campo `packageManager` do `package.json`;
- scripts do projeto MUST ser executados via `yarn <script>`.

Trocar, adicionar ou remover dependência ou tecnologia da stack, incluindo o gerenciador de
dependências, MUST ter confirmação explícita do usuário.

Rationale: um único gerenciador e um único lockfile garantem instalações reproduzíveis entre
máquinas e no CI.

## Workflow e Limites de Autonomia

A IA MUST parar, explicar e deixar a decisão para o time nos seguintes casos:

- trocar, adicionar ou remover dependência ou tecnologia da stack;
- exigir mudança de contrato de endpoint, CORS ou autenticação no backend;
- alterar regra de negócio existente;
- definir estratégia de deploy ou mexer em branch protection e versionamento.

Git: a IA MUST NOT executar `git` ou `gh` por conta própria. Ao terminar uma tarefa, MUST avisar
que está pronta para commit e propor a mensagem; o usuário decide se e quando commitar.

## Governance

Esta constituição prevalece sobre qualquer outra prática do projeto. Emendas MUST ser
propostas, documentadas e aplicadas somente com aprovação explícita do time, com incremento de
versão semântico:

- MAJOR: remoção ou redefinição incompatível de princípio;
- MINOR: novo princípio ou seção, ou expansão material;
- PATCH: clarificações e ajustes de redação.

Todo PR e review MUST verificar conformidade com estes princípios. Violações MUST ser
justificadas na seção Complexity Tracking do plan.

**Version**: 2.1.1 | **Ratified**: 2026-12-21 | **Last Amended**: 2026-12-22
