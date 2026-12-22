# Referência visual das telas

Protótipo usado como referência de layout e estilo:
<https://claude.ai/artifact/7Xx7XwKrEbv5kFYoCVTRtG>

O protótipo é guia, não especificação (Princípio VI da constituição). Em conflito, vale nesta
ordem: constituição, pedido do usuário e spec da feature, protótipo.

Componentes: o protótipo é HTML próprio. Na implementação, cada elemento MUST usar o componente
equivalente do shadcn/ui (botão, campo, rótulo, alerta etc.); componente próprio só quando o
shadcn/ui não oferecer um equivalente (Princípio VI).

Cores: a paleta do protótipo (temas claro e escuro) vale para toda a aplicação, aplicada nos
tokens do shadcn/ui em `src/app/styles.css`. O mapeamento está em
`specs/002-login/research.md` (R10).

Fonte: Hanken Grotesk, como no protótipo, empacotada com a aplicação via Fontsource (sem Google
Fonts). Ver `specs/002-login/research.md` (R11).

Observações:

- O link é privado: só o dono do artefato consegue abri-lo.
- O protótipo usa o nome "Lastro"; o produto se chama Gestio.

## Desvios aprovados

Registre aqui tudo o que deve ser diferente do protótipo, com a data e a tela afetada.

| Data | Tela/área | O protótipo faz | O Gestio faz |
| ---- | --------- | --------------- | ------------ |
| 2026-12-22 | Todas | Usa o nome e o logotipo "Lastro" | Usa o nome "Gestio", em texto, até existir marca própria |
| 2026-12-22 | Login | Checkbox "Manter conectado" | Não exibe: a duração da sessão é definida pelo backend |
| 2026-12-22 | Todas | Borda de campo no tema claro `#B3BFD0` (contraste 1,9:1) | `#8794AA` (3,1:1), para atender ao contraste mínimo de 3:1 |
| 2026-12-22 | Login | Duas colunas em tela larga: painel azul com nome, texto de apresentação e gráfico, e formulário ao lado | Só o formulário, centralizado, sobre o fundo do tema (branco no claro, azul-escuro no escuro) |
| 2026-12-22 | Login | Link "Esqueci a senha" e fluxo de recuperação por e-mail | Não exibe: o backend não tem recuperação de senha |
