import { logout } from "@/app/(auth)/acciones";
import type { Usuario } from "@/store/useSesionStore";
import Boton from "@/components/ui/Boton";
import { iniciales, textoResenas } from "@/lib/formato";

type EncabezadoPerfilProps = {
  usuario: Usuario;
  totalResenas: number;
};

// Avatar, nombre, email, cantidad de reseñas, tipo de cuenta y "Cerrar sesión"
export default function EncabezadoPerfil({ usuario, totalResenas }: EncabezadoPerfilProps) {
  return (
    <section
      aria-labelledby="nombre-usuario"
      className="flex flex-col gap-5 rounded-[28px] border border-crema-oscura bg-superficie p-5 sm:flex-row sm:items-center lg:p-8"
    >
      <span
        aria-hidden="true"
        className="flex size-16 flex-none items-center justify-center rounded-full bg-verde-monte font-titulo text-2xl font-semibold text-crema lg:size-20 lg:text-[28px]"
      >
        {iniciales(usuario.nombre)}
      </span>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h1 id="nombre-usuario" className="font-titulo text-[26px] font-bold leading-tight text-verde-monte lg:text-[32px]">
          {usuario.nombre}
        </h1>
        <p className="break-all text-carbon-suave">{usuario.email}</p>
        <ul className="mt-1 flex flex-wrap gap-2 text-[13px] font-bold text-verde-monte">
          <li className="rounded-full bg-crema px-3 py-1">{textoResenas(totalResenas)}</li>
          <li className="rounded-full bg-crema px-3 py-1">
            <span className="sr-only">Tipo de cuenta: </span>
            {usuario.rol === "admin" ? "Admin" : "Usuario"}
          </li>
        </ul>
      </div>

      {/* logout borra la cookie y vuelve a Inicio; el layout raíz deja el store sin usuario */}
      <form action={logout} className="sm:self-start">
        <Boton type="submit" variante="secundario" className="w-full sm:w-auto">
          Cerrar sesión
        </Boton>
      </form>
    </section>
  );
}
