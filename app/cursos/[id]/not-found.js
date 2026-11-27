import Link from "next/link";

export default function CursoNaoEncontrado() {
  return (
    <div className="cartao alerta">
      <h1>Curso não encontrado</h1>
      <p>O curso informado não existe no catálogo do TADS.</p>
      <Link href="/cursos/1">Voltar para Sistemas Web</Link>
    </div>
  );
}
