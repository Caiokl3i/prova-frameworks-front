import SidebarCursos from "./SidebarCursos";
import { listarCursos } from "@/lib/cursos";

// Layout aninhado (Server Component): persiste entre as navegações de /cursos/[id].
export default function CursosLayout({ children }) {
  const cursos = listarCursos().map(({ id, titulo }) => ({ id, titulo }));

  return (
    <div className="cursos-layout">
      <SidebarCursos cursos={cursos} />
      <section className="cursos-conteudo">{children}</section>
    </div>
  );
}
