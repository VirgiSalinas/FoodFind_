import Image from "next/image";
import Link from "next/link";
import type { LocalConPuntaje, PlatoDestacado } from "@/tipos/local";
import IconoEstrella from "@/components/ui/IconoEstrella";
import { puntaje, textoResenas } from "@/lib/formato";

type LocalDestacadoProps = {
  local: LocalConPuntaje;
  destacado?: PlatoDestacado;   // undefined si el local todavía no tiene reseñas
  children?: React.ReactNode;   // lo que va al pie de la tarjeta (la lista de reseñas)
};

// La tarjeta pone la portada al costado recién desde xl: en lg la columna de 420 px
// le deja poco ancho a la tarjeta, y partida en dos los datos quedaban apretados.
export default function LocalDestacado({ local, destacado, children }: LocalDestacadoProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-crema-oscura bg-superficie lg:rounded-[28px]">
      <div className="xl:grid xl:grid-cols-[2fr_3fr]">
        {/* Portada: imagen si el local la tiene; si no, el recuadro del lienzo */}
        <div className="relative flex h-48 flex-col items-center justify-center gap-2 bg-crema-oscura text-carbon-suave sm:h-56 xl:h-auto xl:min-h-[280px]">
          {local.portada ? (
            <Image src={local.portada} alt="" fill sizes="(min-width: 1280px) 400px, 100vw" className="object-cover" />
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-9 lg:size-11">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <circle cx="9" cy="10" r="1.5" />
                <path d="m21 16-5-5-8 8" />
              </svg>
              <span className="text-sm">Portada del local</span>
            </>
          )}
          {/* Portada arriba (hasta xl): el puntaje va sobre la portada */}
          {local.promedio !== null && (
            <span className="absolute right-3.5 top-3.5 flex items-center gap-1.5 rounded-full bg-verde-monte px-3 py-1.5 text-sm font-bold text-crema xl:hidden">
              <IconoEstrella className="size-[15px]" />
              {puntaje(local.promedio)}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-3.5 p-5 lg:gap-4 lg:px-8 lg:py-7">
          {/* Encabezado apilado: el nombre usa todo el ancho y abajo van puntaje y dirección */}
          <div className="flex flex-col gap-2">
            <h3 className="font-titulo text-[22px] font-bold lg:text-[28px]">
              <Link href={`/locales/${local._id}`} className="hover:text-verde-monte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura">
                {local.nombre}
              </Link>
            </h3>

            {/* flex-wrap: si la píldora y la dirección no entran juntas, la dirección baja entera */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {/* Portada al costado (xl): puntaje y cantidad de reseñas en la píldora verde */}
              {local.promedio !== null && (
                <span className="hidden flex-none items-center gap-2 rounded-full bg-verde-monte px-3.5 py-2 text-crema xl:flex">
                  <IconoEstrella className="size-[18px]" />
                  <span className="font-titulo text-[17px] font-bold">{puntaje(local.promedio)}</span>
                  <span className="text-sm opacity-85">· {textoResenas(local.totalResenas)}</span>
                </span>
              )}
              <span className="flex items-start gap-1.5 text-sm text-carbon-suave lg:text-[15px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-terracota-oscura lg:size-[18px]">
                  <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                <span>{local.direccion}</span>
              </span>
            </div>

            <span className="text-sm text-carbon-suave xl:hidden">
              {local.promedio !== null ? textoResenas(local.totalResenas) : "Sin reseñas todavía"}
            </span>
          </div>

          {destacado && (
            <div className="flex flex-col gap-1.5 rounded-[18px] bg-crema px-4 py-3.5 lg:px-[18px] lg:py-4">
              {/* Fila de arriba: nombre + etiqueta a la izquierda, puntaje a la derecha (baja si no entra) */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-titulo font-semibold">{destacado.plato.nombre}</span>
                  <span className="rounded-full bg-maiz px-2.5 py-0.5 text-xs font-bold">Más elegido</span>
                </div>
                {destacado.promedio !== null && (
                  <span className="ml-auto hidden items-center gap-1 whitespace-nowrap text-sm font-bold text-verde-monte lg:flex">
                    <IconoEstrella className="size-4" />
                    {puntaje(destacado.promedio)} · {destacado.totalResenas}
                  </span>
                )}
              </div>
              {/* La descripción va abajo con todo el ancho */}
              {destacado.plato.descripcion && <p className="text-sm text-carbon-suave">{destacado.plato.descripcion}</p>}
            </div>
          )}
        </div>
      </div>

      {children && <div className="border-t border-crema-oscura px-5 py-6 lg:px-8 lg:pb-8 lg:pt-7">{children}</div>}
    </article>
  );
}