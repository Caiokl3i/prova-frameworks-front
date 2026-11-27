import "server-only";

// Dados confidenciais: este módulo nunca pode ser empacotado para o cliente.
// Se um Client Component importar este arquivo, o build falha.
const TOKEN_INTERNO = "token-interno-ifms-nao-expor";

export async function listarComunicadosInternos() {
  // Simula uma consulta autenticada a um sistema interno.
  void TOKEN_INTERNO;
  return [
    {
      id: 1,
      titulo: "Calendário de rematrícula 2027.1",
      conteudo: "A rematrícula dos cursos superiores ocorrerá de 01/12 a 12/12 pelo SUAP.",
      setor: "Secretaria Acadêmica",
    },
    {
      id: 2,
      titulo: "Manutenção dos laboratórios",
      conteudo: "Os laboratórios de informática 1 e 2 ficarão fechados no dia 05/12 para manutenção.",
      setor: "Coordenação de TI",
    },
    {
      id: 3,
      titulo: "Banca dos Projetos Integradores",
      conteudo: "As apresentações dos Projetos Integradores do TADS acontecem na semana de 08/12.",
      setor: "Coordenação do TADS",
    },
  ];
}
