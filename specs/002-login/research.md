# Research: Tela de Login e Sessão

Decisões técnicas da spec 002. Contrato do backend usado como fonte:
`gestio-backend/specs/002-users-authentication/contracts/http-api.md`.

## R1. Como o navegador fala com a API em desenvolvimento

- **Decision**: proxy do servidor de desenvolvimento do Vite (`server.proxy`) encaminhando
  `/api` para `http://localhost:5000`, **sem** `changeOrigin`. O client usa URLs relativas
  (`/api/v1/...`), então o navegador vê a API na mesma origem do frontend.
- **Rationale**:
  - O cookie `gestio_session` é `SameSite=Strict`. Na mesma origem não há dúvida de envio.
  - O `OriginValidationMiddleware` do backend recusa `POST` cujo `Origin` não seja a própria
    origem do backend nem esteja em `Cors:AllowedOrigins`. Sem `changeOrigin`, o proxy repassa
    `Host: localhost:5173`; o backend calcula a própria origem como `http://localhost:5173`,
    igual ao `Origin` do navegador, e aceita mesmo sem `Cors__AllowedOrigins__0` no `.env`.
  - URLs relativas no frontend funcionam igual em produção se a API for servida na mesma origem,
    sem `VITE_API_URL` por ambiente.
  - Sem preflight de CORS nas chamadas.
- **Cookie `Secure` em `http://localhost`**: Chrome, Edge e Firefox tratam `localhost` como
  contexto seguro e aceitam o cookie. O Safari não aceita; desenvolvimento no Safari fica fora.
- **Alvo configurável**: a variável `VITE_API_PROXY_TARGET` (lida só no `vite.config.ts`, com
  padrão `http://localhost:5000`) permite outra porta sem editar código.
- **Alternatives considered**: chamar `http://localhost:5000` direto com CORS (funciona, pois o
  quickstart do backend já põe `http://localhost:5173` em `Cors__AllowedOrigins__0`, mas exige
  URL base por ambiente e preflight em cada `POST`); `changeOrigin: true` (o backend passaria a
  ver `Host: localhost:5000` e só aceitaria o `Origin: http://localhost:5173` se ele estivesse
  em `Cors__AllowedOrigins`).
- **Produção**: o frontend assume API na mesma origem, sob `/api`. Como servir os dois na mesma
  origem é decisão de deploy e fica fora desta feature.

## R2. Client HTTP único

- **Decision**: `src/shared/api/http-client.ts` com uma função `request` sobre `fetch`, sempre
  com `credentials: 'include'`, `Content-Type: application/json` quando há corpo e
  `Accept: application/json`. Resposta fora de 2xx vira `ApiError` (status, lista
  `{ code, message }`). Falha de rede vira `NetworkError`. `204` devolve `undefined`.
- **Rationale**: Princípio II (client único em `shared/api`, `credentials: 'include'`).
  Distinguir `ApiError` de `NetworkError` permite as mensagens de conexão da spec.
- **Corpo de erro fora do formato** (ex.: 502 do proxy com HTML): vira `ApiError` sem itens; a
  tela usa a mensagem genérica.
- **Alternatives considered**: axios ou ky (dependência nova sem ganho real para este uso).

## R3. Sessão: TanStack Query + `AuthContext`

- **Decision**:
  - Query `['session']` busca `GET /api/v1/auth/me`. `401` vira `null` (sem sessão), não erro.
    `retry: false`, `staleTime: Infinity`, sem refetch ao focar a janela.
  - O aviso `connection` é gravado no estado do `AuthContext` quando a query falha (efeito), e não
    calculado a partir do erro na renderização, para que `clearNotice()` consiga apagá-lo.
  - `AuthContext` (em `src/shared/session`) não guarda cópia do usuário: lê a query e expõe
    `status` (`checking` | `authenticated` | `unauthenticated`), `user`, `notice` e as ações
    `signIn(user)` e `endSession(notice)`.
  - Login: mutation em `features/auth`; no sucesso chama `signIn`, que grava
    `{ id, name, email }` direto no cache da query `['session']` (sem segundo `GET /me`).
  - Logout: mutation em `features/auth`; ao terminar, com sucesso ou não, chama `endSession`.
- **Rationale**: Princípio IV (dado de servidor no TanStack Query; Context só para estado
  global como sessão e avisos). O aviso ("sessão expirou", "falha de conexão") é estado de
  aplicação, não dado de servidor, e fica no Context.
- **Onde fica**: o estado de sessão é usado por todas as features futuras (nome do usuário,
  área protegida). Pelo Princípio III, uma feature não importa de outra; por isso o
  `AuthContext` fica em `shared/session`, e a feature `auth` fica só com a tela de login e as
  ações de entrar e sair.
- **Alternatives considered**: guardar o usuário em `useState` dentro do provider (cópia de dado
  de servidor, contra o Princípio IV); `AuthContext` dentro de `features/auth` (outras features
  não poderiam importá-lo).

## R4. Sessão expirada em qualquer chamada (`401`)

- **Decision**: `QueryCache` e `MutationCache` do `queryClient` recebem `onError`. Quando o erro
  é `ApiError` com status `401` e código `unauthorized`, chamam o handler registrado pelo
  `AuthContext` (`setUnauthorizedHandler` em `shared/session`), que executa
  `endSession('expired')`. O código `invalid_credentials` (login recusado) não dispara.
- **`endSession`**: grava `null` na query `['session']`, remove do cache todas as outras queries
  e define o aviso. As rotas protegidas reagem ao novo `status` e redirecionam (R5).
- **Rationale**: um único ponto trata o 401 de todas as features, sem cada tela repetir a
  lógica. Separar `unauthorized` de `invalid_credentials` segue o mapeamento de erros do
  contrato.
- **Alternatives considered**: tratar 401 dentro do `request` (o client teria de conhecer o
  `AuthContext` e o roteador, invertendo a dependência).

## R5. Rotas protegidas e endereço de retorno

- **Decision**:
  - `RequireAuth` (rota de layout) envolve a área interna: `checking` mostra o carregamento;
    `unauthenticated` faz `<Navigate to="/login" replace state={{ from }} />`, com `from` igual
    a `pathname + search + hash` atual.
  - `GuestOnly` envolve `/login`: `checking` mostra o carregamento; `authenticated` faz
    `<Navigate replace>` para o destino de retorno.
  - Destino de retorno só é aceito se começar com `/`, não começar com `//` nem `/\` e não for
    `/login`; senão, vai para `/`.
  - Todas as navegações de autenticação usam `replace`, então o botão voltar não leva a uma tela
    interna depois de sair.
- **Rationale**: o estado de navegação não aparece na URL e não pode ser usado para
  redirecionar para fora do sistema; a validação cobre o caso extremo mesmo assim.
- **Alternatives considered**: `?redirect=` na URL (visível e manipulável, exige a mesma
  validação); loaders do React Router (precisariam acessar a sessão fora do React e duplicariam
  o estado já exposto pelo `AuthContext`).

## R6. Tema claro/escuro com escolha do usuário

- **Decision**:
  - Seguir o padrão de dark mode do shadcn/ui para Vite: classe `dark` no `<html>`,
    `@custom-variant dark (&:is(.dark *))` e as variáveis escuras em `.dark { ... }` no
    `styles.css`, no lugar da media query atual.
  - Preferência guardada em `localStorage` na chave `gestio-theme` (`light` | `dark`). Ausente,
    segue `prefers-color-scheme` e acompanha mudanças do aparelho.
  - Um script inline no `<head>` do `index.html` aplica a classe antes da primeira pintura, para
    não piscar o tema errado (FR-022).
  - `ThemeProvider` / `useTheme` em `src/shared/theme` (Context, permitido pelo Princípio IV
    para tema) e `ThemeToggle` usando `Button` do shadcn (`variant="outline"`, `size="icon"`) com
    os ícones `Sun`/`Moon` do lucide.
- **Rationale**: é o padrão documentado pelo shadcn/ui; guardar a preferência de tema no
  `localStorage` não conflita com o Princípio II, que proíbe guardar a sessão, não preferências.
- **Alternatives considered**: `next-themes` (dependência nova, pensada para Next.js); menu com
  claro/escuro/sistema do exemplo do shadcn (o protótipo e a clarificação pedem um botão que só
  alterna).

## R7. Componentes do shadcn/ui

- **Decision**: adicionar pelo CLI (`yarn shadcn add ...`) os componentes `button`, `input`,
  `label`, `field`, `input-group`, `alert` e `spinner`, gerados em `src/shared/ui`.

  | Elemento da tela | Componente |
  |------------------|------------|
  | Campos E-mail e Senha com rótulo e erro | `Field`, `FieldLabel`, `FieldError`, `FieldGroup`, `Input` |
  | Senha com "Mostrar"/"Ocultar" | `InputGroup`, `InputGroupInput`, `InputGroupAddon`, `InputGroupButton` |
  | Botão "Entrar", "Sair", botão de tema | `Button` |
  | Erro do servidor, aviso de sessão expirada ou de conexão | `Alert`, `AlertDescription` |
  | Carregamento da sessão e do botão "Entrar" | `Spinner` |

  Componente próprio (sem equivalente no shadcn): só a marca "Gestio" em texto, com elementos
  HTML, Tailwind e os tokens do tema. O painel de marca do protótipo foi removido em 2026-12-22.
- **Rationale**: Princípio VI (2.1.1). O `Field` é o padrão do shadcn/ui 4 para formulários com
  React Hook Form (`Controller` + `Field`).
- **Dependências**: se o CLI pedir para instalar algum pacote que ainda não esteja no
  `package.json`, a implementação MUST parar e pedir confirmação (constituição, Stack e
  Restrições).
- **Alternatives considered**: componente `Form` antigo do shadcn (substituído pelo `Field` no
  shadcn/ui 4).

## R8. Formulário e validação

- **Decision**: React Hook Form com `zodResolver`. Schema `loginSchema`: `email` com `trim` antes
  da validação de formato; `password` obrigatória, sem `trim`. Mensagens do schema vêm de
  `features/auth/messages.ts`. Validação no envio (`mode: 'onSubmit'`) e revalidação ao digitar
  depois do primeiro envio (`reValidateMode: 'onChange'`).
- **Erros do servidor**: o contrato devolve `{ code, message }` sem campo; por isso as mensagens
  vão para um `Alert` acima do botão, uma linha por item, anunciado com `role="alert"`. Em qualquer
  falha do login (qualquer `ApiError` ou `NetworkError`) a senha é limpa e o foco volta para ela.
- **Rationale**: Princípio V. A validação do cliente evita idas ao servidor; a validação
  definitiva continua no backend.

## R9. Textos

- **Decision**: textos da tela de login em `src/features/auth/messages.ts`; textos
  compartilhados (carregamento, sessão expirada, falha de conexão, erro genérico, tema, "Sair")
  em `src/shared/lib/messages.ts`.
- **Rationale**: Princípio VII (textos em pt-BR centralizados em arquivos de mensagens).

## R10. Paleta de cores

- **Decision**: substituir os valores dos tokens do shadcn/ui em `styles.css` (`:root` e `.dark`)
  pelas cores do protótipo, mantendo os nomes dos tokens. Assim todos os componentes do shadcn
  passam a usar a paleta sem nenhuma alteração neles. Token novo só para o que o shadcn não
  tem (link).

  | Token shadcn | Uso | Claro | Escuro | Variável do protótipo |
  |--------------|-----|-------|--------|-----------------------|
  | `--background` | fundo da página | `#FFFFFF` | `#0E1626` | `--pg` |
  | `--foreground` | texto | `#131C2E` | `#E9EEF8` | `--ink` |
  | `--card`, `--popover` | superfícies | `#FFFFFF` | `#162036` | `--sf` |
  | `--card-foreground`, `--popover-foreground` | texto em superfícies | `#131C2E` | `#E9EEF8` | `--ink` |
  | `--primary` | botão principal | `#14284B` | `#3A6CCB` | `--br` |
  | `--primary-foreground` | texto do botão principal | `#FFFFFF` | `#FFFFFF` | — |
  | `--secondary`, `--muted` | fundos suaves | `#F2F5FA` | `#1E2A44` | `--tn` |
  | `--secondary-foreground` | texto em fundo suave | `#131C2E` | `#E9EEF8` | `--ink` |
  | `--muted-foreground` | texto secundário | `#4E5B71` | `#A6B3CB` | `--mu` |
  | `--accent` | hover de botões e itens | `#F6F8FB` | `#1B2640` | `--th` |
  | `--accent-foreground` | texto em hover | `#131C2E` | `#E9EEF8` | `--ink` |
  | `--destructive` | erros | `#96211A` | `#FFA99F` | `--ve` |
  | `--border` | bordas | `#DDE3EC` | `#2A3956` | `--l2` |
  | `--input` | borda de campos | `#8794AA` | `#53658A` | `--l7` (claro escurecido, ver Contraste) |
  | `--ring` | foco | `#2F62B5` | `#5B8DEB` | `--ch` |
  | `--sidebar` | fundo da navegação lateral | `#F2F5FA` | `#121B2E` | `--side` |
  | `--sidebar-primary`, `--sidebar-ring`, `--sidebar-border`, `--sidebar-accent` | navegação lateral | iguais a `primary`, `ring`, `border`, `accent` | iguais | — |
  | `--link` (novo) | botões de texto, como "Mostrar" | `#14284B` | `#A9C8FF` | `--lk` |

  O token novo entra no `@theme inline` como `--color-link`, gerando a classe `text-link`. Os tokens `--chart-*` ficam como estão até a feature do
  painel definir os gráficos. `--radius` continua `0.625rem` (10 px), igual aos campos do
  protótipo.
- **Contraste** (WCAG, calculado): texto `#131C2E`/`#FFFFFF` 17,0:1; texto secundário
  `#4E5B71`/`#FFFFFF` 6,9:1 e `#4E5B71`/`#F2F5FA` 6,3:1; botão `#FFFFFF`/`#14284B` 14,6:1; erro
  `#96211A`/`#FFFFFF` 8,3:1; foco `#2F62B5`/`#FFFFFF` 5,9:1. Escuro: texto `#E9EEF8`/`#0E1626`
  15,5:1; secundário `#A6B3CB`/`#0E1626` 8,6:1; botão `#FFFFFF`/`#3A6CCB` 5,0:1; erro
  `#FFA99F`/`#0E1626` 9,8:1; foco `#5B8DEB`/`#0E1626` 5,6:1; borda de campo `#53658A`/`#0E1626`
  3,1:1; link `#A9C8FF`/`#0E1626` 10,7:1. Painel: `#9CC3FF`/`#14284B` 8,1:1.
- **Única exceção ao protótipo**: a borda de campo do tema claro (`--l7`, `#B3BFD0`) tem só
  1,9:1 sobre branco, abaixo dos 3:1 do FR-024. Usa-se `#8794AA` (mesmo tom, 3,1:1). Desvio
  registrado em `docs/design-reference.md`.
- **Rationale**: clarificação de 2026-12-22 (cores do protótipo para toda a aplicação). Trocar
  só os valores mantém os componentes do shadcn intactos (Princípio VI).
- **Alternatives considered**: estilizar cada componente com as cores do protótipo direto nas
  classes (espalha cores pelo código e não vale para os componentes futuros).

## R11. Fonte

- **Decision**: trocar `@fontsource-variable/geist` por `@fontsource-variable/hanken-grotesk`
  (`yarn remove` + `yarn add`). No `styles.css`, trocar o `@import` e definir
  `--font-sans: 'Hanken Grotesk Variable', sans-serif` (`--font-heading` continua apontando para
  `--font-sans`).
- **Dependência**: troca de pacote confirmada pelo usuário em 2026-12-22 (clarificação da spec),
  como exige a constituição (Stack e Restrições).
- **Rationale**: clarificação de 2026-12-22. A versão variável cobre os pesos 400–700 usados no
  protótipo em um único arquivo, e o Fontsource empacota a fonte com a aplicação, mantendo a
  decisão da spec 001 de não depender de Google Fonts.
- **Alternatives considered**: `<link>` para o Google Fonts, como no protótipo (requisição
  externa e dependência de serviço de terceiros); pacote estático `@fontsource/hanken-grotesk`
  (um arquivo por peso).
