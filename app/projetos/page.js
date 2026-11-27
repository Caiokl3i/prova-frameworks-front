"use client";

import { useEffect, useMemo, useState } from "react";

const AREAS = ["Frontend", "Backend", "Mobile", "DevOps"];
const CHAVE_STORAGE = "projetos-integradores-ads";
const FORM_INICIAL = { nome: "", area: "Frontend", prazo: "" };

export default function ProjetosPage() {
  // Estado do formulário controlado
  const [form, setForm] = useState(FORM_INICIAL);
  const [nomeTocado, setNomeTocado] = useState(false);

  // Estado da lista e dos filtros
  const [projetos, setProjetos] = useState([]);
  const [busca, setBusca] = useState("");
  const [filtroArea, setFiltroArea] = useState("Todas");
  const [carregado, setCarregado] = useState(false);

  // useEffect 1: carrega os projetos do localStorage ao montar a página.
  useEffect(() => {
    try {
      const salvos = localStorage.getItem(CHAVE_STORAGE);
      if (salvos) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- sincronização com sistema externo (localStorage) exigida pelo enunciado
        setProjetos(JSON.parse(salvos));
      }
    } catch {
      localStorage.removeItem(CHAVE_STORAGE);
    }
    setCarregado(true);
  }, []);

  // useEffect 2: salva sempre que a lista muda (somente depois de carregar,
  // para não sobrescrever os dados salvos com o array vazio inicial).
  useEffect(() => {
    if (!carregado) return;
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(projetos));
  }, [projetos, carregado]);

  // Validação em tempo real
  const nomeInvalido = form.nome.trim().length < 5;
  const mostrarErroNome = nomeTocado && nomeInvalido;
  const formularioInvalido = nomeInvalido || !form.prazo;

  // Filtragem otimizada: só recalcula quando a lista ou os filtros mudam.
  // Os campos do formulário (form) NÃO entram nas dependências, então digitar
  // no formulário não refaz a filtragem.
  const projetosFiltrados = useMemo(() => {
    console.log("[useMemo] recalculando filtragem de projetos");
    const termo = busca.trim().toLowerCase();
    return projetos.filter((projeto) => {
      const passaTexto = projeto.nome.toLowerCase().includes(termo);
      const passaArea = filtroArea === "Todas" || projeto.area === filtroArea;
      return passaTexto && passaArea;
    });
  }, [projetos, busca, filtroArea]);

  function atualizarCampo(evento) {
    const { name, value } = evento.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  function cadastrar(evento) {
    evento.preventDefault();
    setNomeTocado(true);
    if (formularioInvalido) return;

    const novo = {
      id: crypto.randomUUID(),
      nome: form.nome.trim(),
      area: form.area,
      prazo: form.prazo,
    };
    setProjetos((anteriores) => [...anteriores, novo]);
    setForm(FORM_INICIAL);
    setNomeTocado(false);
  }

  function remover(id) {
    setProjetos((anteriores) => anteriores.filter((projeto) => projeto.id !== id));
  }

  return (
    <main className="container">
      <h1>Painel de Projetos Integradores — ADS</h1>

      <form className="cartao formulario" onSubmit={cadastrar} noValidate>
        <h2>Cadastrar projeto</h2>

        <label htmlFor="nome">Nome do Projeto</label>
        <input
          id="nome"
          name="nome"
          type="text"
          value={form.nome}
          onChange={(e) => {
            setNomeTocado(true);
            atualizarCampo(e);
          }}
          className={mostrarErroNome ? "campo-invalido" : ""}
          aria-invalid={mostrarErroNome ? "true" : "false"}
          aria-describedby={mostrarErroNome ? "erro-nome" : undefined}
          required
        />
        {mostrarErroNome && (
          <p id="erro-nome" role="alert" className="texto-erro">
            O nome do projeto deve ter pelo menos 5 caracteres (atual: {form.nome.trim().length}).
          </p>
        )}

        <label htmlFor="area">Área Temática</label>
        <select id="area" name="area" value={form.area} onChange={atualizarCampo}>
          {AREAS.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>

        <label htmlFor="prazo">Prazo de Conclusão</label>
        <input id="prazo" name="prazo" type="date" value={form.prazo} onChange={atualizarCampo} required />

        <button type="submit" className="botao" disabled={formularioInvalido}>
          Cadastrar
        </button>
      </form>

      <section className="cartao">
        <h2>Projetos cadastrados</h2>

        <div className="filtros">
          <label htmlFor="busca">Buscar por nome</label>
          <input
            id="busca"
            type="search"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Digite para filtrar..."
          />

          <label htmlFor="filtro-area">Filtrar por área</label>
          <select id="filtro-area" value={filtroArea} onChange={(e) => setFiltroArea(e.target.value)}>
            <option value="Todas">Todas</option>
            {AREAS.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <p aria-live="polite">
          Exibindo {projetosFiltrados.length} de {projetos.length} projeto(s).
        </p>

        {projetosFiltrados.length === 0 ? (
          <p>Nenhum projeto encontrado.</p>
        ) : (
          <ul className="lista">
            {projetosFiltrados.map((projeto) => (
              <li key={projeto.id} className="item-lista">
                <span>
                  <strong>{projeto.nome}</strong> — {projeto.area} — prazo: {projeto.prazo}
                </span>
                <button type="button" className="botao botao-secundario" onClick={() => remover(projeto.id)}>
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
