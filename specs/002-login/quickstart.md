# Quickstart: validar login e sessão

Reações esperadas a cada resposta da API em
[contracts/api-consumption.md](contracts/api-consumption.md); rotas e interface em
[contracts/ui-routes.md](contracts/ui-routes.md).

## Pré-requisitos

- Backend da spec 002 (`gestio-backend`) rodando em `http://localhost:5000`, com o usuário
  inicial criado (quickstart do backend, passos 1 e 2). Os exemplos abaixo usam
  `dono@gestio.local` / `Senha123`.
- Navegador Chrome, Edge ou Firefox (o Safari recusa cookie `Secure` em `http://localhost`;
  research R1).

## 1. Subir o frontend

```powershell
yarn install
yarn dev
```

Esperado: aplicação em `http://localhost:5173`. Para backend em outra porta, defina
`VITE_API_PROXY_TARGET` antes do `yarn dev`.

```powershell
yarn build
```

Esperado: build sem erros de tipo.

## 2. Entrar (US1)

1. Abrir `http://localhost:5173/`. Esperado: carregamento rápido e redirecionamento para
   `/login`.
2. Clicar "Entrar" com os campos vazios. Esperado: "Digite um e-mail válido, como
   nome@empresa.com.br." no e-mail; nenhuma requisição na aba Network.
3. Preencher só o e-mail. Esperado: "Digite sua senha." na senha.
4. E-mail correto e senha errada. Esperado: `Alert` com a mensagem do servidor, e-mail mantido,
   senha vazia e com foco.
5. E-mail inexistente. Esperado: a mesma mensagem do passo 4.
6. "Mostrar" na senha. Esperado: texto visível e botão vira "Ocultar".
7. Credenciais corretas, clicando "Entrar" duas vezes rápido. Esperado: uma única requisição de
   login, botão com "Entrando…", e a página inicial com o nome do usuário.
8. DevTools > Application > Cookies: `gestio_session` existe e está marcado como `HttpOnly`;
   `localStorage` e `sessionStorage` não têm nada da sessão (só `gestio-theme`, se escolhido).

## 3. Sessão e rotas (US2)

1. Logado, recarregar a página. Esperado: continua na página inicial, sem passar pelo login.
2. Logado, abrir `/login`. Esperado: volta para `/`.
3. Em janela anônima, abrir `http://localhost:5173/qualquer-coisa?x=1`. Esperado: vai para
   `/login`; depois de entrar, vai para `/` (rota desconhecida redireciona para `/`).
4. Expiração: com `Jwt:ExpirationMinutes=1` no backend, entrar, esperar 1 minuto e recarregar
   ou acionar algo que chame a API. Esperado: `/login` com "Sua sessão expirou. Entre
   novamente."
5. Parar o backend e recarregar o frontend. Esperado: `/login` com o aviso de falha de conexão,
   sem carregamento infinito. Tentar entrar: mesma mensagem de conexão.

## 4. Sair (US3)

1. Logado, clicar "Sair". Esperado: `/login`; cookie `gestio_session` removido.
2. Usar o botão voltar do navegador. Esperado: continua em `/login`.
3. Logado, parar o backend e clicar "Sair". Esperado: vai para `/login` mesmo assim.

## 5. Tema (US4)

1. Com o aparelho no tema claro e sem `gestio-theme` no `localStorage`, abrir o login. Esperado:
   tema claro; botão com rótulo "Usar tema escuro".
2. Clicar no botão. Esperado: tema escuro imediato; `gestio-theme = dark`.
3. Recarregar com cache desativado e throttling "Slow 4G". Esperado: a página já abre escura,
   sem piscar o claro.
4. Entrar e conferir o botão de tema na área interna; sair e conferir que o tema continua.
5. Remover `gestio-theme` e trocar o tema do sistema operacional. Esperado: a aplicação
   acompanha.

## 6. Celular e acessibilidade

1. DevTools em 320 px de largura. Esperado: formulário inteiro sem rolagem horizontal.
2. Em 1280 px. Esperado: formulário centralizado, fundo branco (claro) ou azul-escuro (escuro),
   sem painel lateral; nenhuma ocorrência de "Lastro".
3. Comparar a tela de login com o protótipo nos dois temas. Esperado: mesmas cores de fundo,
   texto, botão "Entrar", bordas dos campos, foco e erro. DevTools >
   Computed > `font-family` do `body`: "Hanken Grotesk Variable"; aba Network sem requisição a
   `fonts.googleapis.com`.
4. Só com teclado (Tab, Shift+Tab, Enter, Espaço): preencher, mostrar senha, trocar tema e
   entrar. Esperado: foco sempre visível, com contraste de pelo menos 3:1 contra o fundo nos
   dois temas, e todos os controles alcançáveis.
5. Celular real ou DevTools em modo dispositivo (ex.: iPhone SE, 375 × 667) com o teclado
   virtual aberto no campo Senha. Esperado: é possível rolar até o botão "Entrar" e tocá-lo sem
   fechar o teclado.
