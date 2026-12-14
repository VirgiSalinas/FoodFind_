import type { Metadata } from "next";
import EncabezadoLocal from "@/components/local/EncabezadoLocal";
import ListaPlatos from "@/components/local/ListaPlatos";
import ResenasDelLocal from "@/components/local/ResenasDelLocal";
import type { FiltrosResenas } from "@/components/local/formato";
import { pedirCategorias, pedirDestacado, pedirLocal, pedirPlatos, pedirResenas } from "./datos";
import { BotonResenarMobile } from "@/components/local/LugarFormularioResena";
import FormularioResena from "@/components/inicio/FormularioResena";

// El título de la pestaña lleva el nombre del local (pedirLocal usa cache: no se pide dos veces)
export async function generateMetadata({ params }: PageProps<"/locales/[id]">): Promise<Metadata> {
  const { id } = await params;
  const local = await pedirLocal(id);
  return { title: `${local.nombre} · KARU` };
}

// Lee los filtros de la URL; si algo no es válido, usa el valor por defecto
function leerFiltros(busqueda: Record<string, string | string[] | undefined>, platoIds: string[]): FiltrosResenas {
  const plato = typeof busqueda.plato === "string" && platoIds.includes(busqueda.plato) ? busqueda.plato : undefined;
  const orden = busqueda.orden === "puntuacion" ? "puntuacion" : "recientes";
  const numero = Number(busqueda.pagina);
  const pagina = Number.isInteger(numero) && numero > 1 ? numero : 1;
  return { plato, orden, pagina };
}

// Detalle del local (T16): /locales/<id>. Server Component: los datos se piden en el servidor.
// Si el local no existe, pedirLocal llama a notFound() y se ve la 404 de KARU.
// Mientras carga se ve loading.tsx (misma carpeta).
export default async function DetalleLocal({ params, searchParams }: PageProps<"/locales/[id]">) {
  const { id } = await params;
  const busqueda = await searchParams;

  // Primero el local: si no existe, no tiene sentido pedir lo demás
  const local = await pedirLocal(id);

  const [platos, categorias, destacado] = await Promise.all([pedirPlatos(id), pedirCategorias(id), pedirDestacado(id)]);

  const filtros = leerFiltros(busqueda, platos.map((plato) => plato._id));
  let resenas = await pedirResenas(id, filtros.plato, filtros.pagina);

  // Si la página pedida no existe (por ejemplo ?pagina=99), se muestra la última
  if (filtros.pagina > resenas.totalPaginas && resenas.totalPaginas > 0) {
    filtros.pagina = resenas.totalPaginas;
    resenas = await pedirResenas(id, filtros.plato, filtros.pagina);
  }

  return (
    <div className="flex flex-col">
      <div className="flex flex-col gap-6 pb-10 lg:gap-8 lg:pb-16">
        <EncabezadoLocal local={local} categoria={categorias[0]} />

        <div className="grid gap-8 px-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-start lg:px-20">
          <div className="flex min-w-0 flex-col gap-8 lg:gap-10">
            <ListaPlatos platos={platos} masElegidoId={destacado?.plato._id} categorias={categorias} />
            <ResenasDelLocal localId={id} platos={platos} resenas={resenas} filtros={filtros} />
          </div>

          <FormularioResena locales={[local]} categorias={categorias} platos={platos} localFijo={local} />        </div>
      </div>

      <BotonResenarMobile />
    </div>
  );
}
