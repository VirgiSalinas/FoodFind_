"use client";

import { useActionState } from "react";
import { borrarResena, type EstadoResena } from "@/app/(principal)/mi-cuenta/acciones";
import Alerta from "@/components/ui/Alerta";
import { BOTON_CHICO } from "@/components/mi-cuenta/estilos";

const estadoInicial: EstadoResena = { ok: false, mensaje: null, errores: [] };

type ConfirmarBorradoProps = {
  id: string;
  onCancelar: () => void;
  onBorrado: () => void;
};

// "¿Borrar esta reseña?" en el mismo lugar de la reseña
export default function ConfirmarBorrado({ id, onCancelar, onBorrado }: ConfirmarBorradoProps) {
  const [estado, accion, isPending] = useActionState(async (anterior: EstadoResena, datos: FormData) => {
    const resultado = await borrarResena(anterior, datos);
    // La página se vuelve a pedir sin esta reseña: la tarjeta desaparece sola
    if (resultado.ok) onBorrado();
    return resultado;
  }, estadoInicial);

  return (
    <form action={accion} className="flex flex-col gap-3 rounded-[14px] bg-error-fondo p-4">
      <input type="hidden" name="id" value={id} />
      <p role="alert" className="font-bold text-error">
        ¿Borrar esta reseña? No se puede deshacer.
      </p>
      {estado.mensaje && <Alerta>{estado.mensaje}</Alerta>}
      <div className="flex flex-wrap gap-2">
        {/* autoFocus en Cancelar: si alguien aprieta Enter sin querer, no borra */}
        <button type="button" autoFocus onClick={onCancelar} disabled={isPending} className={`${BOTON_CHICO} border-[1.5px] border-verde-monte bg-superficie text-verde-monte hover:bg-crema`}>
          Cancelar
        </button>
        <button type="submit" disabled={isPending} aria-busy={isPending} className={`${BOTON_CHICO} bg-error text-crema hover:bg-carbon`}>
          {isPending ? "Borrando…" : "Sí, borrar"}
        </button>
      </div>
    </form>
  );
}
