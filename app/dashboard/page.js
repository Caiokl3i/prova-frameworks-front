import { Suspense } from "react";
import { connection } from "next/server";
import SkeletonEvasao from "./SkeletonEvasao";
import { buscarMetricasRapidas, buscarRelatorioEvasao } from "@/lib/dados-dashboard";

// Bloco B: componente assíncrono separado, isolado no <Suspense>.
async function BlocoEvasao() {
  const relatorio = await buscarRelatorioEvasao();
  return (
    <div className="cartao">
      <h2>Bloco B — Relatório Histórico de Evasão</h2>
      <table className="tabela">
        <thead>
          <tr>
            <th scope="col">Semestre</th>
            <th scope="col">Evasão (%)</th>
          </tr>
        </thead>
        <tbody>
          {relatorio.map((linha) => (
            <tr key={linha.semestre}>
              <td>{linha.semestre}</td>
              <td>{linha.evasao.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="dica">Carregado em {new Date().toLocaleTimeString("pt-BR")}</p>
    </div>
  );
}

export default async function DashboardPage() {
  // Torna a rota dinâmica (renderizada a cada requisição) com Cache Components.
  await connection();

  // Bloco A: aguardado na própria página (500ms).
  const metricas = await buscarMetricasRapidas();

  return (
    <main className="container">
      <h1>Dashboard Analítico Acadêmico</h1>

      <div className="grade-dashboard">
        <div className="cartao">
          <h2>Bloco A — Métricas Rápidas</h2>
          <ul className="metricas">
            <li>
              <span>Alunos ativos</span>
              <strong>{metricas.alunosAtivos}</strong>
            </li>
            <li>
              <span>Turmas</span>
              <strong>{metricas.turmas}</strong>
            </li>
            <li>
              <span>Aprovação geral</span>
              <strong>{metricas.aprovacaoGeral}%</strong>
            </li>
          </ul>
          <p className="dica">Carregado em {new Date().toLocaleTimeString("pt-BR")}</p>
        </div>

        <Suspense fallback={<SkeletonEvasao />}>
          <BlocoEvasao />
        </Suspense>
      </div>
    </main>
  );
}
