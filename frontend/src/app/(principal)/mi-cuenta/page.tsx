import { unstable_rethrow } from "next/navigation";
import { api } from "@/lib/api";
import type { Usuario } from "@/store/useSesionStore";
import type { MiResena } from "@/tipos/resena";
import type { Paginado } from "@/tipos/paginacion";
import EncabezadoPerfil from "@/components/mi-cuenta/EncabezadoPerfil";
import ListaMisResenas from "@/components/mi-cuenta/ListaMisResenas";
import Alerta from "@/components/ui/Alerta";

// El Backend devuelve como máximo 50 reseñas por página
const LIMITE_RESENAS = 50;

// Bloque 5 (T17). Protegida por proxy.ts: sin la cookie de sesión redirige a /login.
// Si el token venció, el interceptor de lib/api.ts manda a /login?sesion=vencida.
export default async function MiCuenta() {
  let usuario: Usuario;
  let resenas: Paginado<MiResena>;

  try {
    // Los dos pedidos salen a la vez, con el token de la cookie
    const [perfil, mias] = await Promise.all([
      api.get<Usuario>("/auth/perfil"),
      api.get<Paginado<MiResena>>("/resenas/mias", { params: { limite: LIMITE_RESENAS } }),
    ]);
    usuario = perfil.data;
    resenas = mias.data;
  } catch (error) {
    unstable_rethrow(error);
    return (
      <div className="mx-auto w-full max-w-[960px] px-5 py-10 lg:px-10">
        <Alerta>No pudimos cargar tu cuenta. Probá de nuevo en un rato.</Alerta>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-[960px] flex-col gap-8 px-5 py-8 lg:gap-10 lg:px-10 lg:py-12">
      <EncabezadoPerfil usuario={usuario} totalResenas={resenas.total} />
      <ListaMisResenas resenas={resenas.datos} total={resenas.total} />
    </div>
  );
}
