# Ficha de Documentação de Uso de IA — Questão Prática 1

**Relatório de Transparência e Auditoria de IA Generativa**

| Campo | Preenchimento |
| --- | --- |
| Identificação da Questão | Questão Prática Nº: [1] — Catálogo Acadêmico com Layouts Aninhados e Prefetching |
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
| `lib/cursos.js` | 1–35 |
| `app/cursos/layout.js` | 1–14 |
| `app/cursos/SidebarCursos.js` | 1–37 |
| `app/cursos/page.js` | 1–8 |
| `app/cursos/[id]/page.js` | 1–36 |
| `app/cursos/[id]/not-found.js` | 1–11 |
| `app/globals.css` | 165–211 (seção QP1: Cursos) |

Arquivos compartilhados por todas as questões, também gerados pela IA: `app/page.js` (linhas 1–26, página inicial com links para as 5 rotas) e `app/globals.css` (linhas 1–164, estilos base, página inicial e formulários).

### Blocos gerados por IA e modificados pelo aluno

Nenhum.

### Blocos de autoria 100% exclusiva do estudante

Nenhum.

---

## 3. Auditoria e justificativa técnica do estudante

**A IA cometeu erros de compilação ou sugeriu APIs legadas (ex.: Pages Router em vez de App Router)?** [ ] Sim [x] Não

A IA não usou Pages Router, `next/router` nem `getServerSideProps`. Ela também não leu `params` de forma síncrona. Fez um ajuste por causa desta versão:

- O projeto gerado pelo `create-next-app` vem com `cacheComponents: true` em `next.config.mjs`. O guia `dynamic-routes.md` (seção "With Cache Components") explica que, com essa opção, quem acessa `params` com `await` direto na página, fora de `<Suspense>`, precisa de `generateStaticParams`. Por isso a página exporta `generateStaticParams()` com os IDs 1, 2 e 3 (linhas 7–9). IDs que não estão nessa lista continuam sendo renderizados sob demanda e chegam ao `notFound()`.

**Como você validou que a solução gerada atende com rigor técnico aos requisitos do enunciado?**

Antes da validação, `npm run lint` terminou sem erros e `npm run build` (Next.js 16.4.6, Turbopack) terminou com sucesso. Depois o servidor foi iniciado com `npm run dev`. Os testes rodaram em um navegador Chromium automatizado (Playwright) e também com requisições HTTP diretas.

| Requisito | Como foi validado | Resultado |
| --- | --- | --- |
| Layout com barra lateral e 3 cursos | Abriu `/cursos/1` e conferiu os 3 links na `<aside>` | OK |
| Botão expandir/recolher com `useState` | Clicou em "« Recolher": a classe mudou para `sidebar-recolhida` | OK |
| Estado mantido ao trocar de curso | Com a barra recolhida, clicou no link do curso 3. O `<h1>` mudou para "Engenharia de Software" e a barra continuou `sidebar-recolhida` | OK |
| Server Component async com `await params` | `/cursos/1`, `/cursos/2` e `/cursos/3` retornaram HTTP 200 com o título correto no `<h1>` | OK |
| Título, carga horária, ementa e pré-requisitos | Conferido no HTML de `/cursos/2` (Banco de Dados) | OK |
| `notFound()` para ID inexistente | `/cursos/99` retornou HTTP **404** com a mensagem "Curso não encontrado" | OK |
| `<Link prefetch={true}>` | Conferido em `SidebarCursos.js`, linha 26. A troca de curso aconteceu sem recarregar a página (o estado da barra lateral foi mantido) | OK |

---

## 4. Exigência de Documentação de IA específica desta questão

### Prompt usado para gerar a captura de parâmetros assíncronos

É o trecho do Prompt 1 (seção 1) que diz: *"app/cursos/[id]/page.js: Server Component async com const { id } = await params. Se o curso não existir, chame notFound() de next/navigation."*

Nesta versão do Next.js, `params` é uma **Promise**. Por isso a página é uma função `async` e lê o valor com `await` (`app/cursos/[id]/page.js`, linha 13):

```js
export default async function CursoPage({ params }) {
  const { id } = await params;
  const curso = buscarCursoPorId(id);
  if (!curso) {
    notFound();
  }
  ...
}
```

### Como foi verificado o disparo do `notFound()`

1. Com `npm run dev` rodando, foi feita uma requisição a `http://localhost:3477/cursos/99`. A resposta veio com status **HTTP 404**.
2. O HTML da resposta mostrou a página personalizada `app/cursos/[id]/not-found.js`, com o título "Curso não encontrado" e um link para voltar.
3. A página de erro apareceu **dentro do layout de `/cursos`**, com a barra lateral visível. Isso mostra que o `not-found.js` do segmento foi usado, e não o 404 global.
4. No terminal do `next dev` apareceu o registro `NEXT_HTTP_ERROR_FALLBACK;404`, que é o erro que o `notFound()` lança.

**Para repetir à mão:** rode `npm run dev`, abra `http://localhost:3000/cursos/99` e veja a mensagem. No DevTools, aba Network, o documento deve aparecer com status 404.
