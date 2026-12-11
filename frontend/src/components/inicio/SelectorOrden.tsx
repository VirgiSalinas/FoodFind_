"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Orden } from "@/components/inicio/ListaResenas";

// Cambia ?orden= en la URL; la página (servidor) vuelve a armar la lista ordenada
export default function SelectorOrden({ orden }: { orden: Orden }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function cambiarOrden(evento: React.ChangeEvent<HTMLSelectElement>) {
    const parametros = new URLSearchParams(searchParams);
    parametros.set("orden", evento.target.value);
    router.replace(`${pathname}?${parametros.toString()}`, { scroll: false });
  }

  return (
    <label className="hidden items-center gap-2 text-sm text-carbon-suave lg:flex">
      Ordenar
      <select
        value={orden}
        onChange={cambiarOrden}
        className="h-10 rounded-xl border border-crema-oscura bg-superficie px-3 text-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
      >
        <option value="recientes">Más recientes</option>
        <option value="puntuacion">Mejor puntuadas</option>
      </select>
    </label>
  );
}