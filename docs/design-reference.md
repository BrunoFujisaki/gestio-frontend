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
| 2026-12-22 | Navegação | Troca de forma em 760 px e 1080 px | Troca em 768 px (Tab Bar → barra recolhida) e 1024 px (recolhida → cheia) |
| 2026-12-22 | Barra lateral | Bloco do usuário com nome da empresa e nome da pessoa | Nome e e-mail do usuário; o backend não informa empresa |
| 2026-12-22 | Barra lateral | Selo com a quantidade de atrasos em "A receber" | Não exibe; fica para a feature de A receber |
| 2026-12-22 | Barra lateral recolhida | Símbolo do logotipo | Letra "G" em um quadrado da cor primária |
| 2026-12-22 | Barra lateral | Hover sutil, diferente do fundo do item ativo | Hover e item ativo com o mesmo fundo; o ativo se distingue pelo negrito |
| 2026-12-23 | Registrar (celular) | Entrada, Saída, Receber e Cliente abrem janelas sobre a tela | Abrem telas próprias: Cliente abre o cadastro em `/clientes/novo`; as demais são provisórias até a feature de cada ação |
| 2026-12-22 | Nova venda (celular) | Ocupa a tela inteira, sem Tab Bar | Tela provisória com a Tab Bar; a feature de vendas decide |
| 2026-12-22 | Área interna | Conteúdo com largura máxima de 1320 px, centralizado | Conteúdo ocupa toda a largura ao lado da barra lateral, só com o espaçamento interno |
| 2026-12-23 | Clientes | Botão "Novo cliente" no cabeçalho abre o modal de cadastro em qualquer tela | No desktop (768 px ou mais) abre o modal; no celular abre a tela `/clientes/novo`. Ao cadastrar, vai para a ficha do cliente |
| 2026-12-22 | Clientes | Busca por nome ou cidade e abas "Todos", "Com saldo devedor" e "Em atraso" | Busca por nome (mínimo de 3 letras), campo de CPF com máscara, situação (Ativos, Inativos, Todos), período das compras (De e Até) e ordenação (Nome ou Quem mais deve), todos na URL. Sem as abas de saldo e atraso: o backend não filtra por elas |
| 2026-12-22 | Clientes | Quadrado com as iniciais do nome ao lado de cada cliente | Não exibe |
| 2026-12-22 | Clientes | Colunas Cliente (com contato e cidade), Telefone, Última compra, Comprado, Pago e Saldo devedor | Só o que `GET /customers` devolve: nome com CPF mascarado abaixo, data de cadastro, comprado no período, pago no período e em aberto no período (`pendingInPeriod`; zero aparece como "Em dia"), sem o saldo devedor atual (`currentBalance`). Saem contato, cidade, telefone e última compra, e o saldo não traz a nota de atraso |
| 2026-12-22 | Clientes | Subtítulo com o total devido e o total vencido | Subtítulo com a quantidade de clientes |
| 2026-12-22 | Clientes | Lista todos os clientes de uma vez | 20 por página, com "Anterior" e "Próxima" (`?pagina=N`) |
| 2026-12-22 | Clientes (e futuras listagens) | Filtros soltos entre o cabeçalho e a lista | Filtros dentro de um card sem título, com "Limpar filtros" no fim da última linha, montado com os componentes reutilizáveis de `src/shared/components/filters/` |
| 2026-12-22 | Clientes | Linha abre a ficha do cliente | Abre a ficha pelo nome (tabela) ou pelo card inteiro (celular); "← Clientes" volta com os filtros da listagem |
| 2026-12-22 | Ficha do cliente | Subtítulo com contato, telefone e cidade | CPF completo formatado e "Cliente desde"; o backend não tem contato, telefone nem cidade |
| 2026-12-22 | Ficha do cliente | Resumo com saldo devedor, uso do limite de crédito, Comprado, Pago e Vencido | Só o saldo devedor atual (`/balance`) e as observações; não há limite nem vencimento, e os totais por cliente ficam para depois |
| 2026-12-23 | Ficha do cliente | Botões "Inativar"/"Reativar", "Editar", "Nova venda" e "Registrar pagamento"; inativar acontece direto, sem confirmação | Só "Inativar" e "Editar" (cliente inativo mostra só "Reativar"); "Inativar" pede confirmação. "Nova venda" e "Registrar pagamento" ficam para as features próprias |
| 2026-12-23 | Editar cliente | Modal de edição em qualquer tela | No desktop abre o modal; no celular abre a tela `/clientes/:id/editar`. Cliente inativo não é editado: a tela pede para reativar antes |
| 2026-12-23 | Cliente (cadastro, edição e situação) | Aviso flutuante "Cliente cadastrado", "Cliente atualizado", "Cliente inativado" ou "Cliente reativado" | Sem aviso flutuante: o cadastro abre a ficha, a edição fecha o modal com a ficha já atualizada e a situação aparece no selo "Inativo" e no botão da ficha |
| 2026-12-22 | Ficha do cliente | Compras com itens por nome, situação "Vencida" e prazo | "N itens", situação Paga, Parcial, Pendente ou Cancelada e "Falta R$ X"; sem prazo, porque a venda não tem vencimento |
| 2026-12-22 | Ficha do cliente | Extrato com coluna de saldo devedor após cada lançamento | Sem saldo acumulado: a API não informa e o frontend não calcula dinheiro (Princípio I) |
| 2026-12-22 | Ficha do cliente | Sem filtro de período | Filtro De/Até (`?de=`/`?ate=`) para Compras e Extrato; o saldo não muda com ele |
| 2026-12-22 | Ficha do cliente (celular) | Faixa azul de ponta a ponta com "Voltar", nome e saldo | Mesmo cabeçalho do desktop e o resumo em card arredondado |
| 2026-12-23 | Produtos | Quadrado colorido com ícone ao lado do nome | Não exibe |
| 2026-12-23 | Produtos | Coluna "Atualizado" com data relativa ("há 3 dias") | Coluna "Atualizado em" com a data (dd/mm/aaaa) |
| 2026-12-23 | Produtos | Subtítulo "Mudar o preço não altera vendas já registradas" | Mesmo subtítulo, precedido da quantidade de produtos |
| 2026-12-23 | Produtos | Lista todos os produtos de uma vez | 20 por página, com "Anterior" e "Próxima" (`?pagina=N`); busca (`?nome=`) e situação (`?situacao=`) na URL |
| 2026-12-23 | Produtos | "Novo produto" e "Editar" abrem modal em qualquer tela; inativar acontece direto, sem confirmação | No desktop abrem o modal; no celular abrem as telas `/produtos/novo` e `/produtos/:id/editar`. "Inativar" pede confirmação |
| 2026-12-23 | Produtos (celular) | Tocar no card abre o modal de edição, com "Inativar produto"/"Reativar produto" | Abre a tela de edição, com o botão de situação depois do formulário |
| 2026-12-23 | Produtos | Campo de preço livre, com "0,00" de exemplo | Máscara de dinheiro: os números entram pela direita (1990 vira 19,90) |
| 2026-12-23 | Produtos | Aviso flutuante "Produto cadastrado", "Produto atualizado", "Produto inativado" ou "Produto reativado" | Sem aviso flutuante: o modal fecha e a lista se atualiza |
| 2026-12-23 | Cadastros (celular) | Alternância Clientes/Produtos no topo da área | Aparece só nas listas (`/clientes` e `/produtos`), não na ficha nem nos formulários. O agrupamento fica em `src/app/navigation.ts` (`sections` da aba) |
| 2026-12-23 | Vendas | Filtro por cliente com busca em todos os clientes | Busca a partir de 3 letras, inclui clientes inativos e mostra o CPF mascarado; o cliente escolhido fica na URL (`?cliente=`) |
| 2026-12-23 | Vendas | Período com atalhos Tudo, Hoje, 7 dias e mês atual | De e Até (`?de=`/`?ate=`), como em Clientes |
| 2026-12-23 | Vendas | Coluna "Pago" com barra e percentual | Valor pago em reais (`netPaid`): o frontend não calcula percentual de dinheiro (Princípio I) |
| 2026-12-23 | Vendas | Data relativa ("Hoje", "Ontem") | Data e hora (dd/mm/aaaa e hh:mm) |
| 2026-12-23 | Vendas | Botão "Nova venda" no cabeçalho | Não exibe; "Nova venda" continua na barra lateral e no Registrar |
| 2026-12-23 | Vendas | Linha e card abrem o detalhe da venda | Não abrem; o detalhe fica para a feature própria |
| 2026-12-23 | Vendas | Lista todas as vendas de uma vez | 20 por página, com "Anterior" e "Próxima" (`?pagina=N`); situação (`?situacao=`) e "Só com valor pendente" (`?pendente=sim`) na URL |
