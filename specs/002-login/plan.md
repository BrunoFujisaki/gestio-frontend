# Implementation Plan: Tela de Login e Sessão

**Branch**: `002-login` | **Date**: 2026-12-22 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/002-login/spec.md`

## Summary

Tela de login com e-mail e senha, sessão por cookie `HttpOnly` restaurada com
`GET /api/v1/auth/me`, rotas protegidas com endereço de retorno, saída do sistema e troca de
tema claro/escuro. A sessão fica no TanStack Query (query `['session']`) e é exposta por um
`AuthContext` em `shared/session`; um `onError` global no `queryClient` trata o `401
unauthorized` de qualquer chamada. Em desenvolvimento, o Vite encaminha `/api` para o backend,
então o navegador vê a API na mesma origem. A interface usa componentes do shadcn/ui (`Field`,
`InputGroup`, `Button`, `Alert`, `Spinner`), e o tema segue o padrão do shadcn com a classe
`dark` no `<html>`, preferência em `localStorage` e script inline contra o flash. As cores do
protótipo substituem os valores dos tokens do shadcn em `styles.css`, e a fonte passa a ser a
Hanken Grotesk, valendo para toda a aplicação (research R10 e R11).

## Technical Context

**Language/Version**: TypeScript 7 (`strict`), React 19, Node.js 24

**Primary Dependencies**: Vite 8, React Router 8, TanStack Query 5, React Hook Form 7, Zod 4,
`@hookform/resolvers`, shadcn/ui 4 (preset Nova, `radix-ui`), Tailwind 4, lucide-react. Única
mudança de dependência: `@fontsource-variable/geist` → `@fontsource-variable/hanken-grotesk`,
confirmada pelo usuário (research R11).

**Storage**: cookie `gestio_session` gerenciado pelo navegador (não acessível ao código);
`localStorage` só para a preferência de tema (`gestio-theme`)

**Testing**: sem testes automatizados (constituição 2.0.0); validação manual pelo
[quickstart.md](quickstart.md) e `yarn build` para checagem de tipos

**Target Platform**: navegadores atuais (Chrome, Edge, Firefox, Safari), celular e desktop;
desenvolvimento local em Chrome, Edge ou Firefox (research R1)

**Project Type**: web application (SPA) consumindo a API do `gestio-backend`

**Performance Goals**: verificação de sessão ao abrir em uma única requisição; troca de tema
imediata (< 1 s, SC-007); nenhuma requisição extra após o login (usuário gravado direto no cache)

**Constraints**: sessão nunca lida nem guardada pelo frontend; sem flash de tema; telas a
partir de 320 px; textos em pt-BR centralizados

**Scale/Scope**: 1 tela (login), 1 página interna mínima, 3 endpoints do backend

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Como o plano atende | Status |
|-----------|---------------------|--------|
| I. Backend como fonte da verdade | Consome os endpoints de `gestio-backend/specs/002-users-authentication/contracts/http-api.md`; mensagens de erro exibidas como recebidas; sem regra de negócio no frontend | ✅ |
| II. Sessão por cookie HttpOnly | Só o cookie `gestio_session`; client único em `shared/api` com `credentials: 'include'`; sessão restaurada por `GET /auth/me` e exposta pelo `AuthContext`; `401` leva ao login | ✅ |
| III. Organização por feature | `features/auth` (login, logout); estado de sessão em `shared/session` e tema em `shared/theme`, pois serão usados por todas as features; `app` monta rotas e providers | ✅ |
| IV. Context + TanStack Query | Usuário só no cache da query `['session']`; `AuthContext` deriva status e guarda só o aviso; tema em Context | ✅ |
| V. Formulários e validação | React Hook Form + Zod; erros `{ errors: [{ code, message }] }` exibidos com a `message` recebida; respostas tipadas | ✅ (erros do login vão para o formulário, não para o campo, porque o contrato não indica campo) |
| VI. UI mobile-first e acessível | Componentes do shadcn/ui pelo CLI; nenhum componente próprio na tela de login; mobile-first; rótulos, foco visível, `role="alert"`; protótipo como referência com desvios registrados | ✅ |
| VII. Código sem comentários, inglês, pt-BR | Textos em `features/auth/messages.ts` e `shared/lib/messages.ts`; código em inglês; sem `any` | ✅ |
| Stack e Restrições | Troca da fonte (Geist → Hanken Grotesk) confirmada pelo usuário em 2026-12-22, via `yarn`; componentes via `yarn shadcn add`; se o CLI pedir outro pacote novo, parar e pedir confirmação | ✅ |
| Workflow e Limites | Sem mudança de contrato, CORS ou autenticação no backend (proxy sem `changeOrigin`, research R1); sem `git` pela IA | ✅ |

**Re-check pós-design**: os artefatos da Fase 1 não introduzem violação. Nenhuma entrada em
Complexity Tracking.

## Project Structure

### Documentation (this feature)

```text
specs/002-login/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── api-consumption.md
│   └── ui-routes.md
├── checklists/
│   └── requirements.md
└── tasks.md             # /speckit-tasks
```

### Source Code (repository root)

```text
index.html                         # script inline que aplica o tema antes da pintura
vite.config.ts                     # server.proxy /api → VITE_API_PROXY_TARGET
src/
├── main.tsx
├── app/
│   ├── App.tsx                    # ThemeProvider > QueryClientProvider > AuthProvider > RouterProvider
│   ├── router.tsx                 # /login (GuestOnly), / (RequireAuth), * → /
│   ├── query-client.ts            # QueryCache/MutationCache onError → handler de 401
│   ├── HomePage.tsx               # cabeçalho: Gestio, nome do usuário, ThemeToggle, LogoutButton
│   ├── RequireAuth.tsx
│   ├── GuestOnly.tsx
│   └── styles.css                 # dark por classe (.dark); paleta e fonte do protótipo
├── shared/
│   ├── api/
│   │   ├── http-client.ts         # request(), credentials: 'include'
│   │   └── errors.ts              # ApiError, NetworkError, helpers de mensagem
│   ├── session/
│   │   ├── AuthProvider.tsx       # AuthContext: status, user, notice, signIn, endSession
│   │   ├── use-auth.ts
│   │   ├── session-query.ts       # query ['session'] → GET /auth/me
│   │   ├── unauthorized-handler.ts
│   │   ├── return-to.ts           # validação do endereço de retorno
│   │   └── types.ts               # SessionUser, SessionStatus, SessionNotice
│   ├── theme/
│   │   ├── ThemeProvider.tsx
│   │   ├── use-theme.ts
│   │   └── ThemeToggle.tsx
│   ├── ui/                        # gerados pelo shadcn: button, input, label, field,
│   │                              # input-group, alert, spinner
│   ├── components/
│   │   └── FullScreenLoader.tsx   # Spinner centralizado
│   └── lib/
│       ├── utils.ts
│       └── messages.ts            # textos compartilhados
└── features/
    └── auth/
        ├── api/
        │   ├── login.ts           # POST /auth/login
        │   └── logout.ts          # POST /auth/logout
        ├── hooks/
        │   ├── use-login.ts       # mutation; onSuccess → signIn
        │   └── use-logout.ts      # mutation; onSettled → endSession
        ├── schemas/
        │   └── login-schema.ts
        ├── components/
        │   ├── LoginForm.tsx
        │   ├── PasswordInput.tsx  # InputGroup + "Mostrar"/"Ocultar"
        │   └── LogoutButton.tsx
        ├── pages/
        │   └── LoginPage.tsx
        ├── index.ts               # exporta LoginPage e LogoutButton para app/
        └── messages.ts
```

**Structure Decision**: SPA única na raiz, seguindo o Princípio III. Sessão e tema ficam em
`shared` porque todas as features futuras vão consumi-los (nome do usuário, rota protegida,
tema), e uma feature não pode importar de outra. `features/auth` contém só o que é da tela de
login e da ação de sair. As guardas de rota ficam em `app`, que compõe `shared` e `features`.
`LogoutButton` é exportado por `features/auth` e usado em `app/HomePage.tsx`; quando o layout
da área interna existir, ele passa para esse layout em `app`.

## Complexity Tracking

Sem violações.
