import { notFound } from "next/navigation";
import { buscarCursoPorId, listarCursos } from "@/lib/cursos";

// Pré-gera os 3 cursos do catálogo no build (exigido pelo Cache Components
// para acessar params fora de <Suspense>). IDs fora da lista são renderizados
// sob demanda e caem no notFound().
export async function generateStaticParams() {
  return listarCursos().map((curso) => ({ id: curso.id }));
}

// Server Component assíncrono: params é uma Promise nesta versão do Next.js.
export default async function CursoPage({ params }) {
  const { id } = await params;
  const curso = buscarCursoPorId(id);

  if (!curso) {
    notFound();
  }

  return (
    <article className="cartao">
      <h1>{curso.titulo}</h1>
      <p>
        <strong>Carga horária:</strong> {curso.cargaHoraria} horas
      </p>
      <h2>Ementa</h2>
      <p>{curso.ementa}</p>
      <h2>Pré-requisitos</h2>
      <ul>
        {curso.preRequisitos.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
