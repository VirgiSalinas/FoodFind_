import Link from "next/link";
import type { Paginado } from "@/tipos/paginacion";
import type { Plato } from "@/tipos/plato";
import type { Resena } from "@/tipos/resena";
import TarjetaResena from "@/components/local/TarjetaResena";
import SelectorOrdenResenas from "@/components/local/SelectorOrdenResenas";
import Paginacion from "@/components/local/Paginacion";
import { linkResenas, type FiltrosResenas } from "@/components/local/formato";

type ResenasDelLocalProps = {
  localId: string;
  platos: Pick<Plato, "_id" | "nombre">[]; // para los filtros por plato
  resenas: Paginado<Resena>;
  filtros: FiltrosResenas;
};

const FOCO = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura";

export default function ResenasDelLocal({ localId, platos, resenas, filtros }: ResenasDelLocalProps) {
  // El Backend las manda de la más nueva a la más vieja; "Mejor puntuadas" reordena la página que se ve.
  // [...] copia la lista: sort cambia el arreglo original
  const lista =
    filtros.orden === "puntuacion" ? [...resenas.datos].sort((a, b) => b.puntuacion - a.puntuacion) : resenas.datos;

  // Filtros por plato: "Todos los platos" + uno por plato. Al cambiar de filtro se vuelve a la página 1.
  const opciones = [{ _id: undefined, nombre: "Todos los platos" }, ...platos];

  return (
    <section
      id="resenas"
      aria-labelledby="titulo-resenas"
      className="flex scroll-mt-6 flex-col gap-4 lg:gap-5 lg:rounded-[28px] lg:border lg:border-crema-oscura lg:bg-superficie lg:p-8"
    >
      {/* flex-wrap: si el título y el selector no entran juntos (columna angosta en 1024 px), el selector baja */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h2 id="titulo-resenas" className="font-titulo text-xl font-semibold text-verde-monte lg:text-[26px] lg:text-carbon">
          <span className="lg:hidden">Reseñas</span>
          <span className="hidden lg:inline">Reseñas de la comunidad</span>
        </h2>
        {resenas.total > 1 && <SelectorOrdenResenas localId={localId} filtros={filtros} />}
      </div>

      {platos.length > 1 && (
        // En mobile los filtros se deslizan de costado
        <nav aria-label="Filtrar reseñas por plato" className="-mx-5 overflow-x-auto px-5 lg:mx-0 lg:px-0">
          <ul className="flex w-max gap-2 pb-1 lg:w-auto lg:flex-wrap">
            {opciones.map((opcion) => {
              const activo = opcion._id === filtros.plato;
              return (
                <li key={opcion._id ?? "todos"}>
                  <Link
                    href={linkResenas(localId, { ...filtros, plato: opcion._id, pagina: 1 })}
                    scroll={false}
                    aria-current={activo ? "true" : undefined}
                    className={`flex h-10 items-center whitespace-nowrap rounded-full border px-4 text-sm ${FOCO} ${
                      activo
                        ? "border-verde-monte bg-verde-monte font-bold text-crema"
                        : "border-borde bg-superficie hover:bg-crema-oscura"
                    }`}
                  >
                    {opcion.nombre}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {lista.length === 0 ? (
        <p className="rounded-[18px] border border-dashed border-borde p-6 text-center text-carbon-suave">
          {filtros.plato
            ? "Todavía no hay reseñas de este plato."
            : "Todavía no hay reseñas para este local. ¡Sé la primera persona en dejar una!"}
        </p>
      ) : (
        // @container: la tarjeta se acomoda según el ancho de la lista (ver TarjetaResena)
        <ul className="@container flex flex-col gap-3 lg:gap-4">
          {lista.map((resena, indice) => (
            <li key={resena._id}>
              <TarjetaResena resena={resena} indice={indice} />
            </li>
          ))}
        </ul>
      )}

      <Paginacion localId={localId} filtros={filtros} totalPaginas={resenas.totalPaginas} />
    </section>
  );
}
