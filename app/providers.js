"use client";

import { createContext, useContext, useState } from "react";

export const AcessibilidadeContext = createContext(null);

export function useAcessibilidade() {
  const contexto = useContext(AcessibilidadeContext);
  if (!contexto) {
    throw new Error("useAcessibilidade deve ser usado dentro de <Providers>.");
  }
  return contexto;
}

// Recebe {children} já renderizados no servidor: eles continuam sendo
// Server Components, mesmo dentro deste Client Component.
export default function Providers({ children }) {
  const [altoContraste, setAltoContraste] = useState(false);
  const [fonte, setFonte] = useState("normal"); // 'normal' | 'ampliada'

  const alternarContraste = () => setAltoContraste((valor) => !valor);
  const alternarFonte = () => setFonte((valor) => (valor === "normal" ? "ampliada" : "normal"));

  const classes = [altoContraste ? "alto-contraste" : "", fonte === "ampliada" ? "fonte-ampliada" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <AcessibilidadeContext.Provider value={{ altoContraste, fonte, alternarContraste, alternarFonte }}>
      <div className={`app-raiz ${classes}`}>{children}</div>
    </AcessibilidadeContext.Provider>
  );
}
