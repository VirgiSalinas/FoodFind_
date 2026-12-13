"use client";

import { useRouter } from "next/navigation";
import { linkResenas, type FiltrosResenas, type OrdenResenas } from "@/components/local/formato";

type SelectorOrdenResenasProps = {
  localId: string;
  filtros: FiltrosResenas;
};

// Cambia ?orden= en la URL y vuelve a la página 1; la página (servidor) arma la lista de nuevo
export default function SelectorOrdenResenas({ localId, filtros }: SelectorOrdenResenasProps) {
  const router = useRouter();

  function cambiarOrden(evento: React.ChangeEvent<HTMLSelectElement>) {
    const orden = evento.target.value as OrdenResenas;
    router.replace(linkResenas(localId, { ...filtros, orden, pagina: 1 }), { scroll: false });
  }

  return (
    <label className="flex items-center gap-2 text-sm text-carbon-suave">
      {/* En mobile el lienzo no muestra la palabra: el select se nombra con aria-label */}
      <span aria-hidden="true" className="hidden sm:inline">Ordenar</span>
      <select
        aria-label="Ordenar reseñas"
        value={filtros.orden}
        onChange={cambiarOrden}
        className="h-10 rounded-xl border border-crema-oscura bg-superficie px-3 text-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
      >
        <option value="recientes">Más recientes</option>
        <option value="puntuacion">Mejor puntuadas</option>
      </select>
    </label>
  );
}
