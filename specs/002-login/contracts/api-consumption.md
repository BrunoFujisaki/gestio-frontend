# Contrato: Consumo da API de Autenticação

Fonte da verdade: `gestio-backend/specs/002-users-authentication/contracts/http-api.md`. Este
documento lista só o que o frontend usa e como reage a cada resposta.

Todas as chamadas passam pelo client de `src/shared/api`, com `credentials: 'include'`, URL
relativa `/api/v1/...` e corpo JSON.

## POST /api/v1/auth/login

Requisição: `{ "email": string, "password": string }` (e-mail já sem espaços nas pontas).

| Resposta | Reação do frontend |
|----------|--------------------|
| 200 `{ id, name, email, expiresAt }` | grava `{ id, name, email }` na query `['session']`, limpa o aviso e navega para o destino de retorno |
| 401 `invalid_credentials` | mostra a `message` recebida no `Alert` do formulário, limpa a senha e foca nela; não altera a sessão |
| 400 `validation_error` | mostra todas as `message` recebidas no `Alert`, limpa a senha e foca nela |
| 403, 415, 5xx | mostra todas as `message` recebidas ou, sem nenhuma, "Algo deu errado. Tente de novo em instantes."; limpa a senha e foca nela |
| falha de rede | "Não foi possível conectar. Verifique sua internet e tente de novo."; limpa a senha e foca nela |

## GET /api/v1/auth/me

Chamado uma vez ao abrir a aplicação (query `['session']`).

| Resposta | Reação do frontend |
|----------|--------------------|
| 200 `{ id, name, email, isActive, createdAt }` | `authenticated` com `{ id, name, email }` |
| 401 `unauthorized` | `unauthenticated`, sem aviso |
| 404 `not_found` (caso defensivo) | `unauthenticated`, sem aviso |
| 5xx ou falha de rede | `unauthenticated` com aviso `connection` |

## POST /api/v1/auth/logout

Sem corpo.

| Resposta | Reação do frontend |
|----------|--------------------|
| 204 | `endSession(null)`: sessão `null`, cache limpo, navegação para `/login` |
| qualquer erro ou falha de rede | igual ao 204; a saída local acontece mesmo assim |

## Qualquer outra chamada protegida (features futuras)

| Resposta | Reação do frontend |
|----------|--------------------|
| 401 `unauthorized` | `endSession('expired')` via `onError` do `QueryCache`/`MutationCache`; a rota protegida redireciona para `/login` guardando o endereço atual |

## Desenvolvimento local

O servidor do Vite encaminha `/api` para `VITE_API_PROXY_TARGET` (padrão
`http://localhost:5000`) sem reescrever o `Host`. Ver research R1.
