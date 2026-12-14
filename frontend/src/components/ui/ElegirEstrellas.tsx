"use client";

import { useState } from "react";

interface ElegirEstrellasProps {
    valorInicial?: number;
}

function formatearDecimal(valor: number): string {
    return Number.isInteger(valor) ? String(valor) : valor.toFixed(1).replace(".", ",");
}

export function ElegirEstrellas({ valorInicial = 0 }: ElegirEstrellasProps) {
    const [puntuacion, setPuntuacion] = useState<number>(() => {
        if (typeof valorInicial !== "number" || Number.isNaN(valorInicial) || valorInicial <= 0) {
            return 0;
        }
        const acotado = Math.min(5, Math.max(0.5, valorInicial));
        return Math.round(acotado * 2) / 2;
    });

    function actualizarValor(nuevo: number) {
        if (nuevo <= 0) {
            setPuntuacion(0);
            return;
        }
        const acotado = Math.min(5, Math.max(0.5, nuevo));
        setPuntuacion(Math.round(acotado * 2) / 2);
    }

    function manejarClicEstrella(
        e: React.MouseEvent<HTMLButtonElement>,
        estrella: number
    ) {
        if (e.detail === 0) {
            return;
        }
        const rect = e.currentTarget.getBoundingClientRect();
        const mitadIzquierda = e.clientX - rect.left < rect.width / 2;
        actualizarValor(mitadIzquierda ? estrella - 0.5 : estrella);
    }

    const sinElegir = puntuacion === 0;
    const textoVisible = sinElegir ? "Sin puntuar" : `${formatearDecimal(puntuacion)} / 5`;

    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1">
                {[1, 2, 3, 4, 5].map((estrella) => {
                    const llena = puntuacion >= estrella;
                    const media = !llena && puntuacion >= estrella - 0.5;
                    const medioStr = formatearDecimal(estrella - 0.5);
                    const enteroStr = String(estrella);

                    return (
                        <button
                            key={estrella}
                            type="button"
                            tabIndex={-1}
                            aria-label={`Estrella ${enteroStr}: clic izquierda ${medioStr}, derecha ${enteroStr}`}
                            onClick={(e) => manejarClicEstrella(e, estrella)}
                            className="relative flex h-11 w-11 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
                        >
                            <span aria-hidden="true" className="text-2xl leading-none text-borde">
                                ★
                            </span>
                            {(llena || media) && (
                                <span
                                    aria-hidden="true"
                                    style={{ width: llena ? "100%" : "50%" }}
                                    className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden text-2xl leading-none text-terracota-oscura"
                                >
                                    ★
                                </span>
                            )}
                        </button>
                    );
                })}

                <span className="ml-2 font-titulo text-sm font-semibold text-carbon">
                    {textoVisible}
                </span>
            </div>

            <label htmlFor="rango-puntuacion" className="flex items-center gap-3 text-xs text-carbon">
                <span>Ajuste preciso (0,5 a 5)</span>
                <input
                    id="rango-puntuacion"
                    type="range"
                    min={0.5}
                    max={5}
                    step={0.5}
                    value={puntuacion < 0.5 ? 0.5 : puntuacion}
                    onChange={(e) => actualizarValor(Number(e.target.value))}
                    className="h-11 cursor-pointer accent-terracota-oscura"
                />
            </label>

            <input type="hidden" name="puntuacion" value={sinElegir ? "" : puntuacion} />
        </div>
    );
}