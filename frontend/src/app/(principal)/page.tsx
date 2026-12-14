import LocalDestacado from "@/components/inicio/LocalDestacado";
import ListaResenas, { type Orden } from "@/components/inicio/ListaResenas";
import TarjetaLocal from "@/components/inicio/TarjetaLocal";
import { Hero } from "@/components/inicio/Hero";
import { Categorias } from "@/components/inicio/Categorias";
import FormularioResena from "@/components/inicio/FormularioResena";
import type { PlatoDestacado } from "@/tipos/local";
import type { Resena } from "@/tipos/resena";
import {
  pedirCantidadDeLocales,
  pedirCategorias,
  pedirDestacado,
  pedirLocales,
  pedirLocalesConPuntaje,
  pedirPlatos,
  pedirResenas,
} from "./datos-inicio";

// Inicio (T14 + T18): los datos se piden al Backend en el servidor.
// Si el Backend falla, se ve la página de error de KARU (app/error.tsx).
export default async function Inicio({ searchParams }: PageProps<"/">) {
  const { categoria: categoriaId, orden } = await searchParams;
  const ordenResenas: Orden = orden === "puntuacion" ? "puntuacion" : "recientes";

  // Lo que no depende de la categoría elegida sale todo a la vez
  const [categorias, todosLosLocales, platos] = await Promise.all([pedirCategorias(), pedirLocales(), pedirPlatos()]);

  // Categoría elegida en la URL (?categoria=<id>); si no hay o no existe, la primera
  const categoria = categorias.find((c) => c._id === categoriaId) ?? categorias[0];

  // Base vacía: todavía no hay nada para mostrar
  if (!categoria) {
    return (
      <div className="flex flex-col">
        <Hero />
        <p className="mx-5 mb-16 rounded-3xl border border-dashed border-borde p-10 text-center text-carbon-suave lg:mx-20">
          Todavía no hay locales cargados.
        </p>
      </div>
    );
  }

  const [[principal, ...otros], categoriasConCantidad] = await Promise.all([
    pedirLocalesConPuntaje(categoria._id),
    pedirCantidadDeLocales(categorias),
  ]);

  // Destacado y reseñas solo del local principal
  let destacado: PlatoDestacado | undefined;
  let resenas: Resena[] = [];
  if (principal) {
    [destacado, resenas] = await Promise.all([pedirDestacado(principal._id, categoria._id), pedirResenas(principal._id)]);
  }

  return (
    <div className="flex flex-col">
      <Hero/>
      <Categorias categorias={categoriasConCantidad} categoriaActivaId={categoria._id} />

      <div className="grid gap-8 px-5 pb-16 pt-2 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:px-20">
        <section aria-labelledby="titulo-categoria" className="flex flex-col gap-4 lg:gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="titulo-categoria" className="font-titulo text-2xl font-semibold text-verde-monte lg:text-[30px]">
              {categoria.nombre}
            </h2>
            <p className="text-sm text-carbon-suave lg:text-[15px]">Locales mejor puntuados y platos más elegidos</p>
          </div>

          {principal ? (
            <LocalDestacado local={principal} destacado={destacado}>
              <ListaResenas resenas={resenas} localId={principal._id} orden={ordenResenas} />
            </LocalDestacado>
          ) : (
            <p className="rounded-3xl border border-dashed border-borde p-10 text-center text-carbon-suave">
              Todavía no hay locales en esta categoría.
            </p>
          )}

          {otros.length > 0 && (
            <section aria-labelledby="titulo-mas-locales" className="flex flex-col gap-3">
              <h3 id="titulo-mas-locales" className="font-titulo text-xl font-semibold">
                Más locales de {categoria.nombre.toLowerCase()}
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
                {otros.map((local) => (
                  <li key={local._id}>
                    <TarjetaLocal local={local} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </section>

        <FormularioResena
          locales={todosLosLocales}
          categorias={categorias}
          platos={platos}
        />
      </div>
    </div>
  );
}