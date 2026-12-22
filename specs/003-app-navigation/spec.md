# Feature Specification: Navegação principal (sidebar e Tab Bar)

**Feature Branch**: `003-app-navigation`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "foi implementado a tela de login da aplicacao agora gostaria que fosse implementado a sidebar e esse Tab Bar nos prototipos"

## Clarifications

### Session 2026-12-22

- Q: O botão central "Registrar" da Tab Bar e o botão "Nova venda" da barra lateral entram nesta
  entrega, se nenhuma das ações deles existe ainda? → A: Entram agora, como no protótipo, levando
  a telas provisórias "em construção"; cada ação passa a abrir a tela real quando a feature dela
  for construída.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Navegar pelas áreas no computador pela barra lateral (Priority: P1)

Como usuário autenticado usando o Gestio em tela larga, quero uma barra lateral fixa com as áreas
do sistema (Painel, Vendas, Clientes, Financeiro e A receber), para ir de uma área a outra com um
clique e saber sempre em qual área estou.

**Why this priority**: Depois do login, a navegação é a estrutura que todas as telas seguintes
usam. Sem ela, cada nova feature não tem onde ser acessada.

**Independent Test**: Entrar no sistema em uma tela larga, acionar cada item da barra lateral e
verificar que a área correspondente abre, que o item fica marcado como atual e que o endereço da
página muda; recarregar a página e verificar que a mesma área continua aberta e marcada.

**Acceptance Scenarios**:

1. **Given** um usuário autenticado em tela larga, **When** a área interna abre, **Then** a barra
   lateral mostra, de cima para baixo: o nome "Gestio", o botão "Nova venda", os itens Painel,
   Vendas, Clientes, Financeiro e A receber, cada um com ícone e rótulo, o controle de tema e o
   bloco do usuário com o botão "Sair".
2. **Given** a barra lateral visível, **When** o usuário aciona um item, **Then** a área
   correspondente abre na parte principal da tela, o item fica destacado como atual e os demais
   deixam de estar.
3. **Given** o usuário em uma área, **When** ele recarrega a página ou abre o endereço dela
   diretamente, **Then** a mesma área abre com o item correspondente destacado.
4. **Given** a barra lateral visível, **When** o usuário aciona "Sair", **Then** a sessão é
   encerrada como já definido na spec 002 e ele volta ao login.
5. **Given** a barra lateral visível, **When** o usuário aciona "Nova venda", **Then** abre a tela
   provisória "em construção" de Nova venda, com o item Vendas destacado como atual.
6. **Given** a barra lateral visível, **When** o usuário aciona o controle de tema, **Then** o
   tema troca como já definido na spec 002, e o rótulo do controle indica o tema que será usado no
   próximo acionamento.
7. **Given** a área interna em tela larga, **When** o conteúdo da área é maior que a tela,
   **Then** só a parte principal rola; a barra lateral continua visível inteira.

---

### User Story 2 - Navegar pelas áreas no celular pela Tab Bar (Priority: P1)

Como usuário autenticado usando o Gestio no celular, quero uma barra de abas fixa na parte de baixo
da tela com Início, Vendas, Registrar, Caixa e Clientes, para trocar de área com o polegar.

**Why this priority**: O sistema é usado principalmente no celular (constituição, Princípio VI);
a Tab Bar é a navegação dessa tela e tem o mesmo peso da barra lateral.

**Independent Test**: Entrar no sistema em uma tela de celular, acionar cada aba e verificar que
a área correspondente abre e a aba fica marcada; verificar que a barra lateral não aparece.

**Acceptance Scenarios**:

1. **Given** um usuário autenticado em tela de celular, **When** a área interna abre, **Then** a
   Tab Bar aparece fixa na parte de baixo com cinco posições: Início, Vendas, Registrar (botão
   central em destaque, só com ícone de "+"), Caixa e Clientes; a barra lateral não aparece.
2. **Given** a Tab Bar visível, **When** o usuário aciona Início, Vendas ou Clientes, **Then** a
   área correspondente (Painel, Vendas ou Clientes) abre e a aba fica destacada como atual.
3. **Given** a Tab Bar visível, **When** o usuário aciona Caixa, **Then** a área Financeiro abre e
   a aba Caixa fica destacada; a aba Caixa também fica destacada quando a área aberta é A receber.
4. **Given** a Tab Bar visível, **When** o usuário aciona Registrar, **Then** abre, sobre a tela,
   um painel "Registrar" vindo de baixo com as ações Nova venda, Entrada, Saída, Receber e
   Cliente, e a área por trás continua a mesma.
5. **Given** o painel "Registrar" aberto, **When** o usuário escolhe uma ação, **Then** o painel
   fecha e abre a tela provisória "em construção" dessa ação.
6. **Given** o painel "Registrar" aberto, **When** o usuário toca fora dele, aciona "Fechar" ou
   pressiona Esc, **Then** o painel fecha sem mudar de área e o foco volta ao botão Registrar.
7. **Given** a área Início no celular, **When** o usuário olha o cabeçalho, **Then** ele encontra
   o controle de tema e o botão "Sair", com os mesmos efeitos descritos na User Story 1.
8. **Given** o conteúdo de uma área maior que a tela, **When** o usuário rola, **Then** a Tab Bar
   continua fixa e nenhum conteúdo fica escondido atrás dela no fim da rolagem.

---

### User Story 3 - Barra lateral recolhida em telas médias (Priority: P2)

Como usuário em um tablet ou em uma janela estreita de computador, quero que a barra lateral fique
mais estreita, só com ícones, para sobrar espaço para o conteúdo sem perder a navegação.

**Why this priority**: Melhora o uso em telas intermediárias, mas a navegação já funciona sem
isso se a barra cheia ou a Tab Bar forem usadas.

**Independent Test**: Abrir a área interna em uma largura média e verificar que a barra lateral
mostra só ícones, que cada ícone tem nome acessível e dica com o rótulo e que a navegação continua
funcionando.

**Acceptance Scenarios**:

1. **Given** um usuário autenticado em tela média, **When** a área interna abre, **Then** a barra
   lateral aparece recolhida: só a inicial "G" da marca e os ícones dos itens, do botão "Nova
   venda", do controle de tema e as iniciais do usuário, sem rótulos.
2. **Given** a barra recolhida, **When** o usuário passa o ponteiro ou o foco do teclado sobre um
   ícone, **Then** o rótulo do item fica disponível como dica, e leitores de tela anunciam o
   rótulo.
3. **Given** a barra recolhida, **When** o usuário quer sair, **Then** existe um caminho para
   "Sair" na própria barra.
4. **Given** a janela do navegador sendo redimensionada, **When** a largura cruza os limites entre
   celular, média e larga, **Then** a navegação troca entre Tab Bar, barra recolhida e barra cheia
   sem recarregar a página e sem perder a área aberta.

---

### Edge Cases

- Nome do usuário longo: no bloco do usuário o nome é cortado com reticências e não empurra o
  botão "Sair" para fora da barra.
- Área aberta por endereço desconhecido dentro da área interna: o usuário é levado ao Painel, como
  a rota coringa já faz hoje.
- Sessão expirada enquanto navega: a próxima chamada que receber `401` leva ao login, como na spec
  002; a navegação em si não consulta o servidor.
- Tela de login: nem barra lateral nem Tab Bar aparecem.
- Painel "Registrar" aberto e a tela alargada até virar tela média ou larga: o painel fecha e a
  barra lateral aparece, sem trocar a área aberta.
- Botão "Voltar" do navegador com o painel "Registrar" aberto: o painel fecha.
- Teclado virtual aberto no celular: a Tab Bar não cobre o campo em edição.
- Celular com área segura inferior (barra de gestos): a Tab Bar respeita essa área e seus botões
  continuam acionáveis.
- Zoom do navegador em 200%: a navegação continua utilizável, trocando para a forma de tela menor
  quando a largura útil diminuir.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A área interna (todas as telas que exigem sessão) MUST ser exibida dentro de uma
  estrutura comum com a navegação principal; a tela de login MUST NOT exibir essa navegação.
- **FR-002**: O sistema MUST oferecer as áreas Painel, Vendas, Clientes, Financeiro e A receber,
  cada uma com endereço próprio, que pode ser recarregado e aberto diretamente.
- **FR-003**: Enquanto a feature de cada área não for construída, a área MUST mostrar o título
  dela e um aviso curto de que está em construção, dentro da estrutura comum.
- **FR-004**: O Painel MUST ser a área aberta ao entrar no sistema e ao acessar o endereço raiz,
  substituindo a página inicial provisória atual.
- **FR-005**: Em tela larga, o sistema MUST exibir a barra lateral cheia, com marca "Gestio",
  botão "Nova venda", itens Painel, Vendas, Clientes, Financeiro e A receber com ícone e rótulo,
  controle de tema e bloco do usuário (iniciais, nome, e-mail e botão "Sair").
- **FR-006**: Em tela média, o sistema MUST exibir a barra lateral recolhida, só com ícones, e
  cada ícone MUST ter nome acessível e dica com o rótulo correspondente.
- **FR-007**: Em tela de celular, o sistema MUST exibir a Tab Bar fixa na parte de baixo, com
  Início, Vendas, Registrar, Caixa e Clientes, e MUST NOT exibir a barra lateral.
- **FR-008**: Na Tab Bar, Início MUST levar ao Painel, Vendas a Vendas, Clientes a Clientes e
  Caixa a Financeiro; a aba Caixa MUST aparecer como atual nas áreas Financeiro e A receber.
- **FR-009**: Em todas as formas, o item da área aberta MUST ser destacado visualmente e marcado
  como página atual para leitores de tela; só um item MUST estar marcado por vez.
- **FR-010**: O botão "Nova venda" da barra lateral MUST abrir a tela de Nova venda, provisória
  enquanto a feature de vendas não existir, com o item Vendas destacado como atual.
- **FR-010a**: O botão central "Registrar" da Tab Bar MUST abrir um painel sobre a tela com as
  ações Nova venda, Entrada, Saída, Receber e Cliente; o painel MUST fechar ao escolher uma ação,
  ao tocar fora dele, ao acionar "Fechar" ou com Esc, e MUST manter o foco do teclado dentro dele
  enquanto estiver aberto e devolvê-lo ao botão Registrar ao fechar.
- **FR-010b**: Cada ação do painel "Registrar" MUST abrir uma tela própria, com endereço próprio,
  provisória "em construção" enquanto a feature da ação não existir; o item atual da navegação
  MUST ser: Vendas para Nova venda; Financeiro (Caixa no celular) para Entrada e Saída; A receber
  (Caixa no celular) para Receber; Clientes para Cliente.
- **FR-011**: O controle de tema e o botão "Sair" MUST ficar na barra lateral (cheia ou
  recolhida) e, no celular, no cabeçalho da área Início; MUST reutilizar o comportamento já
  existente de troca de tema e de encerramento de sessão.
- **FR-012**: O bloco do usuário MUST mostrar o nome e o e-mail do usuário da sessão e um avatar
  com as iniciais do nome; o sistema MUST NOT mostrar nome de empresa, que o backend não informa.
- **FR-013**: A troca entre Tab Bar, barra recolhida e barra cheia MUST acontecer pela largura
  disponível, sem recarregar a página e sem trocar a área aberta.
- **FR-014**: Todos os itens de navegação MUST ser acionáveis por teclado, com foco visível, ter
  rótulo acessível e área de toque de pelo menos 44 × 44 px no celular.
- **FR-015**: Em tela larga e média, só a parte principal MUST rolar; no celular, a Tab Bar MUST
  ficar fixa e o fim do conteúdo MUST ficar visível acima dela.
- **FR-016**: Todo texto exibido pela navegação MUST estar em português do Brasil e centralizado
  nos arquivos de mensagens.
- **FR-017**: As cores, a fonte e os temas claro e escuro da navegação MUST seguir o protótipo e
  os tokens já definidos na spec 002.
- **FR-018**: Todo desvio em relação ao protótipo adotado nesta feature MUST ser registrado em
  `docs/design-reference.md`, incluindo: bloco do usuário sem nome de empresa e sem o selo de
  atrasos no item A receber.

### Key Entities

- **Área de navegação**: destino da navegação principal. Atributos: identificador, rótulo na barra
  lateral, rótulo na Tab Bar (quando diferente, como Início e Caixa), ícone e endereço. Uma aba da
  Tab Bar pode corresponder a mais de uma área (Caixa → Financeiro e A receber).
- **Usuário da sessão**: já existente (spec 002); fornece nome e e-mail para o bloco do usuário.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: De qualquer tela interna, o usuário chega a qualquer uma das cinco áreas com uma
  única ação, em tela larga, média ou de celular.
- **SC-002**: Em 100% das telas internas, a área atual é identificável à primeira vista pelo item
  destacado e anunciada como página atual por leitores de tela.
- **SC-003**: A navegação funciona sem rolagem horizontal em larguras de 320 px a 1920 px.
- **SC-004**: 100% dos itens de navegação são alcançáveis e acionáveis só com o teclado, com foco
  visível e nome acessível.
- **SC-005**: Trocar de área mostra a nova área em menos de 1 segundo, sem recarregar a página.
- **SC-006**: Em qualquer tamanho de tela, o usuário encontra "Sair" e o controle de tema em até
  duas ações.

## Assumptions

- Os limites de largura seguem o protótipo, ajustados aos pontos de quebra usuais: celular abaixo
  de 768 px, tela média de 768 px a 1023 px e tela larga a partir de 1024 px (o protótipo usa
  760 px e 1080 px).
- As áreas Painel, Vendas, Clientes, Financeiro e A receber serão construídas em features
  próprias; esta feature entrega só a navegação e as páginas provisórias dessas áreas.
- O selo com a quantidade de contas atrasadas no item A receber depende dos dados de contas a
  receber e fica para a feature de A receber.
- A alternância "Movimentações / A receber" dentro da aba Caixa no celular pertence à feature de
  Financeiro; até lá, a área A receber no celular só é alcançada pelo endereço.
- O nome "Gestio" aparece em texto no lugar do logotipo "Lastro", como já registrado em
  `docs/design-reference.md`; o símbolo gráfico do protótipo não é usado até existir marca
  própria.
- No protótipo, Entrada, Saída, Receber e Cliente abrem janelas sobre a tela atual; aqui eles
  abrem telas provisórias. A forma final de cada ação (janela ou tela) é decidida na feature dela.
- O fluxo de Nova venda ocupar a tela inteira no celular, sem Tab Bar, como no protótipo, é
  decidido na feature de vendas; a tela provisória mantém a Tab Bar.
- Os rótulos diferentes no celular (Início em vez de Painel, Caixa em vez de Financeiro) seguem o
  protótipo.
- Troca de tema, encerramento de sessão, proteção de rotas e tratamento de `401` continuam como
  definidos na spec 002 e não mudam nesta feature.
