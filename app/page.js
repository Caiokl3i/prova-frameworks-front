import Link from "next/link";

const rotas = [
  { href: "/cursos/1", titulo: "QP1 — Catálogo Acadêmico", descricao: "Layouts aninhados, rota dinâmica [id], notFound() e Link com prefetch." },
  { href: "/projetos", titulo: "QP2 — Gestão de Projetos", descricao: "Client Component com useState, useEffect, useMemo e validação acessível." },
  { href: "/dashboard", titulo: "QP3 — Dashboard Analítico", descricao: "Server Component assíncrono com streaming, Suspense e loading.js." },
  { href: "/ouvidoria", titulo: "QP4 — Mural de Ouvidoria", descricao: "Server Action com FormData, validação no servidor e revalidatePath." },
  { href: "/portal", titulo: "QP5 — Portal de Comunicados", descricao: "Context API de acessibilidade e serviço protegido com server-only." },
];

export default function Home() {
  return (
    <main className="container">
      <h1>Avaliação Teórico-Prática — Frameworks Front-End</h1>
      <p>IFMS Campus Três Lagoas — Tecnologia em Análise e Desenvolvimento de Sistemas.</p>
      <ul className="lista-rotas">
        {rotas.map((rota) => (
          <li key={rota.href} className="cartao">
            <Link href={rota.href}>{rota.titulo}</Link>
            <p>{rota.descricao}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
