"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { MiResena } from "@/tipos/resena";
import IconoEstrella from "@/components/ui/IconoEstrella";
import FormularioEditarResena from "@/components/mi-cuenta/FormularioEditarResena";
import ConfirmarBorrado from "@/components/mi-cuenta/ConfirmarBorrado";
import { BOTON_CHICO, BOTON_CHICO_SECUNDARIO } from "@/components/mi-cuenta/estilos";
import { haceCuanto } from "@/lib/formato";

type TarjetaMiResenaProps = {
  resena: MiResena;
  onResultado: (mensaje: string | null) => void;
};

// Una reseña de Mi cuenta. Editar y Borrar se hacen en el mismo lugar (sin ir a otra página).
export default function TarjetaMiResena({ resena, onResultado }: TarjetaMiResenaProps) {
  const [modo, setModo] = useState<"ver" | "editar" | "borrar">("ver");
  // Al cancelar, el foco vuelve al botón que abrió la edición o el borrado
  const botonEditar = useRef<HTMLButtonElement>(null);
  const botonBorrar = useRef<HTMLButtonElement>(null);

  function abrir(nuevoModo: "editar" | "borrar") {
    onResultado(null); // se va el mensaje de la acción anterior
    setModo(nuevoModo);
  }

  function cancelar() {
    const volverA = modo === "editar" ? botonEditar : botonBorrar;
    setModo("ver");
    // Espera a que vuelvan a aparecer los botones antes de mover el foco
    requestAnimationFrame(() => volverA.current?.focus());
  }

  const tituloId = `resena-${resena._id}`;

  return (
    <article aria-labelledby={tituloId} className="flex flex-col gap-3 rounded-[20px] border border-crema-oscura bg-superficie p-4 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h3 id={tituloId} className="font-titulo text-lg font-semibold">
            {resena.plato.nombre}
          </h3>
          <p className="text-sm text-carbon-suave">
            en{" "}
            <Link href={`/locales/${resena.plato.local._id}`} className="font-bold text-terracota-oscura underline-offset-4 hover:underline">
              {resena.plato.local.nombre}
            </Link>
            {" · "}
            <time dateTime={resena.createdAt}>{haceCuanto(resena.createdAt)}</time>
          </p>
        </div>
        {modo !== "editar" && (
          <span className="flex items-center gap-1 font-bold text-verde-monte">
            <IconoEstrella className="size-[18px]" />
            <span className="sr-only">Puntuación: </span>
            {resena.puntuacion.toFixed(1)}
          </span>
        )}
      </div>

      {modo === "editar" ? (
        <FormularioEditarResena
          resena={resena}
          onCancelar={cancelar}
          onGuardado={() => {
            setModo("ver");
            onResultado("Guardaste los cambios de tu reseña.");
          }}
        />
      ) : (
        <>
          <p className="text-[15px] leading-normal">{resena.comentario}</p>

          {modo === "borrar" ? (
            <ConfirmarBorrado id={resena._id} onCancelar={cancelar} onBorrado={() => onResultado("Borraste tu reseña.")} />
          ) : (
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                ref={botonEditar}
                type="button"
                onClick={() => abrir("editar")}
                aria-label={`Editar la reseña de ${resena.plato.nombre}`}
                className={BOTON_CHICO_SECUNDARIO}
              >
                Editar
              </button>
              <button
                ref={botonBorrar}
                type="button"
                onClick={() => abrir("borrar")}
                aria-label={`Borrar la reseña de ${resena.plato.nombre}`}
                className={`${BOTON_CHICO} text-error hover:bg-error-fondo`}
              >
                Borrar
              </button>
            </div>
          )}
        </>
      )}
    </article>
  );
}
