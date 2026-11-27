# Ficha de Documentação de Uso de IA — Questão Prática 4

**Relatório de Transparência e Auditoria de IA Generativa**

| Campo | Preenchimento |
| --- | --- |
| Identificação da Questão | Questão Prática Nº: [4] — Mural de Ouvidoria com Server Actions e Revalidação de Cache |
| Estudante | Caio Victor Santos Valentim |
| Ferramentas de IA Utilizadas | [ ] ChatGPT [ ] GitHub Copilot [x] Claude [ ] Gemini [x] Outra: Claude Code (agente de programação, aplicativo desktop) |
| Versão / Modelo Específico | Claude Opus 5.5 (`claude-opus-5-5`) executado pelo Claude Code |

---

## 1. Histórico completo de prompts enviados à IA

Um único prompt gerou as 5 questões práticas. A IA leu o `PROVA.md` e os guias da versão instalada em `node_modules/next/dist/docs/` antes de escrever o código.

**Prompt 1 (transcrição literal):**

````text
Estou na pasta de uma prova de Frameworks Front-End. Ela contém apenas o arquivo PROVA.md (o enunciado) e um repositório git. Leia o PROVA.md inteiro antes de começar. Faça somente a Parte II (questões práticas) e não altere a Parte I.

ETAPA 1 – Criar o projeto
- Crie um projeto Next.js 16 com App Router, JavaScript (sem TypeScript), ESLint, sem Tailwind e sem pasta src/. A pasta atual não está vazia, então gere o projeto em uma pasta temporária e mova os arquivos para cá, sem sobrescrever nem apagar o PROVA.md e o .git.
- Instale o pacote server-only.
- Antes de escrever código, leia os guias em node_modules/next/dist/docs/. Esta versão tem mudanças: params é uma Promise e precisa de await. Não use Pages Router, next/router, getServerSideProps nem useFormState.
- A interface deve estar em português, com CSS simples em app/globals.css. Em app/page.js, faça uma página inicial com links para as 5 rotas.

ETAPA 2 – Implementar as questões

QP1 – /cursos/[id]
- lib/cursos.js com os cursos 1 Sistemas Web, 2 Banco de Dados e 3 Engenharia de Software. Cada um tem título, carga horária, ementa e pré-requisitos.
- app/cursos/layout.js (Server Component) renderiza app/cursos/SidebarCursos.js ("use client"). A barra lateral tem <Link prefetch={true}> para os 3 cursos e um botão expandir/recolher com useState. O estado deve se manter ao trocar de curso.
- app/cursos/[id]/page.js: Server Component async com const { id } = await params. Se o curso não existir, chame notFound() de next/navigation. Se existir, mostre título, carga horária, ementa e pré-requisitos.
- app/cursos/[id]/not-found.js com uma mensagem personalizada.

QP2 – /projetos (app/projetos/page.js, "use client")
- Formulário controlado com useState: Nome (mínimo 5 caracteres), Área (select: Frontend, Backend, Mobile, DevOps) e Prazo (input date).
- Validação em tempo real: se o nome tiver menos de 5 caracteres, mostre borda de alerta e aria-invalid="true", com aria-describedby apontando para um <p id="erro-nome" role="alert">. Bloqueie o envio quando o formulário for inválido.
- Lista de projetos com filtro por texto e por área, calculada dentro de useMemo com dependências [projetos, busca, filtroArea]. Os campos do formulário não entram nas dependências.
- Dois useEffect: um carrega e o outro salva no localStorage. Use uma flag de "carregado" para não sobrescrever os dados salvos com um array vazio.

QP3 – /dashboard
- lib/dados-dashboard.js com buscarMetricasRapidas() (500ms: alunos ativos, turmas e aprovação geral) e buscarRelatorioEvasao() (3000ms: evasão por semestre). Use new Promise com setTimeout.
- app/dashboard/page.js: Server Component async. O Bloco A faz await das métricas rápidas. O Bloco B é um componente async separado, dentro de <Suspense fallback={<SkeletonEvasao />}>. O SkeletonEvasao é um esqueleto animado com CSS.
- app/dashboard/loading.js com um esqueleto geral.
- Garanta que a rota seja dinâmica (renderizada a cada requisição) da forma correta nesta versão.

QP4 – /ouvidoria
- lib/ouvidoria-repo.js: repositório em memória com listar() e adicionar().
- app/ouvidoria/actions.js com "use server": action async (estadoAnterior, formData) que lê nome, tipo (Elogio, Sugestão, Reclamação) e mensagem. Se a mensagem tiver menos de 10 caracteres, retorne { ok: false, erro }. Se for válida, chame adicionar(), depois revalidatePath('/ouvidoria') e retorne { ok: true }.
- app/ouvidoria/page.js (Server Component) mostra o mural e renderiza app/ouvidoria/FormOuvidoria.js ("use client"). O formulário usa useActionState do React 19 com <form action={...}>. Enquanto isPending, o botão fica desabilitado com o texto "Registrando manifestação...". Mostre as mensagens de erro e de sucesso.

QP5 – /portal
- app/providers.js com "use client": AcessibilidadeContext, hook useAcessibilidade() e <Providers>, com os estados altoContraste (boolean) e fonte ('normal' | 'ampliada') e as funções de alternância. O provider aplica classes CSS e recebe {children}. Envolva o {children} de app/layout.js com <Providers>.
- lib/comunicados-service.js começando com import 'server-only'; e a função async listarComunicadosInternos() que retorna avisos confidenciais.
- app/portal/page.js (Server Component): no topo, app/portal/BarraAcessibilidade.js ("use client", consome o contexto e tem os botões); abaixo, o mural gerado no servidor.

ETAPA 3 – Validar
- Rode npm run lint e npm run build e corrija os erros.
- Com npm run dev, teste:
  - /cursos/1, /cursos/2 e /cursos/3, e confirme que /cursos/99 retorna 404.
  - Cadastro, filtros e persistência após recarregar em /projetos.
  - Ordem de aparição dos blocos em /dashboard.
  - Envio inválido e envio válido em /ouvidoria.
  - Botões de contraste e fonte em /portal.
- Prova do server-only: importe o serviço temporariamente em um Client Component, rode o build, salve a saída do erro em docs/evidencias/qp5-erro-build-server-only.txt e desfaça a importação.

ETAPA 4 – Documentar
- No PROVA.md, preencha somente a seção "Resposta / Entrega" de cada questão prática: arquivos implementados (incluindo "Outros") e observações com o passo a passo de teste.
- Crie fichas-ia/QP1.md até QP5.md com:
  - Ferramenta e modelo usados.
  - Este prompt transcrito literalmente.
  - Mapeamento de autoria com arquivo e intervalo de linhas.
  - Se houve uso de API legada e como foi corrigido.
  - Como cada requisito foi validado.
- Cada ficha deve responder à "Exigência de Documentação de IA" específica da questão:
  - QP1: captura de params assíncronos e teste do notFound().
  - QP2: atributos ARIA e motivo das dependências do useMemo.
  - QP3: como foi confirmado no navegador que o Bloco A não esperou o Bloco B.
  - QP4: por que o envio não recarrega a página.
  - QP5: aninhamento de Server Components via children e prova do server-only.
- Deixe em branco os campos Estudante e R.A.
- Ao final, mostre um resumo com os arquivos criados e o resultado do build. Não faça commit.
````

**Prompt 2:** não houve.

**Prompt 3 (refinamento/correção):** não houve prompt de correção. Os ajustes listados na seção 3 foram feitos pela própria IA durante a validação pedida na Etapa 3 do Prompt 1.

---

## 2. Mapeamento de autoria no código-fonte

### Blocos gerados integralmente pela IA

| Arquivo | Linhas |
| --- | --- |
| `lib/ouvidoria-repo.js` | 1–18 |
| `app/ouvidoria/actions.js` | 1–32 |
| `app/ouvidoria/FormOuvidoria.js` | 1–44 |
| `app/ouvidoria/page.js` | 1–45 |
| `app/globals.css` | 274–306 (seção QP4: itens do mural e etiquetas por tipo) |

Arquivos compartilhados por todas as questões, também gerados pela IA: `app/page.js` (linhas 1–26, página inicial com links para as 5 rotas) e `app/globals.css` (linhas 1–164, estilos base, página inicial e formulários).

### Blocos gerados por IA e modificados pelo aluno

Nenhum.

### Blocos de autoria 100% exclusiva do estudante

Nenhum.

---

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [x] Sim [ ] Não

A IA **não** usou `useFormState`, que é a API antiga. Usou `useActionState` do React 19, como foi pedido. Mas o teste encontrou **um erro de comportamento** que foi corrigido:

- **Erro:** na primeira versão, depois de um envio inválido (mensagem curta), o campo Nome ficava **vazio**. No React 19, um `<form action={...}>` é resetado automaticamente ao fim de cada action. Por isso o segundo envio era recusado com "Informe o seu nome.".
- **Correção:** quando há erro, a action passou a devolver também os valores digitados (`{ ok: false, erro, valores }`, em `actions.js`, linhas 13–26). O formulário usa esses valores como `defaultValue` (`FormOuvidoria.js`, linhas 10–11, 18, 21 e 28). Depois do reset, os campos voltam preenchidos com o que o usuário tinha digitado. Quando o envio dá certo, os campos são limpos.
- **Ajuste desta versão:** o mural usa `await connection()` dentro de um `<Suspense>` (`page.js`, linhas 7–8 e 39–41) para ser lido a cada requisição. Assim o repositório em memória nunca aparece "congelado" no HTML pré-renderizado no build.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

Antes da validação, `npm run lint` terminou sem erros e `npm run build` (Next.js 16.4.6, Turbopack) terminou com sucesso. Depois o servidor foi iniciado com `npm run dev`. Os testes rodaram em um navegador Chromium automatizado (Playwright) e também com requisições HTTP diretas.

| Requisito | Como foi validado | Resultado |
| --- | --- | --- |
| Action com `"use server"` e FormData | `actions.js` lê `nome`, `tipo` e `mensagem` com `formData.get()` | OK |
| Rejeitar mensagem com menos de 10 caracteres | Enviou "curta" e recebeu "A mensagem deve ter pelo menos 10 caracteres." em um `role="alert"`. Os campos continuaram preenchidos | OK |
| Persistir e chamar `revalidatePath('/ouvidoria')` | Enviou uma mensagem válida, que apareceu no mural logo em seguida, sem recarregar a página | OK |
| Botão durante o envio | Logo depois do clique, o botão estava `disabled` com o texto "Registrando manifestação..." | OK |
| Mensagem de sucesso | Apareceu "Manifestação registrada com sucesso!" | OK |
| Sem recarregar a página | Uma variável marcadora (`window.__marcador`) continuou existindo depois do envio, o que prova que o documento não foi recarregado | OK |

---

## 4. Exigência de Documentação de IA específica desta questão

### Prompt usado para conceber a Server Action

É o trecho do Prompt 1 (seção 1) que diz: *"app/ouvidoria/actions.js com "use server": action async (estadoAnterior, formData) que lê nome, tipo (Elogio, Sugestão, Reclamação) e mensagem. Se a mensagem tiver menos de 10 caracteres, retorne { ok: false, erro }. Se for válida, chame adicionar(), depois revalidatePath('/ouvidoria') e retorne { ok: true }."*

### Estratégia para evitar o recarregamento clássico da página durante o envio

1. **`<form action={formAction}>` com uma Server Action.** O `formAction` vem do `useActionState(registrarManifestacao, ESTADO_INICIAL)`. Quando o `action` de um formulário recebe uma **função** em vez de uma URL, o React intercepta o envio. O navegador não faz o POST tradicional que trocaria o documento. O React chama a Server Action por `fetch`, enviando o FormData.
2. **Tudo em uma única ida e volta na rede.** A action grava no repositório, chama `revalidatePath('/ouvidoria')` e retorna `{ ok: true }`. Como a revalidação acontece dentro da action, a resposta do servidor já traz o **novo conteúdo do mural**, e o React o atualiza na tela, sem uma segunda requisição.
3. **Feedback enquanto espera.** O `isPending` do `useActionState` desabilita o botão e troca o texto para "Registrando manifestação...".
4. **Melhoria progressiva:** se o JavaScript ainda não tiver carregado, o mesmo formulário funciona como um POST comum para a Server Action.

**Como foi comprovado:** antes de enviar, o teste criou uma variável `window.__marcador`. Depois do envio, ela ainda existia, e um recarregamento completo apagaria essa variável. No terminal do `next dev` apareceu apenas `POST /ouvidoria 200` com `ƒ registrarManifestacao(...)`, e o mural foi atualizado na mesma tela.
