"use server";

import { revalidatePath } from "next/cache";
import { adicionar } from "@/lib/ouvidoria-repo";

const TIPOS = ["Elogio", "Sugestão", "Reclamação"];

export async function registrarManifestacao(estadoAnterior, formData) {
  const nome = String(formData.get("nome") ?? "").trim();
  const tipo = String(formData.get("tipo") ?? "");
  const mensagem = String(formData.get("mensagem") ?? "").trim();

  // Valores devolvidos em caso de erro, para o formulário não perder o que
  // foi digitado (o React 19 reseta o <form> depois de cada action).
  const valores = { nome, tipo, mensagem };

  // Validação no servidor
  if (!nome) {
    return { ok: false, erro: "Informe o seu nome.", valores };
  }
  if (!TIPOS.includes(tipo)) {
    return { ok: false, erro: "Selecione um tipo de manifestação válido.", valores };
  }
  if (mensagem.length < 10) {
    return { ok: false, erro: "A mensagem deve ter pelo menos 10 caracteres.", valores };
  }

  adicionar({ nome, tipo, mensagem });
  revalidatePath("/ouvidoria");

  return { ok: true };
}
