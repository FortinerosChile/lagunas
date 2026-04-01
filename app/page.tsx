"use client";

import { useState } from "react";

export default function Home() {
  const [capex, setCapex] = useState(0);
  const [ventas, setVentas] = useState(0);
  const [resultado, setResultado] = useState<number | null>(null);

  const calcular = () => {
    setResultado(ventas - capex);
  };

  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Calculadora de Proyectos</h1>
      <p>Primera versión web</p>

      <div style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
        <label>
          CAPEX
          <input
            type="number"
            onChange={(e) => setCapex(Number(e.target.value))}
            style={{ display: "block", width: "100%", padding: "8px" }}
          />
        </label>

        <label>
          Ventas
          <input
            type="number"
            onChange={(e) => setVentas(Number(e.target.value))}
            style={{ display: "block", width: "100%", padding: "8px" }}
          />
        </label>

        <button
          onClick={calcular}
          style={{ padding: "12px", cursor: "pointer" }}
        >
          Calcular Margen
        </button>

        {resultado !== null && (
          <h2>Margen: USD {resultado.toLocaleString()}</h2>
        )}
      </div>
    </main>
  );
}
