// Catálogo interno de cursos do TADS (dados simulados).
const cursos = [
  {
    id: "1",
    titulo: "Sistemas Web",
    cargaHoraria: 80,
    ementa:
      "Arquitetura cliente-servidor, protocolo HTTP, HTML semântico, CSS, JavaScript no navegador e desenvolvimento de aplicações web com frameworks modernos.",
    preRequisitos: ["Lógica de Programação", "Introdução à Web"],
  },
  {
    id: "2",
    titulo: "Banco de Dados",
    cargaHoraria: 80,
    ementa:
      "Modelagem conceitual e lógica, modelo relacional, normalização, linguagem SQL (DDL e DML), transações e integridade de dados.",
    preRequisitos: ["Lógica de Programação", "Matemática Discreta"],
  },
  {
    id: "3",
    titulo: "Engenharia de Software",
    cargaHoraria: 60,
    ementa:
      "Processos de software, metodologias ágeis, engenharia de requisitos, modelagem UML, testes de software e gestão de configuração.",
    preRequisitos: ["Programação Orientada a Objetos", "Banco de Dados"],
  },
];

export function listarCursos() {
  return cursos;
}

export function buscarCursoPorId(id) {
  return cursos.find((curso) => curso.id === id);
}
