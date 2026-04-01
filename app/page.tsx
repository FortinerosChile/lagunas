"use client";

import { useState } from "react";

export default function Home() {
  const [metros2, setMetros2] = useState(0);
  const [tipo, setTipo] = useState("A");

  const factores: Record<string, number> = {
    A: 1,
    B: 2,
    C: 3,
    D: 4,
  };

  const capex = metros2 * factores[tipo] * 1000;

  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Calculadora de Lagunas</h1>

      <div style={{ display: "grid", gap: "16px", marginTop: "24px" }}>
        <label>
          Tamaño de laguna (m²)
          <input
            type="number"
            value={metros2}
            onChange={(e) => setMetros2(Number(e.target.value))}
            style={{ display: "block", width: "100%", padding: "8px" }}
          />
        </label>

        <label>
          Tipo de laguna
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            style={{ display: "block", width: "100%", padding: "8px" }}
          >
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
          </select>
        </label>

        <h2>CAPEX: USD {capex.toLocaleString()}</h2>
      </div>
    </main>
  );
}
