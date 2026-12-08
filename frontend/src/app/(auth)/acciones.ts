"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, COOKIE_SESION, leerError, type ErrorDeCampo } from "@/lib/api";
import type { Usuario } from "@/store/useSesionStore";

// Lo que cada acción le devuelve al formulario (useActionState)
export type EstadoFormulario = {
  mensaje: string | null;
  errores: ErrorDeCampo[];
  // Lo que la persona escribió, para volver a mostrarlo si hubo error
  // (React 19 vacía el formulario después de enviarlo)
  valores?: { nombre?: string; email?: string };
};

// Igual que el JWT del Backend (DURACION_TOKEN = "1d")
const UN_DIA_EN_SEGUNDOS = 60 * 60 * 24;

const esProduccion = process.env.NODE_ENV === "production";

// Lee un campo del formulario como texto
const campo = (formData: FormData, nombre: string) => String(formData.get(nombre) ?? "");

export async function login(_estadoAnterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const email = campo(formData, "email");
  const password = campo(formData, "password");

  try {
    const { data } = await api.post<{ token: string; usuario: Usuario }>("/auth/login", { email, password });

    (await cookies()).set(COOKIE_SESION, data.token, {
      httpOnly: true,        // el JavaScript del navegador no la puede leer
      secure: esProduccion,  // en producción solo viaja por https
      sameSite: "lax",       // no se manda en pedidos que vienen de otros sitios
      path: "/",             // vale para toda la app
      maxAge: UN_DIA_EN_SEGUNDOS,
    });
  } catch (error) {
    const { mensaje, errores } = leerError(error);
    return { mensaje, errores, valores: { email } };
  }

  // Fuera del try: redirect() funciona lanzando un error especial,
  // y el catch de arriba lo atraparía
  redirect("/");
}

export async function registrar(_estadoAnterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const nombre = campo(formData, "nombre");
  const email = campo(formData, "email");
  const password = campo(formData, "password");

  let usuario: Usuario;
  try {
    const { data } = await api.post<Usuario>("/auth/registro", { nombre, email, password });
    usuario = data;
  } catch (error) {
    const { mensaje, errores } = leerError(error);
    return { mensaje, errores, valores: { nombre, email } };
  }

  // Cuenta creada (sección 9): el email viaja en una cookie corta para precargarlo en /login.
  // Va en una cookie y no en la URL para que no quede en el historial.
  (await cookies()).set("karu-email-registro", usuario.email, {
    httpOnly: true,
    secure: esProduccion,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 5, // 5 minutos alcanzan para llegar al login
  });

  redirect("/login?cuenta=creada");
}

export async function logout() {
  (await cookies()).delete(COOKIE_SESION);
  redirect("/");
}