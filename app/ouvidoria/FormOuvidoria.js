"use client";

import { useActionState } from "react";
import { registrarManifestacao } from "./actions";

const ESTADO_INICIAL = { ok: null, erro: null, valores: null };

export default function FormOuvidoria() {
  const [estado, formAction, isPending] = useActionState(registrarManifestacao, ESTADO_INICIAL);
  // Em caso de erro, o servidor devolve os valores digitados para repreencher o formulário.
  const valores = estado.valores ?? { nome: "", tipo: "Elogio", mensagem: "" };

  return (
    <form action={formAction} className="cartao formulario">
      <h2>Nova manifestação</h2>

      <label htmlFor="nome">Nome</label>
      <input id="nome" name="nome" type="text" defaultValue={valores.nome} required />

      <label htmlFor="tipo">Tipo de Manifestação</label>
      <select id="tipo" name="tipo" defaultValue={valores.tipo}>
        <option value="Elogio">Elogio</option>
        <option value="Sugestão">Sugestão</option>
        <option value="Reclamação">Reclamação</option>
      </select>

      <label htmlFor="mensagem">Mensagem</label>
      <textarea id="mensagem" name="mensagem" rows={4} defaultValue={valores.mensagem} />

      <button type="submit" className="botao" disabled={isPending}>
        {isPending ? "Registrando manifestação..." : "Enviar manifestação"}
      </button>

      <div aria-live="polite">
        {estado.ok === false && (
          <p role="alert" className="texto-erro">
            {estado.erro}
          </p>
        )}
        {estado.ok === true && <p className="texto-sucesso">Manifestação registrada com sucesso!</p>}
      </div>
    </form>
  );
}
