"use server";

import axios from "axios";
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
  // true si el email ya tiene cuenta (409 en el registro): el formulario muestra el aviso con link a /login
  emailRegistrado?: boolean;
};

// Igual que el JWT del Backend (DURACION_TOKEN = "1d")
const UN_DIA_EN_SEGUNDOS = 60 * 60 * 24;

const esProduccion = process.env.NODE_ENV === "production";

// Lee un campo del formulario como texto
const campo = (formData: FormData, nombre: string) => String(formData.get(nombre) ?? "");

// Formato básico de email. El Backend vuelve a validar con Zod: esto es para mostrar los mensajes del lienzo.
const EMAIL_VALIDO = /^\S+@\S+\.\S+$/;

function validarEmail(email: string, errores: ErrorDeCampo[]) {
  if (!email) {
    errores.push({ campo: "email", mensaje: "Ingresá tu email." });
  } else if (!EMAIL_VALIDO.test(email)) {
    errores.push({ campo: "email", mensaje: "Revisá el email: tiene que ser como vos@ejemplo.com." });
  }
}

export async function login(_estadoAnterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const email = campo(formData, "email").trim();
  const password = campo(formData, "password");

  // 1. Validar antes de llamar al Backend (mismos textos que el lienzo de Login)
  const errores: ErrorDeCampo[] = [];
  validarEmail(email, errores);
  if (!password) errores.push({ campo: "password", mensaje: "Ingresá tu contraseña." });
  if (errores.length > 0) return { mensaje: null, errores, valores: { email } };

  // 2. Iniciar sesión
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
    // 401 = email o contraseña incorrectos. Lo mapeamos por código: si el texto del Backend cambia, la pantalla no.
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return { mensaje: "Email o contraseña incorrectos.", errores: [], valores: { email } };
    }
    const { mensaje, errores } = leerError(error);
    return { mensaje, errores, valores: { email } };
  }

  // Fuera del try: redirect() funciona lanzando un error especial,
  // y el catch de arriba lo atraparía
  redirect("/");
}

export async function registrar(_estadoAnterior: EstadoFormulario, formData: FormData): Promise<EstadoFormulario> {
  const nombre = campo(formData, "nombre").trim();
  const email = campo(formData, "email").trim();
  const password = campo(formData, "password");

  // 1. Validar con las mismas reglas que el Backend (usuario/schema.ts) y los textos del lienzo de Registro
  const errores: ErrorDeCampo[] = [];
  if (!nombre) {
    errores.push({ campo: "nombre", mensaje: "Ingresá tu nombre." });
  } else if (nombre.length < 2 || nombre.length > 50) {
    errores.push({ campo: "nombre", mensaje: "El nombre tiene que tener entre 2 y 50 caracteres." });
  }
  validarEmail(email, errores);
  if (!password) {
    errores.push({ campo: "password", mensaje: "Creá una contraseña." });
  } else if (password.length < 8 || password.length > 72) {
    errores.push({ campo: "password", mensaje: "La contraseña tiene que tener entre 8 y 72 caracteres." });
  }
  if (errores.length > 0) return { mensaje: null, errores, valores: { nombre, email } };

  // 2. Crear la cuenta
  let usuario: Usuario;
  try {
    const { data } = await api.post<Usuario>("/auth/registro", { nombre, email, password });
    usuario = data;
  } catch (error) {
    // 409 = el email ya tiene cuenta: el formulario muestra el aviso con link a /login
    if (axios.isAxiosError(error) && error.response?.status === 409) {
      return { mensaje: null, errores: [], valores: { nombre, email }, emailRegistrado: true };
    }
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