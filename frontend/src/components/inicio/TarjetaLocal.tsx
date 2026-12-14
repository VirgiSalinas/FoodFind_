import Link from "next/link";
import type { LocalConPuntaje } from "@/tipos/local";
import IconoEstrella from "@/components/ui/IconoEstrella";
import { puntaje, textoResenas } from "@/lib/formato";

// Tarjeta chica de "Más locales de…": toda la tarjeta es un link al Detalle
export default function TarjetaLocal({ local }: { local: LocalConPuntaje }) {
  return (
    <Link
      href={`/locales/${local._id}`}
      className="flex items-center gap-3.5 rounded-[20px] border border-crema-oscura bg-superficie p-3.5 hover:border-borde focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
    >
      <span aria-hidden="true" className="size-[72px] flex-none rounded-[14px] bg-crema-oscura" />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="font-titulo font-semibold">{local.nombre}</span>
        <span className="text-sm text-carbon-suave">{local.direccion}</span>
        {local.promedio !== null ? (
          <span className="flex items-center gap-1 text-sm font-bold text-verde-monte">
            <IconoEstrella className="size-4" />
            {puntaje(local.promedio)} · {textoResenas(local.totalResenas)}
          </span>
        ) : (
          <span className="text-sm text-carbon-suave">Sin reseñas todavía</span>
        )}
      </span>
    </Link>
  );
}