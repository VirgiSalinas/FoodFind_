import Image from "next/image";
import Link from "next/link";
import type { Categoria } from "@/tipos/categoria";
import type { LocalConPuntaje } from "@/tipos/local";
import IconoEstrella from "@/components/ui/IconoEstrella";
import { textoResenas } from "@/lib/formato";
import { puntaje } from "@/components/local/formato";

type EncabezadoLocalProps = {
  local: LocalConPuntaje;
  categoria?: Categoria; // la primera categoría de los platos del local; undefined si no tiene platos
};

const FOCO = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura";

// Migas de pan, portada, nombre, dirección y promedio del local
export default function EncabezadoLocal({ local, categoria }: EncabezadoLocalProps) {
  return (
    <div className="flex flex-col gap-5 lg:gap-6">
      {/* Migas de pan: solo en desktop. En mobile está la flecha para volver sobre la portada. */}
      <nav aria-label="Ubicación" className="hidden px-20 pt-8 text-[15px] lg:block">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className={`text-terracota-oscura underline hover:text-verde-monte ${FOCO}`}>
              Inicio
            </Link>
          </li>
          {categoria && (
            <li className="flex items-center gap-2">
              <span aria-hidden="true" className="text-carbon-suave">›</span>
              <Link href={`/?categoria=${categoria._id}`} className={`text-terracota-oscura underline hover:text-verde-monte ${FOCO}`}>
                {categoria.nombre}
              </Link>
            </li>
          )}
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-carbon-suave">›</span>
            <span aria-current="page" className="font-semibold">{local.nombre}</span>
          </li>
        </ol>
      </nav>

      {/* Barra de categorías (T13, Gabi): va acá, debajo de las migas de pan */}

      {/* Portada: imagen si el local la tiene; si no, el recuadro del lienzo */}
      <div className="relative flex h-56 flex-col items-center justify-center gap-2 bg-crema-oscura text-carbon-suave sm:h-72 lg:mx-20 lg:h-80 lg:rounded-[28px]">
        {local.portada ? (
          <Image src={local.portada} alt="" fill priority sizes="(min-width: 1024px) 1280px, 100vw" className="object-cover lg:rounded-[28px]" />
        ) : (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-9 lg:size-11">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <circle cx="9" cy="10" r="1.5" />
              <path d="m21 16-5-5-8 8" />
            </svg>
            <span className="text-sm lg:text-base">Portada del local</span>
          </>
        )}

        {/* Mobile: flecha para volver al inicio, sobre la portada */}
        <Link
          href="/"
          aria-label="Volver al inicio"
          className={`absolute left-4 top-4 flex size-11 items-center justify-center rounded-full bg-superficie text-carbon shadow-sm lg:hidden ${FOCO}`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </Link>
      </div>

      <div className="flex flex-col gap-4 px-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:px-20">
        <div className="flex min-w-0 flex-col gap-2 lg:gap-3">
          {categoria && (
            <span className="self-start rounded-full border border-crema-oscura bg-superficie px-3 py-1 text-xs font-bold lg:text-[13px]">
              {categoria.nombre}
            </span>
          )}
          <h1 className="font-titulo text-[28px] font-bold leading-tight text-verde-monte lg:text-[56px]">{local.nombre}</h1>
          <p className="flex items-start gap-1.5 text-sm text-carbon-suave lg:text-base">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-terracota-oscura lg:size-[18px]">
              <path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {local.direccion}
          </p>
        </div>

        {/* Caja verde con el promedio */}
        <div className="flex flex-none items-center gap-3 rounded-2xl bg-verde-monte px-4 py-3 text-crema lg:gap-4 lg:rounded-3xl lg:px-6 lg:py-4">
          <IconoEstrella className="size-5 lg:size-7" />
          {local.promedio !== null ? (
            <p className="flex items-baseline gap-2 lg:flex-col lg:gap-0">
              <span className="font-titulo text-xl font-bold lg:text-[34px] lg:leading-none">
                <span className="sr-only">Puntaje: </span>
                {puntaje(local.promedio)}
              </span>
              <span className="text-sm opacity-85 lg:text-[15px]">Promedio de {textoResenas(local.totalResenas)}</span>
            </p>
          ) : (
            <p className="text-sm lg:text-[15px]">Sin reseñas todavía</p>
          )}
        </div>
      </div>
    </div>
  );
}
