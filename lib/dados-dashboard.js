// Simulação de fontes de dados com tempos de resposta diferentes.
function esperar(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Bloco A: resposta rápida (500ms)
export async function buscarMetricasRapidas() {
  await esperar(500);
  return {
    alunosAtivos: 1248,
    turmas: 42,
    aprovacaoGeral: 87.5,
  };
}

// Bloco B: consulta demorada (3 segundos)
export async function buscarRelatorioEvasao() {
  await esperar(3000);
  return [
    { semestre: "2024.1", evasao: 12.4 },
    { semestre: "2024.2", evasao: 10.9 },
    { semestre: "2025.1", evasao: 9.7 },
    { semestre: "2025.2", evasao: 8.3 },
    { semestre: "2026.1", evasao: 7.6 },
  ];
}
