import { logout } from "@/app/(auth)/acciones";
import type { Usuario } from "@/store/useSesionStore";
import Boton from "@/components/ui/Boton";
import { IconoSalir } from "@/components/mi-cuenta/Iconos";
import { iniciales } from "@/lib/formato";

type EncabezadoPerfilProps = {
  usuario: Usuario;
  totalResenas: number;
};

// Tarjeta del perfil: avatar, nombre, email, cajas "Reseñas" y "Tipo de cuenta" y "Cerrar sesión".
// Desktop: columna de la izquierda, todo apilado. Mobile: avatar al lado del nombre.
export default function EncabezadoPerfil({ usuario, totalResenas }: EncabezadoPerfilProps) {
  return (
    <section
      aria-labelledby="nombre-usuario"
      className="flex flex-col gap-5 rounded-[28px] border border-crema-oscura bg-superficie p-5 lg:gap-6 lg:p-7"
    >
      <div className="flex items-center gap-4 lg:flex-col lg:items-start lg:gap-5">
        <span
          aria-hidden="true"
          className="flex size-14 flex-none items-center justify-center rounded-full bg-verde-monte font-titulo text-xl font-semibold text-crema lg:size-20 lg:text-[28px]"
        >
          {iniciales(usuario.nombre)}
        </span>
        <div className="flex min-w-0 flex-col gap-1">
          <h1 id="nombre-usuario" className="font-titulo text-xl font-bold leading-tight text-verde-monte lg:text-[28px]">
            {usuario.nombre}
          </h1>
          <p className="break-all text-sm text-carbon-suave lg:text-base">{usuario.email}</p>
        </div>
      </div>

      {/* Cajas con los datos de la cuenta */}
      <dl className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1 rounded-2xl bg-crema px-3.5 py-3">
          <dt className="text-[13px] text-carbon-suave">Reseñas</dt>
          <dd className="font-titulo text-xl font-semibold text-verde-monte lg:text-2xl">{totalResenas}</dd>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl bg-crema px-3.5 py-3">
          <dt className="text-[13px] text-carbon-suave">Tipo de cuenta</dt>
          <dd className="font-titulo text-lg font-semibold text-verde-monte lg:text-xl">
            {usuario.rol === "admin" ? "Admin" : "Usuario"}
          </dd>
        </div>
      </dl>

      {/* logout borra la cookie y vuelve a Inicio; el layout raíz deja el store sin usuario */}
      <form action={logout}>
        <Boton type="submit" variante="secundario" className="h-12 w-full text-base">
          <IconoSalir />
          Cerrar sesión
        </Boton>
      </form>
    </section>
  );
}
