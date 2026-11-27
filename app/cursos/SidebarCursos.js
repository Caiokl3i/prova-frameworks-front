"use client";

import { useState } from "react";
import Link from "next/link";

export default function SidebarCursos({ cursos }) {
  // Estado local do layout: não é perdido ao trocar de curso.
  const [expandida, setExpandida] = useState(true);

  return (
    <aside className={`sidebar ${expandida ? "sidebar-expandida" : "sidebar-recolhida"}`}>
      <button
        type="button"
        className="botao"
        onClick={() => setExpandida((valor) => !valor)}
        aria-expanded={expandida}
        aria-controls="menu-cursos"
      >
        {expandida ? "« Recolher" : "»"}
      </button>

      <nav id="menu-cursos" aria-label="Cursos do catálogo">
        <ul>
          {cursos.map((curso) => (
            <li key={curso.id}>
              <Link href={`/cursos/${curso.id}`} prefetch={true} title={curso.titulo}>
                {expandida ? `${curso.id}. ${curso.titulo}` : curso.id}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {expandida && <p className="dica">Modo: expandido</p>}
    </aside>
  );
}
