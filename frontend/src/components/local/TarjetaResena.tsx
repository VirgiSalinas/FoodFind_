import type { Resena } from "@/tipos/resena";
import IconoEstrella from "@/components/ui/IconoEstrella";
import { haceCuanto, iniciales } from "@/lib/formato";
import { puntaje } from "@/components/local/formato";

// Colores de los avatares, como en Inicio (se van turnando)
const TONOS = ["bg-verde-monte", "bg-terracota-oscura", "bg-carbon-suave"] as const;

// Misma tarjeta que "Reseñas de este local" en Inicio (T14).
// En mobile el lienzo acomoda distinto: fecha bajo el nombre, puntaje a la derecha y el plato abajo.
export default function TarjetaResena({ resena, indice }: { resena: Resena; indice: number }) {
  return (
    <article className="flex gap-3 rounded-[18px] border border-crema-oscura bg-superficie p-4 lg:gap-4 lg:px-5 lg:py-[18px]">
      <span
        aria-hidden="true"
        className={`flex size-10 flex-none items-center justify-center rounded-full font-titulo text-sm font-semibold text-crema lg:size-11 lg:text-base ${TONOS[indice % TONOS.length]}`}
      >
        {iniciales(resena.usuario.nombre)}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2.5 gap-y-1 @md:flex @md:flex-wrap">
          <h3 className="font-bold">{resena.usuario.nombre}</h3>
          <p className="flex items-center gap-1 text-sm font-bold text-verde-monte">
            <IconoEstrella className="size-[15px]" />
            <span className="sr-only">Puntuación: </span>
            {puntaje(resena.puntuacion)}
          </p>
          <time dateTime={resena.createdAt} className="col-span-2 text-[13px] text-carbon-suave @md:order-last @md:ml-auto">
            {haceCuanto(resena.createdAt)}
          </time>
          <p className="col-span-2 justify-self-start rounded-full bg-crema px-2.5 py-0.5 text-[13px] text-verde-monte">
            <span className="sr-only">Plato: </span>
            {resena.plato.nombre}
          </p>
        </div>
        <p className="text-[15px] leading-normal">{resena.comentario}</p>
      </div>
    </article>
  );
}
