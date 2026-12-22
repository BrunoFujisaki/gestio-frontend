# Contrato: Rotas e Interface

## Rotas

| Rota | Guarda | Conteúdo |
|------|--------|----------|
| `/login` | `GuestOnly` | tela de login |
| `/` | `RequireAuth` | página inicial da área interna (nome do usuário, "Sair", botão de tema) |
| `*` | — | redireciona para `/` (e daí para `/login` se não houver sessão) |

Comportamento das guardas:

| Guarda | `checking` | `authenticated` | `unauthenticated` |
|--------|------------|-----------------|-------------------|
| `RequireAuth` | carregamento em tela cheia | renderiza a rota | `Navigate` para `/login` com `state.from` = endereço atual, `replace` |
| `GuestOnly` | carregamento em tela cheia | `Navigate` para o destino de retorno válido ou `/`, `replace` | renderiza a tela de login |

## Tela de login

Layout:

- **Todas as larguras**: só o formulário, centralizado na tela, com largura máxima de leitura;
  marca "Gestio" no canto superior esquerdo e botão de tema no canto superior direito, alinhados
  na mesma linha. O fundo é a cor de fundo do
  tema (`bg-background`): branco no claro, azul-escuro no escuro. Sem painel lateral nem gráfico.
- Cores: só pelos tokens do tema (research R10); nenhuma cor fixa nas classes dos componentes.

Conteúdo, de cima para baixo:

1. Título "Entrar" e texto "Use o e-mail cadastrado da sua empresa.".
2. `Alert` de aviso da sessão (`expired` ou `connection`), quando houver.
3. Campo "E-mail": `type="email"`, `autocomplete="username"`, placeholder
   "nome@empresa.com.br", `inputMode="email"`.
4. Campo "Senha": `autocomplete="current-password"`, com botão "Mostrar"/"Ocultar" que tem
   `aria-controls` apontando para o campo.
5. `Alert` com os erros do servidor, quando houver, com `role="alert"`.
6. Botão "Entrar" (`type="submit"`, largura total). Durante o envio: desabilitado, com `Spinner`
   e texto "Entrando…".

Foco: ao abrir a tela, nenhum foco automático (evita abrir o teclado do celular). Após erro de
validação, foco no primeiro campo inválido (padrão do React Hook Form). Após qualquer falha do login, senha limpa e foco nela.

## Botão de tema

- Presente na tela de login e na área interna, no canto superior direito.
- `Button` `variant="outline"` `size="icon"`; ícone `Moon` quando o tema atual é claro e `Sun`
  quando é escuro.
- `aria-label` e `title`: "Usar tema escuro" ou "Usar tema claro".

## Área interna (página inicial)

- Cabeçalho com "Gestio", o nome do usuário, o botão de tema e o botão "Sair"
  (`variant="outline"`).
- Durante o "Sair", o botão fica desabilitado.
- Conteúdo da página continua vazio; o painel é outra feature.

## Textos

Todos os textos citados acima ficam em `src/features/auth/messages.ts` ou
`src/shared/lib/messages.ts` (research R9).
