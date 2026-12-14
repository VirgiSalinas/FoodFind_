"use server";

import { api, leerError } from "@/lib/api";
import type { Categoria } from "@/tipos/categoria";
import type { Plato } from "@/tipos/plato";

type Resultado<T> =
    | { ok: true; datos: T }
    | { ok: false; mensaje: string };

// Obtiene las categorías que tienen platos cargados en el local.
export async function obtenerCategoriasDeLocal(
    localId: string
): Promise<Resultado<Categoria[]>> {
    if (!localId) {
        return { ok: false, mensaje: "Seleccioná un local." };
    }

    try {
        const respuesta = await api.get<Categoria[]>(
            `/locales/${localId}/categorias`
        );

        return { ok: true, datos: respuesta.data };
    } catch (error) {
        return { ok: false, mensaje: leerError(error).mensaje };
    }
}

// Obtiene los platos de un local pertenecientes a una categoría.
export async function obtenerPlatosDeLocal(
    localId: string,
    categoriaId: string
): Promise<Resultado<Plato[]>> {
    if (!localId || !categoriaId) {
        return { ok: false, mensaje: "Seleccioná un local y una categoría." };
    }

    try {
        const respuesta = await api.get<Plato[]>("/platos", {
            params: {
                local: localId,
                categoria: categoriaId,
            },
        });

        return { ok: true, datos: respuesta.data };
    } catch (error) {
        return { ok: false, mensaje: leerError(error).mensaje };
    }
}