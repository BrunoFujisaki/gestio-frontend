# Contrato: Interface do projeto para quem desenvolve

O que esta entrega expõe e que as próximas specs e o time podem considerar estável.

## Pré-requisitos da máquina

| Item | Valor |
|------|-------|
| Node.js | `>=24` (campo `engines.node`) |
| Yarn | versão fixada em `packageManager`, fornecida pelo Corepack |
| Preparação única | `corepack enable` |

## Scripts

| Comando | Efeito | Resultado esperado |
|---------|--------|--------------------|
| `yarn install` | Instala dependências em `node_modules` | Sucesso sem alterar `yarn.lock` em clone novo |
| `yarn dev` | Servidor de desenvolvimento | `http://localhost:5173`; falha se a porta estiver ocupada |
| `yarn build` | Checagem de tipos estrita + build de produção | Saída em `dist/`; falha com qualquer erro de tipo |
| `yarn preview` | Serve `dist/` localmente | Padrão do Vite: `http://localhost:4173` |

## Rotas

| Caminho | Exibe |
|---------|-------|
| `/` | Página inicial vazia |
| qualquer outro | Mesma página inicial vazia, sem tela de erro |

## Documento HTML

| Atributo | Valor |
|----------|-------|
| `lang` | `pt-BR` |
| `<title>` | `Gestio` |
| `viewport` | `width=device-width, initial-scale=1.0` |
| Tema | Claro ou escuro conforme `prefers-color-scheme` do aparelho, com troca ao vivo |

## Pontos de extensão

| Para | Onde |
|------|------|
| Adicionar rota | `src/app/router.tsx` |
| Adicionar componente shadcn/ui | `yarn dlx shadcn@latest add <componente>` → `src/shared/ui/` |
| Função `cn` | `@/shared/lib/utils` |
| Variáveis de cor do tema | `src/app/styles.css` |
| Imports absolutos | alias `@/` → `src/` |
