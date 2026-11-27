// Repositório simulado em memória (reinicia quando o servidor reinicia).
const manifestacoes = [];

export function listar() {
  return [...manifestacoes].reverse();
}

export function adicionar({ nome, tipo, mensagem }) {
  const nova = {
    id: crypto.randomUUID(),
    nome,
    tipo,
    mensagem,
    criadaEm: new Date().toISOString(),
  };
  manifestacoes.push(nova);
  return nova;
}
