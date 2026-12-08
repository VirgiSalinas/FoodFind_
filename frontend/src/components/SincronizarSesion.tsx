"use client";

import { useEffect } from "react";
import { useSesionStore, type Usuario } from "@/store/useSesionStore";

// Recibe el usuario que el layout leyó en el servidor y lo guarda en el store.
// No muestra nada en pantalla.
export default function SincronizarSesion({ usuario }: { usuario: Usuario | null }) {
  const setUsuario = useSesionStore((estado) => estado.setUsuario);

  useEffect(() => {
    setUsuario(usuario);
  }, [usuario, setUsuario]);

  return null;
}