# Data Model: Tela de Login e Sessão

Modelos do lado do frontend. Nenhum dado é persistido pelo frontend, exceto a preferência de tema.

## SessionUser

Usuário autenticado exposto pelo `AuthContext`.

| Campo | Tipo | Origem |
|-------|------|--------|
| `id` | `string` (guid) | login e `GET /auth/me` |
| `name` | `string` | login e `GET /auth/me` |
| `email` | `string` | login e `GET /auth/me` |

- Vive só no cache do TanStack Query, na query `['session']`, com valor `SessionUser | null`.
- `null` significa "sem sessão". `undefined` (query ainda sem dado) significa "verificando".
- Campos extras das respostas (`expiresAt`, `isActive`, `createdAt`) não são usados nesta feature
  e são descartados no mapeamento.

## SessionStatus

Derivado da query `['session']`, nunca armazenado.

| Estado | Condição |
|--------|----------|
| `checking` | query carregando pela primeira vez |
| `authenticated` | dado é um `SessionUser` |
| `unauthenticated` | dado é `null` ou a query falhou |

Transições:

```text
checking ──(GET /me 200)──────────────► authenticated
checking ──(GET /me 401)──────────────► unauthenticated
checking ──(falha de rede ou 5xx)─────► unauthenticated + notice "connection"
unauthenticated ──(login 200)─────────► authenticated
authenticated ──(qualquer 401 unauthorized)──► unauthenticated + notice "expired"
authenticated ──(Sair, com ou sem sucesso)───► unauthenticated
```

## SessionNotice

Aviso exibido na tela de login, guardado no `AuthContext` (estado de aplicação).

| Valor | Mensagem |
|-------|----------|
| `expired` | "Sua sessão expirou. Entre novamente." |
| `connection` | "Não foi possível conectar. Verifique sua internet e tente de novo." |
| `null` | nenhum aviso |

O aviso é limpo no login bem-sucedido e em uma nova tentativa de envio do formulário.

## LoginInput

Valores do formulário de login, validados por `loginSchema` (Zod).

| Campo | Regra | Mensagem |
|-------|-------|----------|
| `email` | `trim`; obrigatório; formato de e-mail | "Digite um e-mail válido, como nome@empresa.com.br." |
| `password` | obrigatório (sem `trim`) | "Digite sua senha." |

## ApiError / NetworkError

Erros produzidos pelo client em `shared/api`.

| Tipo | Campos | Quando |
|------|--------|--------|
| `ApiError` | `status: number`, `errors: { code: string; message: string }[]` | resposta fora de 2xx |
| `NetworkError` | — | `fetch` rejeitou (sem conexão, servidor fora do ar) |

## ThemePreference

| Valor | Efeito |
|-------|--------|
| `light` | classe `dark` removida do `<html>` |
| `dark` | classe `dark` aplicada ao `<html>` |
| ausente | segue `prefers-color-scheme` do aparelho e acompanha mudanças |

Persistida em `localStorage`, chave `gestio-theme`. Valor desconhecido é tratado como ausente.

## ReturnTo

Endereço interno guardado em `location.state.from` ao redirecionar para `/login`.

- Aceito só se começar com `/`, não começar com `//` ou `/\` e não for `/login` (com ou sem query
  ou hash).
- Caso contrário, o destino é `/`.
