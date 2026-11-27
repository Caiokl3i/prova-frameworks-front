# Avaliação Teórico-Prática de Programação Web

**Instituto Federal de Educação, Ciência e Tecnologia de Mato Grosso do Sul**
**Campus Três Lagoas — Curso Superior de Tecnologia em Análise e Desenvolvimento de Sistemas**
**Unidade Curricular:** Frameworks Front-End

| Campo | Preenchimento |
| --- | --- |
| Estudante | Caio Victor Santos Valentim |

---

## Instruções Gerais e Protocolo de Avaliação

1. **Estrutura da Avaliação:** A prova é composta por duas seções complementares. A Parte I possui 5 questões objetivas de múltipla escolha (alternativas A, B, C, D) com resposta única. A Parte II é composta por 5 questões práticas de desenvolvimento de páginas completas utilizando o framework Next.js.
2. **Entrega do Ambiente Prático:** Cada questão prática deve ser desenvolvida como uma rota funcional e completa dentro da arquitetura do App Router (pasta `app/`). O projeto deve ser entregue estruturado em repositório Git ou arquivo compactado conforme orientações do docente.
3. **Diretriz Obrigatória sobre o Uso de IA Generativa:** O uso de assistentes de Inteligência Artificial (ex.: ChatGPT, GitHub Copilot, Gemini, Claude) é expressamente permitido, **porém** submetido ao regime de transparência total e reprodutibilidade técnica. Para cada uma das 5 questões práticas, o estudante deve anexar obrigatoriamente a Ficha de Documentação de Uso de IA preenchida com a transcrição literal dos prompts e a indicação precisa das linhas de código geradas vs. implementadas manualmente.
4. **Critério de Validação:** Resoluções práticas que não apresentarem a documentação de IA correspondente ou cujas soluções não puderem ser reproduzidas pelo docente a partir dos prompts fornecidos terão a pontuação da respectiva questão zerada.

---

## Parte I — Questões Objetivas de Múltipla Escolha

> **Instruções:** Para cada uma das questões a seguir, selecione a única alternativa correta e assinale-a de forma clara.
> *(Para assinalar, troque `[ ]` por `[x]` na alternativa escolhida e preencha a linha **Resposta**.)*

### Questão 1

No Next.js utilizando a arquitetura do App Router, qual é o nome de arquivo obrigatório e padronizado por convenção que deve ser criado dentro de um diretório de rota para tornar essa rota publicamente acessível e renderizar sua interface gráfica principal?

- [ ] A) `index.html`
- [ ] B) `page.js` (ou `page.tsx`)
- [ ] C) `route.config.js`
- [ ] D) `screen.jsx`

**Resposta:** \_\_\_

### Questão 2

Por padrão, todos os componentes criados dentro do diretório `app/` no Next.js são executados como *Server Components*. Caso um desenvolvedor necessite utilizar hooks fundamentais de estado e efeitos do React, como `useState` ou `useEffect`, qual diretiva deve ser obrigatoriamente declarada na primeira linha do arquivo?

- [ ] A) `"use client";`
- [ ] B) `"use server";`
- [ ] C) `"enable react-hooks";`
- [ ] D) `"client-side-only";`

**Resposta:** \_\_\_

### Questão 3

Para realizar a transição entre páginas em uma aplicação Next.js sem causar a recarga completa do documento HTML no navegador (*full page reload*) e aproveitando os mecanismos nativos de pré-carregamento (*prefetching*) em segundo plano, qual componente deve ser utilizado?

- [ ] A) `<a href="...">` nativo do HTML sem interceptação de eventos.
- [ ] B) `<Link href="...">` importado do pacote `next/link`.
- [ ] C) `<Navigate to="...">` importado de `react-router-dom`.
- [ ] D) `<Anchor target="...">` importado de `next/router`.

**Resposta:** \_\_\_

### Questão 4

Ao navegar para uma rota que realiza operações assíncronas de busca de dados no servidor, qual arquivo reservado do App Router o Next.js utiliza automaticamente para renderizar um esqueleto visual imediato através de uma barreira de React Suspense?

- [ ] A) `spinner.html`
- [ ] B) `wait.js`
- [ ] C) `loading.js` (ou `loading.tsx`)
- [ ] D) `delay.jsx`

**Resposta:** \_\_\_

### Questão 5

Para declarar uma função assíncrona que processa mutações de dados diretamente no ambiente seguro do servidor, permitindo sua invocação a partir de formulários ou botões, qual diretiva deve ser incluída no início do arquivo ou no escopo interno da função?

- [ ] A) `"use server";`
- [ ] B) `"run backend";`
- [ ] C) `"execute node";`
- [ ] D) `"action server";`

**Resposta:** \_\_\_

### Gabarito da Parte I (preencher)

| Questão | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Alternativa | | | | | |

---

## Parte II — Questões Práticas de Programação Web

> **Instruções:** Desenvolva uma página web completa e funcional para cada questão prática a seguir. Cada questão contempla uma rota específica dentro da pasta `app/` de uma aplicação Next.js. O preenchimento da Ficha de Documentação de Uso de IA é obrigatório para cada uma das questões.

### Questão Prática 1: Catálogo Acadêmico com Layouts Aninhados e Prefetching

- **Localização dos Arquivos:** `app/cursos/[id]/page.js` (com layout aninhado em `app/cursos/layout.js`).
- **Conceitos Avaliados:** Segmentos dinâmicos de rotas (`[id]`), persistência de estado em layouts aninhados, Server Components e componente `Link` de navegação rápida.

**Enunciado:** Contexto e Requisitos de Implementação:

O estudante deve implementar a rota de Detalhes de Cursos do catálogo institucional do TADS, atendendo integralmente às seguintes especificações:

1. **Layout Aninhado Compartilhado:** O layout de `/cursos` deve conter uma barra lateral com links para três cursos pré-cadastrados (ID 1: Sistemas Web, ID 2: Banco de Dados, ID 3: Engenharia de Software) e um botão de alternância visual (modo expandido/recolhido) controlado por estado local (Client Component), demonstrando que o layout mantém seu estado ativo durante a transição entre cursos.
2. **Página Dinâmica de Conteúdo:** A página `app/cursos/[id]/page.js` deve ser um Server Component assíncrono. Ela deve aguardar e capturar a propriedade assíncrona `params`. Caso o ID informado na URL não exista no catálogo interno, a aplicação deve disparar obrigatoriamente a função `notFound()` do pacote `next/navigation`. Havendo o registro, deve renderizar título, carga horária, ementa descritiva e lista de pré-requisitos.
3. **Navegação Otimizada:** A transição entre cursos deve ser implementada com o componente `<Link>` utilizando prefetching ativo para navegação sem recarga de tela.
4. **Exigência de Documentação de IA:** Anexar o relatório informando os prompts fornecidos para gerar a captura de parâmetros assíncronos e como foi verificado o correto funcionamento do disparo da função `notFound()`.

**Resposta / Entrega:**

- Arquivos implementados:
  - `app/cursos/layout.js`: layout aninhado (Server Component) que renderiza a barra lateral
  - `app/cursos/[id]/page.js`: Server Component `async` que lê o id com `const { id } = await params` e chama `notFound()` quando o curso não existe
  - Outros:
    - `app/cursos/SidebarCursos.js` (`"use client"`): links `<Link prefetch={true}>` para os 3 cursos e botão expandir/recolher com `useState`
    - `app/cursos/[id]/not-found.js`: mensagem personalizada "Curso não encontrado"
    - `app/cursos/page.js`: página de `/cursos` pedindo para escolher um curso
    - `lib/cursos.js`: catálogo interno (1 Sistemas Web, 2 Banco de Dados, 3 Engenharia de Software)
    - `app/page.js`: página inicial com links para as 5 rotas; `app/globals.css`: estilos
    - Ficha de IA: `fichas-ia/QP1.md`
- Observações:
  - Esta versão do Next.js vem com `cacheComponents` ligado. Por isso a página exporta `generateStaticParams()` com os IDs 1, 2 e 3. Qualquer outro ID é renderizado sob demanda e chama `notFound()`.
  - Passo a passo de teste:
    1. Rode `npm install` e depois `npm run dev`.
    2. Abra `http://localhost:3000/cursos/1`, `/cursos/2` e `/cursos/3`. Cada página mostra título, carga horária, ementa e pré-requisitos.
    3. Clique em "« Recolher" na barra lateral e depois clique em outro curso. A barra continua recolhida (o estado do layout foi mantido) e a página não recarrega.
    4. Abra `http://localhost:3000/cursos/99`. Deve aparecer "Curso não encontrado", e o DevTools (aba Network) deve mostrar status **404**.

---

### Questão Prática 2: Painel Interativo de Gestão de Projetos

- **Localização do Arquivo:** `app/projetos/page.js`.
- **Conceitos Avaliados:** Client Components (`"use client"`), reatividade com `useState`, sincronização com `useEffect`, otimização com `useMemo` e acessibilidade WAI-ARIA WCAG.

**Enunciado:** Contexto e Requisitos de Implementação:

Desenvolva um painel completo para monitoramento e cadastro dos Projetos Integradores do curso de ADS, executado inteiramente no navegador:

1. **Formulário Controlado com Validação Acessível:** Construir um formulário controlado via `useState` com campos: Nome do Projeto (mínimo 5 caracteres), Área Temática (Select: Frontend, Backend, Mobile, DevOps) e Prazo de Conclusão. Em tempo real, se o nome possuir menos de 5 caracteres, a interface deve exibir borda de alerta, aplicar `aria-invalid="true"` e vincular o texto de erro descritivo através de `aria-describedby`.
2. **Filtragem Reativa Otimizada:** A página deve exibir uma lista de projetos cadastrados com filtros por texto de busca e por Área Temática. A computação da filtragem deve ser obrigatoriamente envolvida no hook `useMemo` para evitar re-execuções pesadas durante digitações no formulário.
3. **Persistência de Dados:** Utilizar o hook `useEffect` para carregar e salvar os projetos no `localStorage` do navegador, garantindo a permanência dos dados após recargas manuais de página.
4. **Exigência de Documentação de IA:** O estudante deve documentar os prompts usados para estruturar as validações de acessibilidade e explicar como depurou a dependência correta do array do `useMemo`.

**Resposta / Entrega:**

- Arquivos implementados:
  - `app/projetos/page.js` (`"use client"`): formulário controlado, validação acessível, filtros com `useMemo` e persistência com dois `useEffect`
  - Outros:
    - `app/globals.css`: classes `.campo-invalido` (borda de alerta) e `.texto-erro`
    - Ficha de IA: `fichas-ia/QP2.md`
- Observações:
  - O erro do nome fica em `<p id="erro-nome" role="alert">` e o campo aponta para ele com `aria-describedby="erro-nome"`. O botão Cadastrar fica desabilitado enquanto o formulário estiver inválido.
  - O `useMemo` usa as dependências `[projetos, busca, filtroArea]`. Os campos do formulário ficaram de fora de propósito. Há um `console.log("[useMemo] ...")` para mostrar quando a filtragem roda.
  - A flag `carregado` evita que o `useEffect` de salvamento grave `[]` por cima dos dados que já estão no `localStorage`.
  - Passo a passo de teste:
    1. Com `npm run dev` rodando, abra `http://localhost:3000/projetos`.
    2. Digite "App" no nome. Aparece a borda vermelha e a mensagem de erro, e o botão fica desabilitado. No DevTools, o campo mostra `aria-invalid="true"`.
    3. Preencha um nome válido, escolha a área e o prazo, e cadastre 2 ou mais projetos.
    4. Use a busca por texto e o filtro de área. No console, a mensagem do `useMemo` aparece só quando a lista ou os filtros mudam, e não quando você digita no formulário de cadastro.
    5. Recarregue a página (F5). Os projetos continuam na lista.

---

### Questão Prática 3: Dashboard Analítico Assíncrono com Streaming e React Suspense

- **Localização do Arquivo:** `app/dashboard/page.js` (com `loading.js` em `app/dashboard/loading.js`).
- **Conceitos Avaliados:** Server-side Data Fetching, renderização progressiva por Streaming, limites de React Suspense e componentes esqueleto (skeletons).

**Enunciado:** Contexto e Requisitos de Implementação:

Construa a página de Dashboard Analítico Acadêmico que consome e agrega dados de fontes com tempos de resposta substancialmente heterogêneos:

1. **Arquitetura de Busca no Servidor:** A página principal deve ser um Server Component assíncrono que renderiza dois cartões analíticos independentes: o Bloco A (Métricas Rápidas: alunos ativos, turmas, aprovação geral) com resolução simulada rápida de 500ms; e o Bloco B (Relatório Histórico de Evasão), simulando uma consulta demorada com atraso intencional de 3 segundos via Promise.
2. **Streaming e Suspense Boundary:** O Bloco A deve aparecer de forma instantânea para o usuário. O Bloco B deve ser isolado em um elemento `<Suspense fallback={<SkeletonEvasao />}>`, permitindo que a interface seja visualizada em partes à medida que os dados são processados e transmitidos via streaming.
3. **Transição Imediata com loading.js:** Criar o arquivo `loading.js` para fornecer feedback de transição imediata no momento em que a rota `/dashboard` é requisitada.
4. **Exigência de Documentação de IA:** Apresentar no relatório de IA os prompts enviados para gerar a simulação assíncrona e detalhar como confirmou visualmente no navegador que a página não bloqueou a exibição do Bloco A durante a espera do Bloco B.

**Resposta / Entrega:**

- Arquivos implementados:
  - `app/dashboard/page.js`: Server Component `async`. O Bloco A faz `await` das métricas e o Bloco B (`BlocoEvasao`) fica dentro de `<Suspense fallback={<SkeletonEvasao />}>`
  - `app/dashboard/loading.js`: esqueleto geral exibido assim que a rota é requisitada
  - Outros:
    - `app/dashboard/SkeletonEvasao.js`: esqueleto animado do Bloco B
    - `lib/dados-dashboard.js`: `buscarMetricasRapidas()` (500ms) e `buscarRelatorioEvasao()` (3000ms) com `new Promise` e `setTimeout`
    - `app/globals.css`: animação `.skeleton`
    - Ficha de IA: `fichas-ia/QP3.md`
- Observações:
  - A rota fica dinâmica com `await connection()` (de `next/server`), que é a forma indicada nesta versão com `cacheComponents`. No build, `/dashboard` aparece como `◐ (Partial Prerender)`.
  - Tempos medidos na resposta: `loading.js` em 0,06 s, Bloco A em 0,56 s e Bloco B em 3,57 s, todos no mesmo documento (streaming).
  - Passo a passo de teste:
    1. Com `npm run dev` rodando, abra `http://localhost:3000/dashboard`.
    2. Primeiro aparece o esqueleto geral (`loading.js`).
    3. Cerca de 0,5 s depois aparece o Bloco A (métricas), enquanto o skeleton do Bloco B continua animando.
    4. Cerca de 3 s depois a tabela de evasão substitui o skeleton. O horário "Carregado em" de cada bloco mostra a diferença.

---

### Questão Prática 4: Mural de Ouvidoria com Server Actions e Revalidação de Cache

- **Localização do Arquivo:** `app/ouvidoria/page.js` (com Server Action declarada no escopo do servidor).
- **Conceitos Avaliados:** Server Functions/Actions (`"use server"`), processamento de FormData, revalidação com `revalidatePath` e feedback de envio assíncrono.

**Enunciado:** Contexto e Requisitos de Implementação:

Desenvolva a página de Ouvidoria Acadêmica que recebe manifestações dos estudantes e atualiza o mural público em uma única rodada de rede:

1. **Processamento Seguro com Server Action:** Programar uma função assíncrona marcada com a diretiva `"use server"`. A ação deve receber o FormData enviado pelo formulário, e capturar os campos Nome, Tipo de Manifestação (Elogio, Sugestão, Reclamação) e Mensagem. Realizar validação no servidor: rejeitar mensagens com menos de 10 caracteres retornando um objeto estruturado de erro.
2. **Revalidação Imediata do Cache:** Sendo os dados válidos, a Server Action deve persistir a manifestação em um repositório simulado em memória e disparar imediatamente a função `revalidatePath('/ouvidoria')`, garantindo a atualização instantânea do mural.
3. **Feedback de Processamento:** O formulário deve fornecer feedback de carregamento no botão de submissão (desabilitando o botão e alterando o texto para `'Registrando manifestação...'`) enquanto a promessa estiver pendente.
4. **Exigência de Documentação de IA:** Registrar na ficha os prompts utilizados para conceber a Server Action e descrever a estratégia adotada para evitar o recarregamento clássico da página HTML durante o envio.

**Resposta / Entrega:**

- Arquivos implementados:
  - `app/ouvidoria/page.js`: Server Component com o mural público (lido a cada requisição) e o formulário
  - Outros:
    - `app/ouvidoria/actions.js` (`"use server"`): `registrarManifestacao(estadoAnterior, formData)`, que valida os dados, chama `adicionar()` e `revalidatePath('/ouvidoria')`
    - `app/ouvidoria/FormOuvidoria.js` (`"use client"`): `useActionState` com `<form action={...}>`. Enquanto `isPending`, mostra "Registrando manifestação..." com o botão desabilitado
    - `lib/ouvidoria-repo.js`: repositório em memória com `listar()` e `adicionar()`
    - `app/globals.css`: estilos do mural
    - Ficha de IA: `fichas-ia/QP4.md`
- Observações:
  - Em caso de erro, a action devolve `{ ok: false, erro, valores }`. O campo `valores` serve para repreencher o formulário, porque o React 19 limpa o `<form>` depois de cada action. Quando dá certo, ela devolve `{ ok: true }`.
  - O repositório fica em memória, então as manifestações são apagadas quando o servidor reinicia.
  - Passo a passo de teste:
    1. Com `npm run dev` rodando, abra `http://localhost:3000/ouvidoria`.
    2. Preencha o nome, escolha um tipo, escreva "curta" na mensagem e envie. O botão mostra "Registrando manifestação..." e depois aparece o erro "A mensagem deve ter pelo menos 10 caracteres.". Os campos continuam preenchidos.
    3. Escreva uma mensagem com 10 caracteres ou mais e envie. Aparece "Manifestação registrada com sucesso!" e a mensagem entra no mural na hora.
    4. No DevTools (aba Network), aparece só um `POST /ouvidoria` e nenhum recarregamento do documento.

---

### Questão Prática 5: Portal Híbrido com Context API Global e Isolamento de Segurança

- **Localização do Arquivo:** `app/portal/page.js` (com suporte de contexto em `app/providers.js`).
- **Conceitos Avaliados:** Composição híbrida entre Server e Client Components (padrão children), Context API de preferências e proteção contra *environment poisoning* via `server-only`.

**Enunciado:** Contexto e Requisitos de Implementação:

Construa a página inicial do Portal de Comunicados do IFMS unindo segurança no servidor e preferências dinâmicas de acessibilidade no cliente:

1. **Contexto Global de Acessibilidade:** Criar o arquivo `app/providers.js` marcado com `"use client"` contendo um `AcessibilidadeContext`. O contexto deve armazenar o estado de Alto Contraste (ativo/inativo) e Tamanho da Fonte (Normal/Ampliada), oferecendo botões de alternância. O provedor deve encapsular a aplicação através da propriedade `children` para não transformar os componentes filhos em Client Components.
2. **Proteção Estrita contra Vazamento (server-only):** A página `app/portal/page.js` deve ser um Server Component que consulta dados confidenciais de comunicados internos. A função de leitura de dados deve residir em um módulo de serviço protegido obrigatoriamente por `import 'server-only';`, assegurando que o código nunca seja empacotado para o cliente.
3. **Composição de Interface:** A tela deve renderizar no topo a barra de ferramentas de acessibilidade consumindo o contexto e, abaixo, o mural de avisos gerado diretamente no servidor.
4. **Exigência de Documentação de IA:** Documentar os prompts aplicados para resolver o aninhamento de Server Components dentro de Providers e demonstrar como foi comprovada a barreira de segurança imposta pelo pacote `server-only`.

**Resposta / Entrega:**

- Arquivos implementados:
  - `app/providers.js` (`"use client"`): `AcessibilidadeContext`, hook `useAcessibilidade()` e `<Providers>` com `altoContraste` e `fonte` (`'normal'` ou `'ampliada'`)
  - `app/portal/page.js`: Server Component que chama `listarComunicadosInternos()` e mostra o mural
  - Outros:
    - `app/layout.js`: envolve o `{children}` com `<Providers>`
    - `app/portal/BarraAcessibilidade.js` (`"use client"`): consome o contexto e tem os botões de contraste e fonte
    - `lib/comunicados-service.js`: começa com `import 'server-only';` e tem `listarComunicadosInternos()`
    - `app/globals.css`: classes `.alto-contraste` e `.fonte-ampliada`
    - `docs/evidencias/qp5-erro-build-server-only.txt`: saída do build que falhou ao importar o serviço em um Client Component
    - Ficha de IA: `fichas-ia/QP5.md`
- Observações:
  - O `<Providers>` recebe as páginas já renderizadas pela prop `children`, e não por importação. Por isso `app/portal/page.js` continua sendo um Server Component.
  - Passo a passo de teste:
    1. Com `npm run dev` rodando, abra `http://localhost:3000/portal`. No topo fica a barra de acessibilidade e, abaixo, os 3 avisos.
    2. Clique em "Alto contraste: inativo". O fundo fica preto e o texto, claro.
    3. Clique em "Fonte: normal". O texto aumenta e o botão passa a mostrar "Fonte: ampliada".
    4. Para testar a barreira do server-only, importe `@/lib/comunicados-service` dentro de `BarraAcessibilidade.js` e rode `npm run build`. O build falha com `'server-only' cannot be imported from a Client Component module`. Depois desfaça a importação.
