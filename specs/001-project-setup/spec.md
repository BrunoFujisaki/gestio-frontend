# Feature Specification: Setup do Projeto Gestio Frontend

**Feature Branch**: `001-project-setup`

**Created**: 2026-12-21

**Status**: Draft

**Input**: User description: "Setup inicial do projeto gestio-frontend: criar o projeto com a stack aprovada na constituição (React, Vite, TypeScript strict, Tailwind, shadcn/ui, React Hook Form, Zod, TanStack Query, React Router), instalar as dependências com Yarn (yarn.lock versionado, versão do Yarn fixada em packageManager) e deixar a aplicação rodando localmente e gerando build. Escopo: só dependências, configuração e a aplicação subindo com uma página inicial vazia. Fora do escopo: qualquer feature (login, sessão, telas, client de API, chamadas ao backend), testes e ferramentas de lint."

## Clarifications

### Session 2026-12-21

- Q: Qual versão do Yarn o projeto deve usar, e com qual forma de instalar os pacotes? → A: Yarn 4, com pacotes na pasta `node_modules` (sem Plug'n'Play)
- Q: O setup deve já ligar o roteador e o cache de dados na aplicação, ou só instalar essas bibliotecas? → A: Ligar agora: a aplicação sobe com o roteador (só a rota `/`, com a página vazia) e o cache de dados
- Q: A aplicação deve ter só o tema claro, ou também o tema escuro, que acompanha a configuração do celular ou computador? → A: Claro e escuro, seguindo automaticamente a configuração do aparelho, com fonte do sistema (fonte revista na implementação: ver abaixo)
- Q: Todos os presets do shadcn/ui 4 trazem uma fonte da web; manter a fonte do sistema ou aceitar a do preset? → A: Preset Nova com a fonte Geist, empacotada com a aplicação (decisão do usuário durante a implementação)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Subir a aplicação localmente com poucos comandos (Priority: P1)

Como pessoa desenvolvedora que acabou de clonar o repositório, quero instalar as dependências e
iniciar a aplicação com um comando cada, e ver a página inicial no navegador, sem configurar nada
à mão.

**Why this priority**: Sem a aplicação rodando localmente ninguém consegue começar nenhuma
funcionalidade. É o primeiro passo de qualquer contribuição.

**Independent Test**: Em uma máquina com os pré-requisitos instalados, clonar o repositório,
executar o comando de instalação, executar o comando de desenvolvimento e abrir o endereço
informado no navegador.

**Acceptance Scenarios**:

1. **Given** um clone novo do repositório, **When** a pessoa executa o comando de instalação,
   **Then** todas as dependências são instaladas sem erros.
2. **Given** as dependências instaladas, **When** a pessoa executa o comando de desenvolvimento,
   **Then** a aplicação fica disponível em `http://localhost:5173` e a página inicial abre no
   navegador sem erros no console.
3. **Given** a aplicação em execução, **When** a pessoa altera um arquivo da página inicial,
   **Then** a mudança aparece no navegador sem reiniciar o comando.

---

### User Story 2 - Gerar o build de produção (Priority: P1)

Como pessoa desenvolvedora, quero gerar a versão de produção da aplicação com um único comando,
com verificação de tipos estrita, para ter certeza de que a base está correta antes de começar
as funcionalidades.

**Why this priority**: Garante que o projeto compila e que a checagem de tipos estrita exigida
pela constituição está ativa desde o primeiro dia.

**Independent Test**: Executar o comando de build em um clone novo e verificar que ele termina
sem erros e gera os arquivos de saída; depois servir esses arquivos localmente e abrir a página
inicial.

**Acceptance Scenarios**:

1. **Given** as dependências instaladas, **When** a pessoa executa o comando de build, **Then** o
   build termina sem erros e gera os arquivos de produção.
2. **Given** um erro de tipo introduzido de propósito em um arquivo da aplicação, **When** a
   pessoa executa o comando de build, **Then** o build falha e aponta o erro.
3. **Given** o build gerado, **When** a pessoa executa o comando de pré-visualização, **Then** a
   página inicial abre no navegador da mesma forma que em desenvolvimento.

---

### User Story 3 - Instalação reproduzível em qualquer máquina (Priority: P2)

Como pessoa do time, quero que todas as máquinas instalem exatamente as mesmas versões de
dependências e do gerenciador de pacotes, para que o que funciona em um computador funcione em
outro.

**Why this priority**: Evita diferenças de versão entre máquinas; depende de o projeto já
instalar e rodar (US1).

**Independent Test**: Em uma segunda máquina, clonar o repositório e executar a instalação;
verificar que o arquivo de travamento de versões não muda e que a versão do gerenciador de
pacotes usada é a fixada no projeto.

**Acceptance Scenarios**:

1. **Given** um clone novo do repositório, **When** a pessoa executa a instalação, **Then** o
   arquivo de travamento de versões versionado não é alterado.
2. **Given** o repositório, **When** a pessoa procura arquivos de travamento de outros
   gerenciadores de pacotes, **Then** não encontra nenhum.
3. **Given** a máquina tem outra versão do gerenciador de pacotes instalada, **When** a pessoa
   executa a instalação, **Then** é usada a versão fixada no projeto.

---

### User Story 4 - Base pronta para as próximas funcionalidades (Priority: P3)

Como pessoa desenvolvedora que vai implementar a próxima spec, quero que as bibliotecas da stack
aprovada já estejam instaladas e configuradas, para começar direto pela funcionalidade.

**Why this priority**: Acelera as próximas specs, mas não bloqueia rodar nem gerar o build.

**Independent Test**: Verificar que todas as dependências da stack aprovada constam no projeto e
que a página inicial já recebe os estilos base configurados.

**Acceptance Scenarios**:

1. **Given** o projeto configurado, **When** a pessoa consulta as dependências declaradas,
   **Then** encontra todas as bibliotecas da stack aprovada na constituição e nenhuma fora dela.
2. **Given** a aplicação em execução, **When** a pessoa abre a página inicial, **Then** os
   estilos base configurados (fonte Geist e cor de fundo) estão aplicados.
3. **Given** o aparelho configurado em modo escuro, **When** a pessoa abre a página inicial,
   **Then** ela aparece no tema escuro; **When** o aparelho muda para modo claro com a página
   aberta, **Then** ela passa para o tema claro sem recarregar.
4. **Given** o projeto configurado, **When** a pessoa adiciona um componente da biblioteca de
   componentes pelo comando da própria biblioteca, **Then** o componente é criado no local
   configurado sem ajuste manual.
5. **Given** a aplicação em execução, **When** a página inicial é exibida, **Then** ela está
   dentro do roteador e do provedor de cache de dados, prontos para a próxima spec adicionar
   rotas e buscas sem mexer na inicialização da aplicação.

---

### Edge Cases

- A porta 5173 já está em uso: o comando de desenvolvimento falha com mensagem clara, em vez de
  subir silenciosamente em outra porta (outra porta não estaria liberada no CORS do backend).
- A pessoa tenta instalar com outro gerenciador de pacotes: nenhum arquivo de travamento de outro
  gerenciador deve ser versionado, e a documentação indica o comando correto.
- A versão do runtime JavaScript da máquina é anterior à mínima exigida: a instalação ou a
  execução falha com mensagem indicando a versão necessária.
- A pessoa acessa um endereço inexistente da aplicação: o roteador exibe a mesma página inicial
  vazia, sem tela de erro e sem erro no console (a única rota desta entrega é `/`).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: O projeto MUST ser criado com a stack aprovada na constituição, e somente com ela.
- **FR-002**: Todas as dependências MUST ser instaladas e gerenciadas com o gerenciador de
  pacotes definido na constituição (Yarn 4), com o arquivo de travamento de versões versionado,
  a versão do gerenciador fixada no projeto e os pacotes instalados na pasta `node_modules` (sem
  o modo Plug'n'Play).
- **FR-003**: O repositório MUST NOT conter arquivos de travamento de outros gerenciadores de
  pacotes.
- **FR-004**: O projeto MUST oferecer comandos para: instalar dependências, iniciar em modo de
  desenvolvimento, gerar o build de produção e pré-visualizar o build.
- **FR-005**: O modo de desenvolvimento MUST servir a aplicação em `http://localhost:5173` e MUST
  falhar se essa porta estiver ocupada, em vez de usar outra.
- **FR-006**: O build de produção MUST executar a verificação de tipos em modo estrito e MUST
  falhar quando houver erro de tipo.
- **FR-007**: A aplicação MUST exibir uma página inicial vazia, sem conteúdo de negócio, com o
  idioma do documento definido como português do Brasil, título "Gestio" e configuração de
  viewport para celular.
- **FR-008**: Os estilos base MUST estar configurados e aplicados à página inicial: fonte Geist
  do preset Nova do shadcn/ui, empacotada com a aplicação (sem requisição a serviço externo), e
  cores definidas como variáveis de tema, com tema claro e escuro. O tema MUST seguir automaticamente a preferência de aparência do aparelho, inclusive
  quando ela muda com a página aberta, sem botão de troca nem preferência guardada.
- **FR-009**: A biblioteca de componentes MUST estar inicializada, de forma que novos componentes
  possam ser adicionados pelo comando da própria biblioteca.
- **FR-010**: A aplicação MUST iniciar dentro do roteador e do provedor de cache de dados da
  stack aprovada, com uma única rota (`/`) que exibe a página inicial vazia, e MUST NOT definir
  rotas de negócio nem buscas de dados nesta entrega.
- **FR-011**: O projeto MUST documentar os pré-requisitos (versão mínima do runtime e como
  disponibilizar a versão fixada do Yarn na máquina, feito uma vez por máquina) e os comandos de
  instalação, desenvolvimento, build e pré-visualização.
- **FR-012**: Esta entrega MUST NOT incluir funcionalidades: login, sessão, telas de negócio,
  client de API, chamadas ao backend, testes automatizados ou ferramentas de lint.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Uma pessoa desenvolvedora vê a página inicial no navegador em menos de 5 minutos a
  partir de um clone novo, usando no máximo 2 comandos (sem contar a preparação única da máquina
  descrita nos pré-requisitos).
- **SC-002**: O build de produção termina sem erros em 100% das execuções em um clone novo.
- **SC-003**: Uma instalação em clone novo não altera o arquivo de travamento de versões
  (0 linhas modificadas).
- **SC-004**: A página inicial abre com 0 erros no console do navegador, em desenvolvimento e na
  pré-visualização do build.
- **SC-005**: 100% das dependências declaradas pertencem à stack aprovada ou são ferramentas
  exigidas por ela para rodar e gerar o build.

## Assumptions

- A stack aprovada e o gerenciador de pacotes (Yarn 4, com `node_modules`) são os definidos na
  constituição v2.0.0 e na clarificação de 2026-12-21;
  nenhuma dependência fora dela entra sem confirmação explícita do usuário.
- A porta 5173 foi escolhida porque é a origem liberada no CORS do `gestio-backend`
  (`Cors__AllowedOrigins__0=http://localhost:5173` no `.env.example`), o que evita retrabalho
  quando as chamadas à API forem implementadas.
- A versão mínima do runtime JavaScript é a LTS ativa na data da implementação; o valor exato é
  definido no plano.
- A estrutura de pastas por feature (Princípio III) será criada conforme as funcionalidades
  forem implementadas; esta entrega não cria pastas vazias de features.
- Os arquivos centralizados de mensagens em pt-BR (Princípio VII) serão criados na primeira spec
  que exibir texto ao usuário.
- Testes automatizados e ferramentas de lint estão fora do escopo por decisão do usuário
  (constituição v2.0.0).
- Configuração de deploy e CI está fora do escopo.
