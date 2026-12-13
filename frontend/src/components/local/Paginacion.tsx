import Link from "next/link";
import { linkResenas, type FiltrosResenas } from "@/components/local/formato";

type PaginacionProps = {
  localId: string;
  filtros: FiltrosResenas;
  totalPaginas: number;
};

const FOCO = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura";
const CIRCULO = `flex size-11 items-center justify-center rounded-full font-titulo font-semibold ${FOCO}`;

function Flecha({ direccion }: { direccion: "anterior" | "siguiente" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
      <path d={direccion === "anterior" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

// Páginas de las reseñas: ‹ 1 2 3 ›. Cada número es un link (?pagina=N), así funciona sin JavaScript.
export default function Paginacion({ localId, filtros, totalPaginas }: PaginacionProps) {
  if (totalPaginas <= 1) return null;

  const actual = filtros.pagina;
  const link = (pagina: number) => linkResenas(localId, { ...filtros, pagina });
  // Se muestran hasta 5 números alrededor de la página actual, para que entre en 320 px
  const MAXIMO = 5;
  const desde = Math.max(1, Math.min(actual - Math.floor(MAXIMO / 2), totalPaginas - MAXIMO + 1));
  const paginas = Array.from({ length: Math.min(MAXIMO, totalPaginas) }, (_, i) => desde + i);

  return (
    <nav aria-label="Páginas de reseñas" className="flex items-center justify-center gap-2">
      {actual > 1 ? (
        <Link href={link(actual - 1)} scroll={false} aria-label="Página anterior" className={`${CIRCULO} border border-borde hover:bg-crema-oscura`}>
          <Flecha direccion="anterior" />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${CIRCULO} border border-crema-oscura text-carbon-suave opacity-60`}>
          <Flecha direccion="anterior" />
        </span>
      )}

      <ol className="flex items-center gap-1">
        {paginas.map((pagina) => (
          <li key={pagina}>
            {pagina === actual ? (
              <span aria-current="page" className={`${CIRCULO} bg-verde-monte text-crema`}>
                <span className="sr-only">Página </span>
                {pagina}
              </span>
            ) : (
              <Link href={link(pagina)} scroll={false} className={`${CIRCULO} hover:bg-crema-oscura`}>
                <span className="sr-only">Página </span>
                {pagina}
              </Link>
            )}
          </li>
        ))}
      </ol>

      {actual < totalPaginas ? (
        <Link href={link(actual + 1)} scroll={false} aria-label="Página siguiente" className={`${CIRCULO} border border-borde hover:bg-crema-oscura`}>
          <Flecha direccion="siguiente" />
        </Link>
      ) : (
        <span aria-hidden="true" className={`${CIRCULO} border border-crema-oscura text-carbon-suave opacity-60`}>
          <Flecha direccion="siguiente" />
        </span>
      )}
    </nav>
  );
}
