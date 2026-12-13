"use server";

import axios from "axios";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { api, type ErrorDeCampo } from "@/lib/api";

// Lo que editar y borrar le devuelven a Mi cuenta (useActionState)
export type EstadoResena = {
  ok: boolean;
  mensaje: string | null;
  errores: ErrorDeCampo[];
};

const ID_VALIDO = /^[0-9a-fA-F]{24}$/;

// Mensajes según lo que responde el Backend. Se mapean por código: si cambia el texto del Backend, la pantalla no.
function mensajeDeError(error: unknown, accion: "guardar" | "borrar"): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) return "No pudimos conectarnos con el servidor. Intentá de nuevo en unos minutos.";
    if (error.response.status === 403) {
      return accion === "guardar" ? "Solo podés editar tus propias reseñas." : "Solo podés borrar tus propias reseñas.";
    }
    if (error.response.status === 404) return "Esa reseña ya no existe. Puede que la hayas borrado en otra pestaña.";
  }
  return accion === "guardar"
    ? "No pudimos guardar los cambios. Probá de nuevo en un rato."
    : "No pudimos borrar la reseña. Probá de nuevo en un rato.";
}

export async function editarResena(_estadoAnterior: EstadoResena, formData: FormData): Promise<EstadoResena> {
  const id = String(formData.get("id") ?? "");
  const puntuacion = Number(formData.get("puntuacion"));
  const comentario = String(formData.get("comentario") ?? "").trim();

  // 1. Validar con las mismas reglas que el Backend (resena/schema.ts)
  const errores: ErrorDeCampo[] = [];
  if (!Number.isFinite(puntuacion) || puntuacion < 0.5 || puntuacion > 5 || !Number.isInteger(puntuacion * 2)) {
    errores.push({ campo: "puntuacion", mensaje: "Elegí una puntuación de 0,5 a 5." });
  }
  if (!comentario) {
    errores.push({ campo: "comentario", mensaje: "Escribí tu reseña." });
  } else if (comentario.length < 10 || comentario.length > 200) {
    errores.push({ campo: "comentario", mensaje: "La reseña tiene que tener entre 10 y 200 caracteres." });
  }
  if (!ID_VALIDO.test(id)) {
    return { ok: false, mensaje: "No encontramos esa reseña.", errores };
  }
  if (errores.length > 0) return { ok: false, mensaje: null, errores };

  // 2. Guardar (el plato no se puede cambiar: el Backend solo acepta puntuación y comentario)
  try {
    await api.patch(`/resenas/${id}`, { puntuacion, comentario });
  } catch (error) {
    // Si la sesión venció, el interceptor de lib/api.ts redirige a /login: ese "error" lo maneja Next
    unstable_rethrow(error);
    return { ok: false, mensaje: mensajeDeError(error, "guardar"), errores: [] };
  }

  // Vuelve a pedir la página con la reseña actualizada
  revalidatePath("/mi-cuenta");
  return { ok: true, mensaje: null, errores: [] };
}

export async function borrarResena(_estadoAnterior: EstadoResena, formData: FormData): Promise<EstadoResena> {
  const id = String(formData.get("id") ?? "");
  if (!ID_VALIDO.test(id)) return { ok: false, mensaje: "No encontramos esa reseña.", errores: [] };

  try {
    await api.delete(`/resenas/${id}`);
  } catch (error) {
    unstable_rethrow(error);
    return { ok: false, mensaje: mensajeDeError(error, "borrar"), errores: [] };
  }

  revalidatePath("/mi-cuenta");
  return { ok: true, mensaje: null, errores: [] };
}
