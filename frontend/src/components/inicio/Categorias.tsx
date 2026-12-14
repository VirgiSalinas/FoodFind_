"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Categoria } from "@/tipos/categoria";
import IconoCategoria from "@/components/inicio/IconoCategoria";

export interface CategoriaConConteo extends Categoria {
    cantidadLocales?: number;
}

interface CategoriasProps {
    categorias: CategoriaConConteo[];
    categoriaActivaId: string;
}

export function Categorias({ categorias, categoriaActivaId }: CategoriasProps) {
    const [puedeRetroceder, setPuedeRetroceder] = useState(false);
    const [puedeAvanzar, setPuedeAvanzar] = useState(true);
    const contenedorRef = useRef<HTMLDivElement | null>(null);

    const actualizarBotonesScroll = () => {
        const el = contenedorRef.current;
        if (!el) return;
        setPuedeRetroceder(el.scrollLeft > 4);
        setPuedeAvanzar(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };

    const desplazar = (direccion: -1 | 1) => {
        const el = contenedorRef.current;
        if (!el) return;
        el.scrollBy({ left: direccion * 220, behavior: "smooth" });
    };

    return (
        <section aria-label="Categorías" className="px-5 py-4 md:px-20 md:py-6">
            <div className="mx-auto max-w-6xl">
                {/* Mobile: fila horizontal con flechas y sin scrollbar visible */}
                <div className="flex items-center gap-2 md:hidden">
                    <button
                        type="button"
                        onClick={() => desplazar(-1)}
                        disabled={!puedeRetroceder}
                        aria-label="Ver categorías anteriores"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-borde bg-superficie text-carbon transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        ‹
                    </button>

                    <div
                        ref={contenedorRef}
                        onScroll={actualizarBotonesScroll}
                        className="flex flex-1 gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                    >
                        {categorias.map((categoria) => {
                            const esActiva = categoria._id === categoriaActivaId;
                            return (
                                <Link
                                    key={categoria._id}
                                    href={`/?categoria=${categoria._id}`}
                                    scroll={false}
                                    aria-current={esActiva ? "page" : undefined}
                                    className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2.5 text-left font-titulo …                                            ? "border-verde-monte bg-verde-monte text-superficie"
                                            : "border-[#E2D7C3] bg-superficie text-carbon hover:border-borde"
                                        }`}
                                >
                                    <IconoCategoria icono={categoria.icono} className="size-5 shrink-0" />
                                    <span>{categoria.nombre}</span>
                                    {typeof categoria.cantidadLocales === "number" && (
                                        <span
                                            className={`ml-2 text-xs font-normal ${esActiva ? "text-crema" : "text-carbon-suave"
                                                }`}
                                        >
                                            {categoria.cantidadLocales} locales
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <button
                        type="button"
                        onClick={() => desplazar(1)}
                        disabled={!puedeAvanzar}
                        aria-label="Ver más categorías"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-borde bg-superficie text-carbon transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        ›
                    </button>
                </div>

                {/* Desktop: 4 tarjetas en fila */}
                <div className="hidden grid-cols-4 gap-4 md:grid">
                    {categorias.map((categoria) => {
                        const esActiva = categoria._id === categoriaActivaId;
                        return (
                            <Link
                                key={categoria._id}
                                href={`/?categoria=${categoria._id}`}
                                scroll={false}
                                aria-current={esActiva ? "page" : undefined}
                                className={`flex flex-col items-start justify-between rounded-2xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura ${esActiva
                                    ? "border-verde-monte bg-verde-monte text-superficie"
                                    : "border-[#E2D7C3] bg-superficie text-carbon hover:border-verde-monte"
                                    }`}
                            >
                                <IconoCategoria
                                    icono={categoria.icono}
                                    className={`mb-3 size-9 ${esActiva ? "text-crema" : "text-terracota-oscura"}`}
                                />
                                <span className="font-titulo text-lg font-semibold">
                                    {categoria.nombre}
                                </span>
                                {typeof categoria.cantidadLocales === "number" && (
                                    <span
                                        className={`mt-2 text-sm ${esActiva ? "text-crema" : "text-carbon-suave"
                                            }`}
                                    >
                                        {categoria.cantidadLocales} locales
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}