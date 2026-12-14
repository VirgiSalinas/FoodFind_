import type { Categoria } from "@/tipos/categoria";
import type { Puntaje } from "@/tipos/local";
import type { Plato } from "@/tipos/plato";
import IconoEstrella from "@/components/ui/IconoEstrella";
import IconoCategoria from "@/components/inicio/IconoCategoria";
import { precio } from "@/components/local/formato";
import { puntaje, textoResenas } from "@/lib/formato";

type PlatoConPuntaje = Plato & Puntaje;

type ListaPlatosProps = {
  platos: PlatoConPuntaje[]; // ya vienen ordenados por puntaje
  masElegidoId?: string;     // el plato con más reseñas lleva la etiqueta "Más elegido"
  categorias: Categoria[];   // para poner el ícono de la categoría de cada plato
};

const FOCO = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura";

export default function ListaPlatos({ platos, masElegidoId, categorias }: ListaPlatosProps) {
  // Ícono de la categoría de un plato a partir de su id
  const iconoDe = (categoriaId: string) =>
    categorias.find((categoria) => categoria._id === categoriaId)?.icono;
  
  return (
    <section aria-labelledby="titulo-platos" className="flex flex-col gap-3 lg:gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="titulo-platos" className="font-titulo text-xl font-semibold text-verde-monte lg:text-[28px]">
          Platos
        </h2>
        {platos.length > 1 && <p className="hidden text-[15px] text-carbon-suave lg:block">Ordenados por puntaje</p>}
      </div>

      {platos.length === 0 ? (
        <p className="rounded-[18px] border border-dashed border-borde p-6 text-center text-carbon-suave">
          Este local todavía no cargó sus platos.
        </p>
      ) : (
        // @container: cada tarjeta se acomoda según el ancho de la lista, no el de la pantalla.
        // Entre 1024 y ~1200 px la columna de platos es angosta (al lado va la de 420 px) y la tarjeta
        // usa el diseño de mobile; @2xl: (672 px de lista) pasa a la fila del lienzo desktop.
        <ul className="@container flex flex-col gap-3">
          {platos.map((plato) => {
            const masElegido = plato._id === masElegidoId;
            return (
              <li
                key={plato._id}
                className={`grid grid-cols-[56px_minmax(0,1fr)] gap-x-3 gap-y-3 rounded-[18px] border bg-superficie p-3.5 @2xl:grid-cols-[64px_minmax(0,1fr)_auto] @2xl:items-center @2xl:gap-x-4 lg:rounded-[20px] lg:p-5 ${masElegido ? "border-borde" : "border-crema-oscura"}`}
              >
                {/* El Backend no guarda fotos de platos: en el recuadro va el ícono de su categoría */}
                <span aria-hidden="true" className="flex size-14 items-center justify-center rounded-[14px] bg-crema-oscura text-terracota-oscura @2xl:size-16">
                  <IconoCategoria icono={iconoDe(plato.categoria)} className="size-7 @2xl:size-8" />
                </span>

                <div className="flex min-w-0 flex-col gap-1">
                  <div className="flex flex-col items-start gap-1 @2xl:flex-row @2xl:flex-wrap @2xl:items-center @2xl:gap-2">
                    <h3 className="font-titulo font-semibold lg:text-[17px]">{plato.nombre}</h3>
                    {masElegido && <span className="rounded-full bg-maiz px-2.5 py-0.5 text-xs font-bold">Más elegido</span>}
                  </div>
                  {plato.descripcion && <p className="text-sm text-carbon-suave lg:text-[15px]">{plato.descripcion}</p>}
                </div>

                {/* Puntaje, precio y Reseñar. En mobile ocupan toda la fila de abajo. */}
                <div className="col-span-2 flex items-center gap-3 @2xl:col-span-1 @2xl:gap-5">
                  {plato.promedio !== null ? (
                    <p className="flex items-center gap-1.5 @2xl:flex-col @2xl:items-end @2xl:gap-0">
                      <span className="flex items-center gap-1 font-titulo font-semibold text-verde-monte lg:text-lg">
                        <IconoEstrella className="size-4" />
                        <span className="sr-only">Puntaje: </span>
                        {puntaje(plato.promedio)}
                      </span>
                      <span className="whitespace-nowrap text-[13px] text-carbon-suave">{textoResenas(plato.totalResenas)}</span>
                    </p>
                  ) : (
                    <p className="text-[13px] text-carbon-suave">Sin reseñas</p>
                  )}
                  <p className="ml-auto whitespace-nowrap font-titulo font-semibold @2xl:ml-0 lg:text-lg">{precio(plato.precio)}</p>
                  <a
                    href={`#resenar-${plato._id}`} className={`hidden h-11 items-center justify-center rounded-full border-[1.5px] border-verde-monte px-5 text-[15px] font-semibold text-verde-monte hover:bg-crema-oscura @2xl:inline-flex ${FOCO}`}
                  >
                    Reseñar<span className="sr-only"> {plato.nombre}</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
