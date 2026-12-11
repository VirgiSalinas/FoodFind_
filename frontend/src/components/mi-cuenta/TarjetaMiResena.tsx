"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { MiResena } from "@/tipos/resena";
import IconoEstrella from "@/components/ui/IconoEstrella";
import FormularioEditarResena from "@/components/mi-cuenta/FormularioEditarResena";
import ConfirmarBorrado from "@/components/mi-cuenta/ConfirmarBorrado";
import { BOTON_CHICO, BOTON_CHICO_SECUNDARIO } from "@/components/mi-cuenta/estilos";
import { IconoLapiz, IconoTacho } from "@/components/mi-cuenta/Iconos";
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
    <article aria-labelledby={tituloId} className="flex flex-col gap-3 rounded-[20px] border border-crema-oscura bg-superficie p-4 lg:rounded-3xl lg:p-7">
      {/* Foto del plato (el Backend todavía no guarda imágenes: va el recuadro del lienzo), nombre, local y fecha */}
      <div className="flex items-start gap-3 lg:gap-4">
        <span aria-hidden="true" className="size-12 flex-none rounded-[14px] bg-crema-oscura lg:size-14" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h3 id={tituloId} className="font-titulo font-semibold lg:text-lg">
            {resena.plato.nombre}
          </h3>
          <p className="text-sm">
            <span className="sr-only">en </span>
            <Link
              href={`/locales/${resena.plato.local._id}`}
              className="text-terracota-oscura underline underline-offset-2 hover:text-verde-monte focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
            >
              {resena.plato.local.nombre}
            </Link>
          </p>
          {/* Mobile: la fecha va debajo del local */}
          <time dateTime={resena.createdAt} className="text-[13px] text-carbon-suave lg:hidden">
            {haceCuanto(resena.createdAt)}
          </time>
        </div>
        {/* Desktop: la fecha va arriba a la derecha */}
        <time dateTime={resena.createdAt} className="hidden flex-none text-sm text-carbon-suave lg:block">
          {haceCuanto(resena.createdAt)}
        </time>
      </div>

      {modo !== "editar" && (
        <p className="flex items-center gap-1.5 font-bold text-verde-monte">
          <IconoEstrella className="size-[18px]" />
          <span className="sr-only">Puntuación: </span>
          {/* Con coma decimal (4,5), igual que el selector de puntuación al editar */}
          {resena.puntuacion.toLocaleString("es-AR", { minimumFractionDigits: 1 })}
        </p>
      )}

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
            // Mobile: dos botones del mismo ancho (Borrar con borde suave). Desktop: Editar con borde y Borrar como texto.
            <div className="grid grid-cols-2 gap-2 pt-1 lg:flex lg:gap-3">
              <button
                ref={botonEditar}
                type="button"
                onClick={() => abrir("editar")}
                aria-label={`Editar la reseña de ${resena.plato.nombre}`}
                className={BOTON_CHICO_SECUNDARIO}
              >
                <IconoLapiz />
                Editar
              </button>
              <button
                ref={botonBorrar}
                type="button"
                onClick={() => abrir("borrar")}
                aria-label={`Borrar la reseña de ${resena.plato.nombre}`}
                className={`${BOTON_CHICO} border-[1.5px] border-error-fondo text-error hover:bg-error-fondo lg:border-transparent`}
              >
                <IconoTacho />
                Borrar
              </button>
            </div>
          )}
        </>
      )}
    </article>
  );
}
