"use client";
import { useState } from "react";

interface ElegirEstrellasProps {
  valorInicial?: number;
}

export function ElegirEstrellas({ valorInicial = 0 }: ElegirEstrellasProps) {
  const [puntuacion, setPuntuacion] = useState<number>(valorInicial);

  function subirMedio() {
    setPuntuacion((actual) => Math.min(5, Math.max(0, actual + 0.5)));
  }

  function bajarMedio() {
    setPuntuacion((actual) => Math.max(0, Math.min(5, actual - 0.5)));
  }

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={bajarMedio}
        aria-label="Restar media estrella"
        className="rounded-full border border-borde bg-superficie px-3 py-1 font-titulo text-sm text-carbon hover:bg-crema-oscura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
      >
        -0.5 estrella
      </button>

      <span className="min-w-12 text-center font-titulo text-sm font-semibold text-carbon">
        {puntuacion}
      </span>

      <button
        type="button"
        onClick={subirMedio}
        aria-label="Sumar media estrella"
        className="rounded-full border border-borde bg-superficie px-3 py-1 font-titulo text-sm text-carbon hover:bg-crema-oscura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
      >
        +0.5 estrella
      </button>

      <input type="hidden" name="puntuacion" value={puntuacion} />
    </div>
  );
}