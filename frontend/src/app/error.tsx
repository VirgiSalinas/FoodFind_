"use client";

import { useEffect } from "react";
import Boton from "@/components/ui/Boton";

export default function ErrorPagina({
 error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    } , [error]);

    return (
        <main className="flex flex-1 flex-col items-center justify-center gap-6 px-5 py-16 text-center">
      <h1 className="font-titulo text-3xl font-bold text-verde-monte">Algo salió mal</h1>
      <p className="max-w-md text-carbon-suave">
        No pudimos cargar esta página. Revisá tu conexión y probá de nuevo.
      </p>
      <Boton onClick={reset}>Probar de nuevo</Boton>
    </main>
  );
}

