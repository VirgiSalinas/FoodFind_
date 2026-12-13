import Link from "next/link";
import type { Usuario } from "@/store/useSesionStore";
import { iniciales } from "@/lib/formato";

type MenuUsuarioProps = {
  usuario: Usuario | null;
};

// Recibe el usuario que el Navbar ya leyó en el servidor. No usa hooks, así que no hace falta "use client".
export default function MenuUsuario({ usuario }: MenuUsuarioProps) {
  // Con sesión: avatar con iniciales + nombre (el nombre solo en desktop)
  if (usuario) {
    return (
      <Link
        href="/mi-cuenta"
        aria-label={`Mi cuenta, ${usuario.nombre}`}
        className="flex items-center gap-3 rounded-full bg-superficie p-0.5 transition-colors hover:bg-crema-oscura focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura lg:py-1 lg:pl-1 lg:pr-5"
      >
        <span
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-full bg-verde-monte font-titulo text-sm font-semibold text-crema lg:size-10"
        >
          {iniciales(usuario.nombre)}
        </span>
        <span className="hidden font-semibold text-carbon lg:inline">{usuario.nombre.split(" ")[0]}</span>
      </Link>
    );
  }

  // Sin sesión: botón "Ingresar". Mobile: círculo de 44 px solo con ícono
  return (
    <Link
      href="/login"
      aria-label="Ingresar"
      className="flex size-11 items-center justify-center gap-2 rounded-full bg-verde-monte font-titulo font-semibold text-crema transition-colors hover:bg-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura lg:h-12 lg:w-auto lg:px-6 lg:text-[17px]"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
        <path d="m10 17 5-5-5-5" />
        <path d="M15 12H3" />
      </svg>
      <span className="hidden lg:inline">Ingresar</span>
    </Link>
  );
}