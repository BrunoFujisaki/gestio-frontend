# Gestio Frontend

Interface web do Gestio, que consome a API do repositório `gestio-backend`.

## Pré-requisitos

- **Node.js 24 ou superior** (`node --version`).
- **Corepack habilitado**, uma vez por máquina:

  ```sh
  corepack enable
  ```

  No Windows, se o Node estiver instalado em uma pasta protegida, rode o comando em um terminal
  aberto como administrador. Versões do Node que não trazem o Corepack precisam dele instalado
  globalmente antes.

O Corepack usa automaticamente a versão do Yarn fixada no campo `packageManager` do
`package.json`; não é preciso instalar o Yarn à parte.

- **`gestio-backend` rodando em `http://localhost:5000`** para entrar no sistema (veja o
  quickstart de autenticação daquele repositório).
- **Chrome, Edge ou Firefox** para testar o login localmente. O cookie de sessão é `Secure`, e
  o Safari não o aceita em `http://localhost`; em produção, com HTTPS, todos os navegadores
  funcionam.

## Comandos

| Comando | O que faz |
|---------|-----------|
| `yarn install` | Instala as dependências |
| `yarn dev` | Sobe a aplicação em `http://localhost:5173` |
| `yarn build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `yarn preview` | Serve o conteúdo de `dist/` em `http://localhost:4173` |

A porta 5173 é fixa porque é a origem que o `gestio-backend` reconhece. Se ela estiver em uso, o
`yarn dev` falha em vez de subir em outra porta.

## API em desenvolvimento

O `yarn dev` encaminha tudo que começa com `/api` para o backend, então o navegador vê a API na
mesma origem do frontend e o cookie de sessão funciona sem CORS. O destino padrão é
`http://localhost:5000`; para usar outro, defina `VITE_API_PROXY_TARGET` em um arquivo
`.env.local` (ignorado pelo Git):

```dotenv
VITE_API_PROXY_TARGET=http://localhost:5001
```

## Regras

- Use apenas `yarn`. Não use `npm`, `npx` nem `pnpm` para gerenciar dependências.
- O `yarn.lock` é versionado; não versione `package-lock.json` nem `pnpm-lock.yaml`.
- Os princípios do projeto estão em `.specify/memory/constitution.md`.
