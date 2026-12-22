# Feature Specification: Tela de Login e Sessão

**Feature Branch**: `002-login`

**Created**: 2026-12-22

**Status**: Draft

**Input**: User description: "Tela de login do Gestio. O usuário entra com suas credenciais e o frontend autentica pela API do gestio-backend (sessão por cookie HttpOnly gestio_session, restaurada via GET /api/v1/auth/me, exposta por AuthContext; 401 leva ao login). Inclui proteção de rotas autenticadas, redirecionamento após login e quando já logado, e exibição dos erros da API em pt-BR. Visual baseado no protótipo de docs/design-reference.md, mas o nome do produto exibido é \"Gestio\" e não o nome usado no protótipo (\"Lastro\"); esse desvio deve ser registrado em docs/design-reference.md."

## Clarifications

### Session 2026-12-22

- Q: O botão de trocar tema do canto superior direito do protótipo entra nesta entrega? → A: Sim.
  O tema inicial segue o aparelho, como na spec 001, e a escolha do usuário passa a valer sobre
  ela e é lembrada no aparelho.
- Q: As cores da aplicação seguem o protótipo ou o padrão do preset definido na spec 001? → A:
  Seguem o protótipo, nos temas claro e escuro, e passam a valer para toda a aplicação.
- Q: A fonte segue o protótipo (Hanken Grotesk) ou continua a Geist da spec 001? → A: Hanken
  Grotesk, para toda a aplicação.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Entrar no sistema com e-mail e senha (Priority: P1)

Como funcionário ou dono do negócio, quero abrir o Gestio, informar meu e-mail e minha senha e
chegar à área interna do sistema, para começar a usar as funcionalidades.

**Why this priority**: Sem login nenhuma outra tela do sistema pode ser usada. É a porta de
entrada de todas as features seguintes.

**Independent Test**: Com um usuário ativo cadastrado no backend, abrir a tela de login, informar
as credenciais corretas e verificar que a área interna é exibida; repetir com senha errada e
verificar a mensagem de erro.

**Acceptance Scenarios**:

1. **Given** um usuário ativo e não autenticado na tela de login, **When** ele informa e-mail e
   senha corretos e confirma, **Then** o sistema o leva para a área interna.
2. **Given** a tela de login, **When** o usuário informa senha errada, e-mail inexistente ou
   credenciais de um usuário inativo ou temporariamente bloqueado, **Then** o sistema mostra a
   mensagem recebida do servidor, mantém o e-mail preenchido e limpa a senha.
3. **Given** a tela de login, **When** o usuário confirma com o e-mail vazio ou em formato
   inválido, **Then** o sistema mostra "Digite um e-mail válido, como nome@empresa.com.br." junto
   ao campo, sem consultar o servidor.
4. **Given** a tela de login com e-mail válido, **When** o usuário confirma com a senha vazia,
   **Then** o sistema mostra "Digite sua senha." junto ao campo, sem consultar o servidor.
5. **Given** o envio das credenciais em andamento, **When** o usuário tenta confirmar de novo,
   **Then** o sistema não envia uma segunda tentativa e indica que está entrando.
6. **Given** a tela de login, **When** o usuário aciona "Mostrar" no campo de senha, **Then** a
   senha fica visível e o controle passa a "Ocultar".

---

### User Story 2 - Continuar autenticado e proteger a área interna (Priority: P2)

Como usuário que já entrou, quero continuar autenticado ao recarregar a página ou voltar ao
sistema enquanto a sessão for válida, e quero que ninguém sem sessão veja a área interna.

**Why this priority**: Depois do login, é o que torna o sistema utilizável no dia a dia e
garante que dados do negócio só aparecem para quem está autenticado.

**Independent Test**: Entrar, recarregar a página e verificar que a área interna continua
aberta; abrir um endereço interno em uma janela sem sessão e verificar que a tela de login
aparece e que, depois de entrar, o usuário volta ao endereço pedido.

**Acceptance Scenarios**:

1. **Given** um usuário com sessão válida, **When** ele recarrega a página ou abre o sistema de
   novo, **Then** continua na área interna sem precisar entrar de novo.
2. **Given** um visitante sem sessão, **When** ele abre um endereço da área interna, **Then** o
   sistema mostra a tela de login e, depois de entrar, o leva ao endereço que ele tinha pedido.
3. **Given** um usuário com sessão válida, **When** ele abre o endereço da tela de login,
   **Then** o sistema o leva direto à área interna.
4. **Given** um usuário na área interna, **When** a sessão expira ou o usuário é inativado e
   qualquer operação recebe recusa por sessão inválida, **Then** o sistema o leva à tela de
   login com o aviso "Sua sessão expirou. Entre novamente." e, depois de entrar, o devolve ao
   endereço onde estava.
5. **Given** o sistema verificando se há sessão ao abrir, **When** a verificação ainda não
   terminou, **Then** o sistema mostra um indicador de carregamento e não exibe nem a tela de
   login nem a área interna.

---

### User Story 3 - Sair do sistema (Priority: P3)

Como usuário autenticado, quero sair do sistema, para que outra pessoa no mesmo aparelho não use
a minha sessão.

**Why this priority**: Importante em aparelho compartilhado, mas o sistema já é usável sem isso
porque a sessão expira sozinha.

**Independent Test**: Entrar, acionar "Sair" e verificar que a tela de login aparece e que
voltar no navegador ou abrir um endereço interno não mostra mais a área interna.

**Acceptance Scenarios**:

1. **Given** um usuário na área interna, **When** ele aciona "Sair", **Then** o sistema encerra
   a sessão e mostra a tela de login.
2. **Given** um usuário que acabou de sair, **When** ele usa o botão voltar do navegador ou abre
   um endereço interno, **Then** o sistema mostra a tela de login.
3. **Given** a falha de comunicação com o servidor ao sair, **When** o usuário aciona "Sair",
   **Then** o sistema ainda assim descarta a sessão local e mostra a tela de login.

---

### User Story 4 - Trocar entre tema claro e escuro (Priority: P3)

Como usuário, quero trocar entre o tema claro e o escuro pelo botão no canto superior direito,
para usar o sistema com o visual mais confortável para mim, mesmo que seja diferente do
configurado no aparelho.

**Why this priority**: Melhora o conforto de uso, mas o sistema já funciona com o tema do
aparelho.

**Independent Test**: Com o aparelho no tema claro, abrir a tela de login, acionar o botão de
tema e verificar que a tela fica escura; recarregar a página e verificar que continua escura.

**Acceptance Scenarios**:

1. **Given** um usuário que nunca escolheu tema, **When** ele abre o sistema, **Then** o tema
   segue a configuração do aparelho.
2. **Given** a tela de login ou a área interna no tema claro, **When** o usuário aciona o botão
   de tema no canto superior direito, **Then** o sistema passa imediatamente para o tema escuro,
   e vice-versa.
3. **Given** um usuário que escolheu um tema, **When** ele recarrega a página, sai e entra de
   novo, ou volta ao sistema outro dia no mesmo aparelho, **Then** o tema escolhido continua
   aplicado, mesmo que a configuração do aparelho seja outra.
4. **Given** o botão de tema, **When** um leitor de tela o anuncia, **Then** ele informa a ação
   que fará, como "Usar tema escuro" ou "Usar tema claro".
5. **Given** um usuário que escolheu um tema, **When** a página carrega, **Then** a tela não
   pisca no outro tema antes de aplicar o escolhido.

---

### Edge Cases

- Servidor fora do ar ou sem conexão ao entrar: o sistema mostra "Não foi possível conectar.
  Verifique sua internet e tente de novo." e mantém o que foi digitado, exceto a senha.
- Erro inesperado do servidor ao entrar: o sistema mostra a mensagem recebida, se houver, ou
  "Algo deu errado. Tente de novo em instantes."
- Servidor fora do ar ao verificar a sessão na abertura: o sistema mostra a tela de login com o
  aviso de falha de conexão, em vez de ficar carregando indefinidamente.
- Várias mensagens de validação devolvidas pelo servidor de uma vez: todas são exibidas.
- E-mail com espaços no início ou no fim: os espaços são removidos antes do envio.
- Endereço de retorno após o login apontando para a própria tela de login ou para fora do
  sistema: o sistema ignora e leva à página inicial da área interna.
- Sessão válida em uma aba e encerrada em outra: a aba antiga vai para o login na próxima
  operação que receber recusa por sessão inválida.
- Tela de celular estreita (a partir de 320 px de largura): formulário inteiro utilizável sem
  rolagem horizontal; teclado do celular não esconde o botão "Entrar" ao rolar.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O sistema MUST oferecer uma tela de login com os campos E-mail e Senha e o botão
  "Entrar", com o título "Entrar" e o texto de apoio "Use o e-mail cadastrado da sua empresa.".
- **FR-002**: O sistema MUST validar antes do envio que o e-mail está preenchido em formato
  válido e que a senha está preenchida, exibindo a mensagem junto ao campo com problema.
- **FR-003**: O sistema MUST enviar as credenciais ao servidor e, quando aceitas, MUST levar o
  usuário ao endereço interno que ele havia pedido ou, na falta dele, à página inicial da área
  interna.
- **FR-004**: Quando o servidor recusar o login, o sistema MUST exibir a mensagem devolvida pelo
  servidor, sem reescrevê-la nem indicar se o e-mail existe. Em qualquer falha do login (recusa,
  erro do servidor ou falha de conexão), o sistema MUST manter o e-mail, MUST limpar a senha e
  MUST levar o foco para ela.
- **FR-005**: O sistema MUST impedir envios simultâneos enquanto uma tentativa de login estiver
  em andamento e MUST indicar esse estado no botão.
- **FR-006**: O campo de senha MUST oferecer o controle "Mostrar"/"Ocultar" para exibir ou
  esconder o texto digitado.
- **FR-007**: Ao abrir o sistema, o sistema MUST verificar com o servidor se existe sessão
  válida e MUST mostrar um indicador de carregamento até a resposta.
- **FR-008**: O sistema MUST disponibilizar a identidade do usuário autenticado (nome e e-mail)
  para todas as telas da área interna.
- **FR-009**: Todo endereço da área interna MUST exigir sessão válida; sem ela, o sistema MUST
  mostrar a tela de login e guardar o endereço pedido para o retorno após o login.
- **FR-010**: Um usuário autenticado que abrir a tela de login MUST ser levado à área interna.
- **FR-011**: Qualquer operação que receba recusa por sessão inválida MUST encerrar a sessão
  local, levar à tela de login com o aviso "Sua sessão expirou. Entre novamente." e guardar o
  endereço atual para o retorno.
- **FR-012**: O sistema MUST oferecer a ação "Sair", visível na área interna, que encerra a
  sessão no servidor e leva à tela de login; falha de comunicação ao sair MUST NOT impedir a
  saída local.
- **FR-013**: O sistema MUST NOT ler, guardar ou exibir a credencial de sessão; ela fica apenas
  no cookie gerenciado pelo navegador.
- **FR-014**: Falhas de conexão e erros inesperados MUST ser exibidos com mensagens em pt-BR
  (ver Edge Cases), sem detalhes técnicos.
- **FR-015**: A tela de login MUST exibir o nome "Gestio" e MUST NOT exibir o nome "Lastro" usado
  no protótipo.
- **FR-016**: A tela de login MUST seguir o protótipo de `docs/design-reference.md` em layout:
  só o formulário, centralizado na tela em qualquer largura, com o nome do produto no canto
  superior esquerdo, sobre o fundo do tema (branco no claro, azul-escuro no escuro), sem painel lateral.
- **FR-017**: A tela MUST ser utilizável só com teclado, com rótulo em todos os campos e
  controles, foco visível, e mensagens de erro anunciadas a leitores de tela.
- **FR-018**: Os elementos do protótipo "Manter conectado" e "Esqueci a senha" (com o fluxo de
  recuperação por e-mail) MUST NOT ser exibidos nesta entrega; cada desvio MUST ser registrado em
  `docs/design-reference.md`.
- **FR-019**: A tela de login e a área interna MUST oferecer, no canto superior direito, um botão
  que alterna entre o tema claro e o escuro, com efeito imediato em toda a aplicação.
- **FR-020**: Sem escolha do usuário, o tema MUST seguir a configuração do aparelho; depois de uma
  escolha, o tema escolhido MUST prevalecer e MUST ser lembrado no aparelho entre visitas, sem
  depender da sessão.
- **FR-021**: O botão de tema MUST ter rótulo acessível que descreve a ação ("Usar tema escuro" ou
  "Usar tema claro") e um ícone que indica o tema de destino.
- **FR-022**: O tema escolhido MUST ser aplicado antes da primeira exibição da tela, sem piscar o
  outro tema.
- **FR-023**: As cores da aplicação inteira MUST seguir a paleta do protótipo de
  `docs/design-reference.md`, no tema claro e no escuro: fundo, texto, texto secundário, botão
  principal, bordas, campos, foco e erro.
- **FR-024**: Textos e controles MUST manter contraste mínimo de 4,5:1 com o fundo (3:1 para
  bordas de campos e indicador de foco) nos dois temas.
- **FR-025**: A fonte da aplicação inteira MUST ser a Hanken Grotesk, como no protótipo,
  empacotada com a aplicação (sem depender de serviço externo de fontes).

### Key Entities

- **Usuário autenticado**: quem está usando o sistema. Atributos usados pela tela: identificador,
  nome, e-mail. Vem do servidor no login e na verificação de sessão.
- **Sessão**: estado "autenticado", "não autenticado" ou "verificando". A credencial em si fica no
  navegador, fora do alcance da aplicação; a aplicação só conhece o estado e o usuário.
- **Endereço de retorno**: endereço interno que o usuário tentou abrir antes de entrar, usado
  para levá-lo de volta depois do login.
- **Preferência de tema**: "claro", "escuro" ou nenhuma escolha (segue o aparelho). Guardada no
  aparelho, independente do usuário e da sessão.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Um usuário com as credenciais em mãos entra no sistema em menos de 30 segundos a
  partir da abertura da tela de login, no celular e no computador.
- **SC-002**: 100% dos endereços da área interna, abertos sem sessão, mostram a tela de login e
  nenhum dado interno.
- **SC-003**: 100% das recusas de login exibem exatamente a mensagem recebida do servidor, em
  pt-BR.
- **SC-004**: Ao recarregar com sessão válida, o usuário vê a área interna sem passar pela tela
  de login em 100% dos casos.
- **SC-005**: O formulário de login é completado só com teclado e funciona em telas a partir de
  320 px de largura sem rolagem horizontal.
- **SC-006**: Após "Sair", nenhuma tela interna fica acessível pelo botão voltar do navegador.
- **SC-007**: A troca de tema é aplicada em toda a tela em menos de 1 segundo e permanece após
  recarregar a página em 100% dos casos.

## Assumptions

- O backend segue o contrato aprovado em
  `gestio-backend/specs/002-users-authentication/contracts/http-api.md`: login devolve id, nome,
  e-mail e expiração; senha errada, e-mail inexistente, usuário inativo e bloqueio temporário
  recebem a mesma recusa genérica; a verificação de sessão devolve o usuário ou recusa por sessão
  inválida; o logout é idempotente.
- A duração da sessão é definida pelo backend; o frontend não estende nem renova a sessão. Por
  isso "Manter conectado" fica fora.
- O backend não oferece recuperação de senha; "Esqueci a senha" fica fora até existir esse
  endpoint.
- A paleta e a fonte do protótipo substituem as cores e a fonte Geist do preset da spec 001; os
  raios de borda do preset continuam como estão.
- A spec 001 definiu o tema seguindo o aparelho; esta entrega mantém isso como padrão e acrescenta
  a escolha manual do usuário, que prevalece quando existir.
- Não há opção "seguir o aparelho" depois de uma escolha manual; o botão alterna só entre claro e
  escuro, como no protótipo.
- A área interna ainda não tem telas; a página inicial existente passa a ser a área interna
  protegida e recebe só o nome do usuário, a ação "Sair" e o botão de tema. O layout completo
  (menu, navegação) fica para a feature do painel.
- No lugar do logotipo do protótipo, o nome "Gestio" aparece em texto, até existir uma marca
  própria.
- Cadastro de usuário, troca de senha e gestão de usuários ficam fora desta entrega.
