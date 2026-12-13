import axios from "axios";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Cliente del Backend. Se usa SOLO en el servidor: Server Components y Server Actions.
// Nunca importarlo en un archivo con "use client": cookies() no existe en el navegador.

if (!process.env.API_URL) {
  throw new Error("Falta API_URL. Revisá el archivo frontend/.env.local");
}

// Nombre de la cookie donde guardamos el token
export const COOKIE_SESION = "karu-token";

// Login y registro no llevan token (aunque haya una cookie vieja)
const RUTAS_SIN_TOKEN = ["/auth/login", "/auth/registro"];

export const api = axios.create({
  baseURL: process.env.API_URL,
  // Render (plan gratis) se duerme tras 15 min sin uso y tarda cerca de un minuto en despertar.
  // Con 60 s, el primer pedido espera a que despierte en vez de cortarse.
  timeout: 60000, 
});

// ANTES de cada pedido: si hay cookie, agrega el token
api.interceptors.request.use(async (config) => {
  const sinToken = RUTAS_SIN_TOKEN.some((ruta) => config.url?.startsWith(ruta));
  const token = (await cookies()).get(COOKIE_SESION)?.value;

  if (token && !sinToken) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// DESPUÉS de cada respuesta: si mandamos token y el Backend lo rechazó (401),
// la sesión venció → a /login. proxy.ts borra la cookie al llegar ahí (paso 8).
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && error.config?.headers?.Authorization) {
      redirect("/login?sesion=vencida");
    }
    return Promise.reject(error);
  }
);

// Error de un campo, tal como lo arma validarBody en el Backend
export type ErrorDeCampo = {
  campo: string;
  mensaje: string;
};

const esErrorDeCampo = (valor: unknown): valor is ErrorDeCampo =>
  typeof valor === "object" &&
  valor !== null &&
  "campo" in valor &&
  "mensaje" in valor &&
  typeof valor.campo === "string" &&
  typeof valor.mensaje === "string";

// Convierte cualquier error de un pedido en { mensaje, errores } para mostrar en pantalla
export function leerError(error: unknown): { mensaje: string; errores: ErrorDeCampo[] } {
  if (axios.isAxiosError(error)) {
        // Sin respuesta: Backend apagado, sin internet o pasaron los 60 s
    if (!error.response) {
      return { mensaje: "No pudimos conectarnos con el servidor. Intentá de nuevo en unos minutos.", errores: [] };
    }

    const datos = error.response.data as { mensaje?: unknown; errores?: unknown } | undefined;
    const mensaje = typeof datos?.mensaje === "string" ? datos.mensaje : "Ocurrió un error inesperado";
    const errores = Array.isArray(datos?.errores) ? datos.errores.filter(esErrorDeCampo) : [];
    return { mensaje, errores };
  }

  return { mensaje: "Ocurrió un error inesperado", errores: [] };
}