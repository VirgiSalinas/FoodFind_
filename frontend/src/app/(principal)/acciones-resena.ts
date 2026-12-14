
"use server";

import axios from "axios";
import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import { api, leerError, type ErrorDeCampo } from "@/lib/api";

export type EstadoCrearResena = {
    ok: boolean;
    mensaje: string | null;
    errores: ErrorDeCampo[];
};

const ID_VALIDO = /^[0-9a-fA-F]{24}$/;

const campo = (formData: FormData, nombre: string) =>
    String(formData.get(nombre) ?? "").trim();

export async function crearResena(
    _estadoAnterior: EstadoCrearResena,
    formData: FormData
): Promise<EstadoCrearResena> {
    const local = campo(formData, "local");
    const categoria = campo(formData, "categoria");
    const plato = campo(formData, "plato");
    const puntuacionTexto = campo(formData, "puntuacion");
    const comentario = campo(formData, "comentario");

    const errores: ErrorDeCampo[] = [];

    // Validar los selectores.
    if (!ID_VALIDO.test(local)) {
        errores.push({
            campo: "local",
            mensaje: "Elegí un local.",
        });
    }

    if (!ID_VALIDO.test(categoria)) {
        errores.push({
            campo: "categoria",
            mensaje: "Elegí un tipo de comida.",
        });
    }

    if (!ID_VALIDO.test(plato)) {
        errores.push({
            campo: "plato",
            mensaje: "Elegí un plato.",
        });
    }

    // Validar puntuación: de 0,5 a 5, avanzando de medio punto.
    const puntuacion = Number(puntuacionTexto);

    if (
        !puntuacionTexto ||
        !Number.isFinite(puntuacion) ||
        puntuacion < 0.5 ||
        puntuacion > 5 ||
        !Number.isInteger(puntuacion * 2)
    ) {
        errores.push({
            campo: "puntuacion",
            mensaje: "Elegí una puntuación de 0,5 a 5.",
        });
    }

    // Validar comentario.
    if (!comentario) {
        errores.push({
            campo: "comentario",
            mensaje: "Escribí tu reseña.",
        });
    } else if (comentario.length < 10 || comentario.length > 200) {
        errores.push({
            campo: "comentario",
            mensaje: "La reseña tiene que tener entre 10 y 200 caracteres.",
        });
    }

    if (errores.length > 0) {
        return {
            ok: false,
            mensaje: null,
            errores,
        };
    }

    // El Backend recibe únicamente plato, puntuación y comentario.
    try {
        await api.post("/resenas", {
            plato,
            puntuacion,
            comentario,
        });
    } catch (error) {
        // Permite que Next maneje redirecciones, por ejemplo si venció la sesión.
        unstable_rethrow(error);

        // El Backend impide publicar dos reseñas para el mismo plato.
        if (axios.isAxiosError(error) && error.response?.status === 409) {
            return {
                ok: false,
                mensaje: "Ya reseñaste este plato.",
                errores: [],
            };
        }

        const resultado = leerError(error);

        return {
            ok: false,
            mensaje: resultado.mensaje,
            errores: resultado.errores,
        };
    }

    revalidatePath("/", "layout");

    return {
        ok: true,
        mensaje: "¡Gracias! Tu reseña se publicó correctamente.",
        errores: [],
    };
}
