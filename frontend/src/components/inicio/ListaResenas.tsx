import Link from "next/link";
import type { Resena } from "@/tipos/resena";
import IconoEstrella from "@/components/ui/IconoEstrella";
import SelectorOrden from "@/components/inicio/SelectorOrden";
import { haceCuanto, iniciales, puntaje } from "@/lib/formato";

export type Orden = "recientes" | "puntuacion";

// Colores de los avatares, como en el lienzo (se van turnando)
const TONOS = ["bg-verde-monte", "bg-terracota-oscura", "bg-carbon-suave"] as const;

type ListaResenasProps = {
  resenas: Resena[];
  localId: string;
  orden: Orden;
};

export default function ListaResenas({ resenas, localId, orden }: ListaResenasProps) {
  // [...resenas] copia la lista: sort cambia el arreglo original y las props no se modifican
  const ordenadas = [...resenas].sort((a, b) =>
    orden === "puntuacion" ? b.puntuacion - a.puntuacion : b.createdAt.localeCompare(a.createdAt)
  );

  return (
    <section aria-labelledby="titulo-resenas" className="flex flex-col gap-3 lg:gap-4">
      <div className="flex items-center justify-between gap-4">
        <h3 id="titulo-resenas" className="font-titulo text-[19px] font-semibold lg:text-xl">
          Reseñas de este local
        </h3>
        {resenas.length > 1 && <SelectorOrden orden={orden} />}
      </div>

      {ordenadas.length === 0 ? (
        <p className="rounded-[18px] border border-dashed border-borde p-6 text-center text-carbon-suave">
          Todavía no hay reseñas para este local. ¡Sé la primera persona en dejar una!
        </p>
      ) : (
        <ul className="flex flex-col gap-3 lg:gap-4">
          {ordenadas.map((resena, indice) => (
            <li key={resena._id} className="flex gap-3 rounded-[18px] border border-crema-oscura bg-superficie p-4 lg:gap-4 lg:px-5 lg:py-[18px]">
              <span
                aria-hidden="true"
                className={`flex size-10 flex-none items-center justify-center rounded-full font-titulo text-sm font-semibold text-crema lg:size-11 lg:text-base ${TONOS[indice % TONOS.length]}`}
              >
                {iniciales(resena.usuario.nombre)}
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <span className="font-bold">{resena.usuario.nombre}</span>
                  <span className="flex items-center gap-1 text-sm font-bold text-verde-monte">
                    <IconoEstrella className="size-[15px]" />
                    <span className="sr-only">Puntuación: </span>
                    {puntaje(resena.puntuacion)}
                  </span>
                  <span className="rounded-full bg-crema px-2.5 py-0.5 text-[13px] text-verde-monte">{resena.plato.nombre}</span>
                  <time dateTime={resena.createdAt} className="ml-auto text-[13px] text-carbon-suave">
                    {haceCuanto(resena.createdAt)}
                  </time>
                </div>
                <p className="text-[15px] leading-normal">{resena.comentario}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Link
        href={`/locales/${localId}`}
        className="flex h-12 items-center justify-center rounded-full border-[1.5px] border-verde-monte px-5 text-[15px] font-bold text-verde-monte hover:bg-crema-oscura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura lg:h-11 lg:self-center"
      >
        Ver más reseñas
      </Link>
    </section>
  );
}