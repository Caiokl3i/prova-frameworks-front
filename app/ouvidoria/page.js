import { Suspense } from "react";
import { connection } from "next/server";
import FormOuvidoria from "./FormOuvidoria";
import { listar } from "@/lib/ouvidoria-repo";

// Mural lido do repositório em memória a cada requisição.
async function Mural() {
  await connection();
  const manifestacoes = listar();

  if (manifestacoes.length === 0) {
    return <p>Nenhuma manifestação registrada ainda.</p>;
  }

  return (
    <ul className="lista">
      {manifestacoes.map((m) => (
        <li key={m.id} className="item-mural">
          <span className={`etiqueta etiqueta-${m.tipo === "Elogio" ? "elogio" : m.tipo === "Sugestão" ? "sugestao" : "reclamacao"}`}>
            {m.tipo}
          </span>
          <p>{m.mensagem}</p>
          <small>
            {m.nome} — {new Date(m.criadaEm).toLocaleString("pt-BR")}
          </small>
        </li>
      ))}
    </ul>
  );
}

export default function OuvidoriaPage() {
  return (
    <main className="container">
      <h1>Ouvidoria Acadêmica</h1>
      <FormOuvidoria />
      <section className="cartao">
        <h2>Mural público</h2>
        <Suspense fallback={<p>Carregando mural...</p>}>
          <Mural />
        </Suspense>
      </section>
    </main>
  );
}
