"use client";

import { startTransition, useActionState, useState } from "react";
import { editarResena, type EstadoResena } from "@/app/(principal)/mi-cuenta/acciones";
import type { MiResena } from "@/tipos/resena";
import Alerta from "@/components/ui/Alerta";
import { MensajeError } from "@/components/ui/CampoTexto";
import { BOTON_CHICO_PRIMARIO, BOTON_CHICO_SECUNDARIO } from "@/components/mi-cuenta/estilos";

const estadoInicial: EstadoResena = { ok: false, mensaje: null, errores: [] };
const MAXIMO = 200;

// TEMPORAL: selector simple hasta que esté ElegirEstrellas (T06, Gabi). Manda el mismo name="puntuacion".
const PUNTAJES = [5, 4.5, 4, 3.5, 3, 2.5, 2, 1.5, 1, 0.5];

type FormularioEditarResenaProps = {
  resena: MiResena;
  onCancelar: () => void;
  onGuardado: () => void;
};

export default function FormularioEditarResena({ resena, onCancelar, onGuardado }: FormularioEditarResenaProps) {
  const [estado, accion, isPending] = useActionState(async (anterior: EstadoResena, datos: FormData) => {
    const resultado = await editarResena(anterior, datos);
    if (resultado.ok) onGuardado();
    return resultado;
  }, estadoInicial);

  // Controlado para el contador "128/200" y para no perder el texto si hay error
  const [comentario, setComentario] = useState(resena.comentario);
  const [puntuacion, setPuntuacion] = useState(String(resena.puntuacion));

  const errorDe = (campo: string) => estado.errores.find((error) => error.campo === campo)?.mensaje;
  const errorComentario = errorDe("comentario");
  const errorPuntuacion = errorDe("puntuacion");

  // Con <form action={...}> React 19 vacía el formulario después de enviarlo, y el selector volvía a "5 estrellas".
  // Enviando a mano (en una transición, para que siga andando isPending) lo escrito queda como está.
  function alEnviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const datos = new FormData(evento.currentTarget);
    startTransition(() => accion(datos));
  }

  const idBase = `editar-${resena._id}`;
  const describeComentario = [errorComentario ? `${idBase}-comentario-error` : `${idBase}-ayuda`, `${idBase}-contador`].join(" ");

  return (
    <form onSubmit={alEnviar} noValidate className="flex flex-col gap-4">
      <input type="hidden" name="id" value={resena._id} />

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idBase}-puntuacion`} className="text-sm font-bold">
          Puntuación
        </label>
        <select
          id={`${idBase}-puntuacion`}
          name="puntuacion"
          value={puntuacion}
          onChange={(evento) => setPuntuacion(evento.target.value)}
          aria-invalid={errorPuntuacion ? true : undefined}
          aria-describedby={errorPuntuacion ? `${idBase}-puntuacion-error` : undefined}
          className={`h-[52px] w-full max-w-[220px] rounded-[14px] border-[1.5px] bg-superficie px-4 text-base text-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura ${
            errorPuntuacion ? "border-error" : "border-borde"
          }`}
        >
          {PUNTAJES.map((valor) => (
            <option key={valor} value={String(valor)}>
              {valor.toLocaleString("es-AR")} {valor === 1 ? "estrella" : "estrellas"}
            </option>
          ))}
        </select>
        {errorPuntuacion && <MensajeError id={`${idBase}-puntuacion-error`}>{errorPuntuacion}</MensajeError>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${idBase}-comentario`} className="text-sm font-bold">
          Tu reseña
        </label>
        <textarea
          id={`${idBase}-comentario`}
          name="comentario"
          rows={4}
          autoFocus
          value={comentario}
          onChange={(evento) => setComentario(evento.target.value)}
          aria-invalid={errorComentario ? true : undefined}
          aria-describedby={describeComentario}
          className={`min-h-[120px] w-full resize-y rounded-[14px] border-[1.5px] bg-superficie p-4 text-base leading-normal text-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura ${
            errorComentario ? "border-error" : "border-borde"
          }`}
        />
        <div className="flex items-start justify-between gap-3">
          {errorComentario ? (
            <MensajeError id={`${idBase}-comentario-error`}>{errorComentario}</MensajeError>
          ) : (
            <p id={`${idBase}-ayuda`} className="text-[13px] text-carbon-suave">
              Entre 10 y 200 caracteres. El plato no se puede cambiar.
            </p>
          )}
          <p
            id={`${idBase}-contador`}
            className={`flex-none text-[13px] tabular-nums ${comentario.trim().length > MAXIMO ? "font-bold text-error" : "text-carbon-suave"}`}
          >
            {comentario.trim().length}/{MAXIMO}
          </p>
        </div>
      </div>

      {estado.mensaje && <Alerta>{estado.mensaje}</Alerta>}

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={isPending} aria-busy={isPending} className={BOTON_CHICO_PRIMARIO}>
          {isPending ? "Guardando…" : "Guardar cambios"}
        </button>
        <button type="button" onClick={onCancelar} disabled={isPending} className={BOTON_CHICO_SECUNDARIO}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
