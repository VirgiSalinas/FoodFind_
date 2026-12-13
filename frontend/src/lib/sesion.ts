import { cache } from "react";
import { cookies } from "next/headers";
import { api, COOKIE_SESION } from "@/lib/api";
import type { Usuario } from "@/store/useSesionStore";

// Devuelve el usuario logueado, o null si no hay sesión.
// Nunca lanza error: si algo falla, la app se muestra sin sesión.
export const obtenerUsuario = cache(async (): Promise<Usuario | null> => {
  const token = (await cookies()).get(COOKIE_SESION)?.value;

  // Sin cookie no hace falta preguntarle al Backend
  if (!token) {
    return null;
  }

  try {
    const { data } = await api.get<Usuario>("/auth/perfil");
    return data;
  } catch {
    // Incluye el 401 de sesión vencida: el interceptor intenta redirigir a /login,
    // pero acá lo atajamos a propósito. El layout corre en TODAS las páginas,
    // incluida /login: si redirigiera, entraría en un bucle infinito.
    return null;
  }
});