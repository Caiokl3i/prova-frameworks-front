import BarraAcessibilidade from "./BarraAcessibilidade";
import { listarComunicadosInternos } from "@/lib/comunicados-service";

// Server Component: os dados são lidos no servidor e só o HTML chega ao navegador.
export default async function PortalPage() {
  const comunicados = await listarComunicadosInternos();

  return (
    <main className="container">
      <BarraAcessibilidade />
      <h1>Portal de Comunicados do IFMS</h1>
      <section aria-label="Mural de avisos">
        {comunicados.map((aviso) => (
          <article key={aviso.id} className="cartao">
            <h2>{aviso.titulo}</h2>
            <p>{aviso.conteudo}</p>
            <small>{aviso.setor}</small>
          </article>
        ))}
      </section>
    </main>
  );
}
