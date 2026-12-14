"use client";

import { useId, useState } from "react";

interface ElegirEstrellasProps {
    valorInicial?: number;
}

function formatearDecimal(valor: number): string {
    return Number.isInteger(valor) ? String(valor) : valor.toFixed(1).replace(".", ",");
}

// La misma estrella de IconoEstrella, pero sin color fijo: lo toma de la clase
function Estrella({ className }: { className: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
            <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" />
        </svg>
    );
}

export function ElegirEstrellas({ valorInicial = 0 }: ElegirEstrellasProps) {
    // id único por si hay dos selectores en la misma página
    const idRango = useId();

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

    // Clic en la mitad izquierda = media estrella; en la derecha = estrella entera
    function manejarClicEstrella(e: React.MouseEvent<HTMLButtonElement>, estrella: number) {
        const rect = e.currentTarget.getBoundingClientRect();
        const mitadIzquierda = e.clientX - rect.left < rect.width / 2;
        actualizarValor(mitadIzquierda ? estrella - 0.5 : estrella);
    }

    const sinElegir = puntuacion === 0;
    const textoVisible = sinElegir ? "Sin puntuar" : `${formatearDecimal(puntuacion)} / 5`;

    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-1">
                {/* Estrellas para mouse y pantalla táctil. Con teclado y lector de pantalla
                    se usa el control deslizante de abajo, por eso este grupo va oculto (aria-hidden) */}
                <div aria-hidden="true" className="flex items-center">
                    {[1, 2, 3, 4, 5].map((estrella) => {
                        const llena = puntuacion >= estrella;
                        const media = !llena && puntuacion >= estrella - 0.5;

                        return (
                            <button
                                key={estrella}
                                type="button"
                                tabIndex={-1}
                                onClick={(e) => manejarClicEstrella(e, estrella)}
                                className="relative flex size-11 cursor-pointer items-center justify-center"
                            >
                                {/* Estrella vacía: siempre, tenue */}
                                <Estrella className="size-7 opacity-30" />

                                {/* Estrella pintada: exactamente encima de la vacía.
                                    Si es media, se recorta la mitad derecha con clip-path. */}
                                {(llena || media) && (
                                    <span
                                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                                        style={media ? { clipPath: "inset(0 50% 0 0)" } : undefined}
                                    >
                                        <Estrella className="size-7 text-maiz" />
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                <span className="ml-2 font-titulo text-sm font-semibold">{textoVisible}</span>
            </div>

            <label htmlFor={idRango} className="flex items-center gap-3 text-xs">
                <span>Ajuste preciso (0,5 a 5)</span>
                <input
                    id={idRango}
                    type="range"
                    min={0.5}
                    max={5}
                    step={0.5}
                    value={puntuacion < 0.5 ? 0.5 : puntuacion}
                    aria-valuetext={sinElegir ? "Sin puntuar" : `${formatearDecimal(puntuacion)} de 5 estrellas`}
                    onChange={(e) => actualizarValor(Number(e.target.value))}
                    className="h-11 cursor-pointer accent-maiz"
                />
            </label>

            <input type="hidden" name="puntuacion" value={sinElegir ? "" : puntuacion} />
        </div>
    );
}