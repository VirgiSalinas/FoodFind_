"use client";

import Link from "next/link";
import { useState } from "react";
import type { MiResena } from "@/tipos/resena";
import Alerta from "@/components/ui/Alerta";
import TarjetaMiResena from "@/components/mi-cuenta/TarjetaMiResena";

type ListaMisResenasProps = {
  resenas: MiResena[];
  total: number;
};

const LINK_BOTON =
  "inline-flex h-12 items-center justify-center rounded-full px-6 font-titulo text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura";

export default function ListaMisResenas({ resenas, total }: ListaMisResenasProps) {
  // Mensaje de resultado arriba de la lista ("Guardaste los cambios…", "Borraste tu reseña.")
  const [mensaje, setMensaje] = useState<string | null>(null);

  return (
    <section aria-labelledby="titulo-mis-resenas" className="flex flex-col gap-4 lg:gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="titulo-mis-resenas" className="font-titulo text-2xl font-semibold text-verde-monte lg:text-4xl">
          Mis reseñas
        </h2>
        {resenas.length > 0 && (
          <Link
            href="/"
            className="text-sm font-bold text-terracota-oscura underline underline-offset-4 hover:text-verde-monte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura lg:text-base"
          >
            Reseñar otro plato
          </Link>
        )}
      </div>

      {mensaje && <Alerta tipo="exito">{mensaje}</Alerta>}

      {resenas.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-[28px] border border-dashed border-borde px-6 py-12 text-center">
          <p className="font-titulo text-xl font-semibold text-verde-monte">Todavía no dejaste reseñas</p>
          <p className="max-w-[420px] text-carbon-suave">
            Elegí un local, probá un plato y contale a la comunidad qué te pareció.
          </p>
          <Link href="/" className={`${LINK_BOTON} mt-2 bg-verde-monte text-crema hover:bg-carbon`}>
            Explorar locales
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex flex-col gap-3 lg:gap-4">
            {resenas.map((resena) => (
              <li key={resena._id}>
                <TarjetaMiResena resena={resena} onResultado={setMensaje} />
              </li>
            ))}
          </ul>
          {total > resenas.length && (
            <p className="text-center text-sm text-carbon-suave">
              Se muestran tus {resenas.length} reseñas más recientes de {total}.
            </p>
          )}
        </>
      )}
    </section>
  );
}
