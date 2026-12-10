"use client";

import { useState } from "react";
import CampoTexto from "@/components/ui/CampoTexto";

// Mismas props que CampoTexto, salvo type (siempre es contraseña) y accion (el ojo lo pone este componente)
type CampoPasswordProps = Omit<React.ComponentProps<typeof CampoTexto>, "type" | "accion">;

export default function CampoPassword(props: CampoPasswordProps) {
  const [visible, setVisible] = useState(false);

  return (
    <CampoTexto
      {...props}
      type={visible ? "text" : "password"}
      accion={
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label="Mostrar contraseña"
          aria-pressed={visible}
          className="flex size-11 flex-none items-center justify-center rounded-[10px] text-carbon-suave"
        >
          {visible ? (
            // Ojo tachado: la contraseña se está viendo
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
              <path d="M10.6 5.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2.6 3.5" />
              <path d="M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6" />
              <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
              <path d="m3 3 18 18" />
            </svg>
          ) : (
            // Ojo abierto: la contraseña está oculta
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      }
    />
  );
}