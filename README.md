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

## Comandos

| Comando | O que faz |
|---------|-----------|
| `yarn install` | Instala as dependências |
| `yarn dev` | Sobe a aplicação em `http://localhost:5173` |
| `yarn build` | Verifica os tipos e gera a versão de produção em `dist/` |
| `yarn preview` | Serve o conteúdo de `dist/` em `http://localhost:4173` |

A porta 5173 é fixa porque é a origem liberada no CORS do `gestio-backend`. Se ela estiver em uso,
o `yarn dev` falha em vez de subir em outra porta.

## Regras

- Use apenas `yarn`. Não use `npm`, `npx` nem `pnpm` para gerenciar dependências.
- O `yarn.lock` é versionado; não versione `package-lock.json` nem `pnpm-lock.yaml`.
- Os princípios do projeto estão em `.specify/memory/constitution.md`.
