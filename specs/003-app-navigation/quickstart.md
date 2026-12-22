# Quickstart: validar a navegação principal

Roteiro manual que prova a feature de ponta a ponta. Comportamento esperado em
[contracts/ui-navigation.md](contracts/ui-navigation.md).

## Pré-requisitos

- `gestio-backend` rodando, com um usuário ativo, e o frontend configurado como na spec 002
  (`specs/002-login/quickstart.md`, seções Pré-requisitos e 1).
- Navegador com DevTools (modo de dispositivo para testar larguras).

## 1. Build e execução

```bash
yarn install
yarn build
yarn dev
```

**Esperado**: `yarn build` termina sem erro de tipos; nenhum `package-lock.json` ou
`pnpm-lock.yaml` criado; `package.json` sem dependência nova.

## 2. Barra lateral cheia (US1), janela ≥ 1024 px

1. Entrar com o usuário de teste. **Esperado**: abre `/` com o título "Painel" e "Em construção";
   a barra lateral mostra "Gestio", "Nova venda", Painel, Vendas, Clientes, Financeiro,
   A receber, o controle de tema e o bloco com iniciais, nome, e-mail e botão "Sair".
2. Acionar cada área. **Esperado**: o endereço muda (`/vendas`, `/clientes`, `/financeiro`,
   `/a-receber`), o título muda e só o item acionado fica destacado.
3. Em `/clientes`, recarregar (F5). **Esperado**: continua em Clientes, com o item destacado.
4. Abrir `/vendas/nova` direto na barra de endereço. **Esperado**: tela "Nova venda" com o item
   Vendas destacado. Acionar "Nova venda" na barra leva ao mesmo lugar.
5. Reduzir a altura da janela até o conteúdo rolar. **Esperado**: só o conteúdo rola; a barra
   continua inteira na tela.
6. Acionar o controle de tema. **Esperado**: o tema troca e o rótulo passa a indicar o outro tema.
7. Acionar "Sair". **Esperado**: volta ao login, como na spec 002.

## 3. Barra recolhida (US3), janela entre 768 e 1023 px

1. Redimensionar a janela de larga para média, com uma área aberta. **Esperado**: a barra passa a
   mostrar só ícones (letra "G", "Nova venda", áreas, tema, iniciais e sair), sem recarregar e
   sem mudar a área.
2. Passar o mouse e depois navegar com Tab pelos ícones. **Esperado**: cada ícone mostra a dica
   com o rótulo; o leitor de tela anuncia o rótulo.
3. Acionar o ícone de sair. **Esperado**: volta ao login.

## 4. Tab Bar (US2), largura de celular (ex.: 390 × 844)

1. Entrar. **Esperado**: a barra lateral não aparece; a Tab Bar fixa embaixo mostra Início,
   Vendas, botão central "+", Caixa e Clientes; o cabeçalho em `/` mostra "Gestio", tema e sair.
2. Acionar Vendas e Clientes. **Esperado**: área correspondente, aba destacada, sem cabeçalho.
3. Acionar Caixa. **Esperado**: abre "Financeiro" com Caixa destacada. Abrir `/a-receber` direto.
   **Esperado**: Caixa continua destacada.
4. Acionar o botão central. **Esperado**: abre o painel "Registrar" com Nova venda, Entrada,
   Saída, Receber e Cliente; o foco fica dentro do painel.
5. Pressionar Esc. **Esperado**: o painel fecha, a área não muda e o foco volta ao botão central.
   Repetir fechando com toque fora e com o botão de fechar.
6. Abrir o painel e escolher "Receber". **Esperado**: o painel fecha e abre "Registrar
   recebimento" com Caixa destacada. Conferir as outras ações pela tabela do contrato.
7. Abrir o painel e usar o Voltar do navegador. **Esperado**: o painel fecha.
8. Abrir o painel e alargar a janela para ≥ 768 px. **Esperado**: o painel fecha e a barra
   lateral aparece, na mesma área.
9. Em uma tela com conteúdo maior que a altura (reduzir a altura do dispositivo), rolar até o
   fim. **Esperado**: o fim do conteúdo fica visível acima da Tab Bar.
10. Em `/`, acionar o tema e depois "Sair" no cabeçalho. **Esperado**: mesmo efeito da barra
    lateral.

## 5. Acessibilidade e casos de borda

1. Navegar só com o teclado em cada faixa. **Esperado**: todos os itens alcançáveis, foco
   visível, item atual anunciado como "página atual".
2. Larguras de 320 px a 1920 px. **Esperado**: sem rolagem horizontal.
3. Zoom de 200 % em janela de 1280 px. **Esperado**: a navegação passa à forma de tela menor e
   continua utilizável.
4. Usuário com nome longo. **Esperado**: nome cortado com reticências; o botão "Sair" continua
   visível na barra.
5. Abrir `/qualquer-coisa`. **Esperado**: redireciona para `/` (Painel).
6. Em `/login`, conferir que nem barra lateral nem Tab Bar aparecem.
7. Temas claro e escuro em cada faixa. **Esperado**: cores do protótipo, item ativo legível.

## 6. Documentação

Conferir em `docs/design-reference.md` os desvios de [research.md](research.md#r12-desvios-do-protótipo-a-registrar).
