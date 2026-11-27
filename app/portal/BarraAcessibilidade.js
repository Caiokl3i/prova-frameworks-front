"use client";

import { useAcessibilidade } from "../providers";

export default function BarraAcessibilidade() {
  const { altoContraste, fonte, alternarContraste, alternarFonte } = useAcessibilidade();

  return (
    <div className="barra-acessibilidade" role="toolbar" aria-label="Preferências de acessibilidade">
      <button type="button" className="botao" onClick={alternarContraste} aria-pressed={altoContraste}>
        Alto contraste: {altoContraste ? "ativo" : "inativo"}
      </button>
      <button type="button" className="botao" onClick={alternarFonte} aria-pressed={fonte === "ampliada"}>
        Fonte: {fonte === "ampliada" ? "ampliada" : "normal"}
      </button>
    </div>
  );
}
