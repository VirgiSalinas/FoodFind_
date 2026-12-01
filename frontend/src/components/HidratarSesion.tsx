"use client";

import { useEffect } from "react";
import { useSesionStore } from "@/store/useSesionStore";

// Carga en el store la sesión guardada en localStorage.
// Va en el layout para que corra una sola vez, en cualquier página.
// No muestra nada en pantalla.
export default function HidratarSesion() {
  useEffect(() => {
    useSesionStore.persist.rehydrate();
  }, []);

  return null;
}