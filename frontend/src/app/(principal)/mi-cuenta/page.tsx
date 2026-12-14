import axios from "axios";
import { redirect, unstable_rethrow } from "next/navigation";
import { api } from "@/lib/api";
import type { Usuario } from "@/store/useSesionStore";
import type { MiResena } from "@/tipos/resena";
import type { Paginado } from "@/tipos/paginacion";
import EncabezadoPerfil from "@/components/mi-cuenta/EncabezadoPerfil";
import ListaMisResenas from "@/components/mi-cuenta/ListaMisResenas";
import Alerta from "@/components/ui/Alerta";
import type { Metadata } from "next";

// El Backend devuelve como máximo 50 reseñas por página
const LIMITE_RESENAS = 50;

export const metadata: Metadata = {
  title: "Mi cuenta · KARU",
};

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
    // 404: el usuario de la sesión ya no existe (por ejemplo, se recargó el seed).
    // Se trata como sesión vencida: proxy.ts borra la cookie al llegar a /login.
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      redirect("/login?sesion=vencida");
    }
    return (
      <div className="mx-auto w-full max-w-[960px] px-5 py-10 lg:px-10">
        <Alerta>No pudimos cargar tu cuenta. Probá de nuevo en un rato.</Alerta>
      </div>
    );
  }

  return (
    // Desktop: dos columnas como en el lienzo (perfil a la izquierda, "Mis reseñas" a la derecha).
    // La tarjeta del perfil queda fija al bajar (sticky) para tener "Cerrar sesión" a mano.
    <div className="mx-auto grid w-full max-w-[1440px] gap-8 px-5 py-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-10 lg:px-20 lg:py-12">
      <div className="lg:sticky lg:top-6">
        <EncabezadoPerfil usuario={usuario} totalResenas={resenas.total} />
      </div>
      <ListaMisResenas resenas={resenas.datos} total={resenas.total} />
    </div>
  );
}
