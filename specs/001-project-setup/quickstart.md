# Quickstart: validar o setup do Gestio Frontend

Roteiro para provar que a spec 001 está entregue. Comandos e valores esperados estão em
[contracts/developer-interface.md](contracts/developer-interface.md).

## 0. Preparação única da máquina

```powershell
node --version        # v24 ou superior
corepack enable       # no Windows, pode exigir terminal como administrador
```

## 1. Instalar e subir (US1, SC-001)

```powershell
yarn install
yarn dev
```

Esperado:
- a instalação termina sem erros e `yarn --version` mostra a versão do campo `packageManager`;
- o terminal informa `http://localhost:5173`;
- a página abre vazia, com título "Gestio" na aba e 0 erros no console (SC-004);
- ao editar `src/app/HomePage.tsx`, a mudança aparece sem reiniciar o `yarn dev`.

## 2. Porta ocupada (FR-005)

Com o `yarn dev` do passo 1 ainda rodando, executar `yarn dev` em outro terminal.

Esperado: o segundo comando falha informando que a porta 5173 está em uso, e não sobe em outra
porta.

## 3. Endereço inexistente

Abrir `http://localhost:5173/qualquer-coisa`.

Esperado: a mesma página vazia, sem tela de erro e sem erro no console.

## 4. Tema (FR-008)

Alternar o modo claro/escuro do sistema operacional com a página aberta.

Esperado: o fundo da página acompanha a mudança na hora, sem recarregar.

## 5. Build e pré-visualização (US2, SC-002)

```powershell
yarn build
yarn preview
```

Esperado: o build termina sem erros e gera `dist/`; a pré-visualização abre a mesma página vazia
sem erros no console.

## 6. Build falha com erro de tipo (FR-006)

Adicionar temporariamente em `src/app/HomePage.tsx` uma linha como
`const value: number = 'text'` e executar `yarn build`.

Esperado: o build falha apontando o erro. Desfazer a alteração.

## 7. Instalação reproduzível (US3, SC-003)

Em um clone novo (ou após apagar `node_modules`), executar `yarn install`.

Esperado:
- `yarn.lock` sem alterações;
- não existem `package-lock.json` nem `pnpm-lock.yaml` no repositório;
- `.yarnrc.yml` contém `nodeLinker: node-modules`.

## 8. Stack pronta (US4)

- `package.json` lista apenas as dependências do plano ([plan.md](plan.md), Constitution Check);
- `yarn dlx shadcn@latest add button` cria `src/shared/ui/button.tsx` sem ajuste manual.
  Depois, desfazer o teste: apagar o arquivo e reverter `package.json` e `yarn.lock`, porque o
  comando também adiciona as dependências do componente. Nenhum componente faz parte desta
  entrega.
