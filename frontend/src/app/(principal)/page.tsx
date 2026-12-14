import { categorias } from "@/datos/categorias";
import { destacados, locales } from "@/datos/locales";
import { resenas } from "@/datos/resenas";
import LocalDestacado from "@/components/inicio/LocalDestacado";
import ListaResenas, { type Orden } from "@/components/inicio/ListaResenas";
import TarjetaLocal from "@/components/inicio/TarjetaLocal";
import { Hero } from "@/components/inicio/Hero";
import { Categorias } from "@/components/inicio/Categorias";
import { platos } from "@/datos/platos";
import FormularioResena from "@/components/inicio/FormularioResena";
import { api } from "@/lib/api";
import type { Local } from "@/tipos/local";
import type { Categoria } from "@/tipos/categoria";

// Inicio. Hoy usa los datos de ejemplo de src/datos/; en la T18 se piden a la API:
//   GET /locales?categoria=<id>, GET /locales/:id, /locales/:id/destacado y /locales/:id/resenas
export default async function Inicio({ searchParams }: PageProps<"/">) {
  const { categoria: categoriaId, orden } = await searchParams;
  const respuestaLocales = await api.get<Local[]>("/locales");
  const localesReales = respuestaLocales.data;
  const respuestaCategorias = await api.get<Categoria[]>("/categorias");
  const categoriasReales = await Promise.all(
    respuestaCategorias.data.map(async (categoria) => {
      const respuesta = await api.get<Local[]>("/locales", {
        params: { categoria: categoria._id },
      });

      return {
        ...categoria,
        cantidadLocales: respuesta.data.length,
      };
    })
  );

  // Categoría elegida en la URL (?categoria=<id>); si no hay, la primera
  const categoria =
    categoriasReales.find((c) => c._id === categoriaId) ??
    categoriasReales[0];
  const ordenResenas: Orden = orden === "puntuacion" ? "puntuacion" : "recientes";

  // Mejor puntuado primero; los que no tienen reseñas (null) van al final
  const ordenados = [...locales].sort((a, b) => (b.promedio ?? 0) - (a.promedio ?? 0));
  const [principal, ...otros] = ordenados;

  return (
    <div className="flex flex-col">
      <Hero />
      <Categorias categorias={categoriasReales} categoriaActivaId={categoria?._id ?? ""} />

      <div className="grid gap-8 px-5 pb-16 pt-2 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:px-20">
        <section aria-labelledby="titulo-categoria" className="flex flex-col gap-4 lg:gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 id="titulo-categoria" className="font-titulo text-2xl font-semibold text-verde-monte lg:text-[30px]">
              {categoria.nombre}
            </h2>
            <p className="text-sm text-carbon-suave lg:text-[15px]">Locales mejor puntuados y platos más elegidos</p>
          </div>

          {principal ? (
            <LocalDestacado local={principal} destacado={destacados[principal._id]}>
              <ListaResenas resenas={resenas} localId={principal._id} orden={ordenResenas} />
            </LocalDestacado>
          ) : (
            <p className="rounded-3xl border border-dashed border-borde p-10 text-center text-carbon-suave">
              Todavía no hay locales en esta categoría.
            </p>
          )}

          {otros.length > 0 && (
            <section aria-labelledby="titulo-mas-locales" className="hidden flex-col gap-3 lg:flex">
              <h3 id="titulo-mas-locales" className="font-titulo text-xl font-semibold">
                Más locales de {categoria.nombre.toLowerCase()}
              </h3>
              <ul className="grid grid-cols-2 gap-4">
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
          locales={localesReales}
          categorias={categoriasReales}
          platos={platos}
        />
      </div>
    </div>
  );
}