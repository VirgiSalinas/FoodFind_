import { useSesionStore } from "@/store/useSesionStore";
// Único punto de contacto entre el Frontend y el backend de KARU.
// Todas las pantallas llaman a pedirApi en lugar de usar fetch directo.

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Error de un campo, tal como lo arma validarBody en el backend
export type ErrorDeCampo = {
    campo: string;
    mensaje: string;
};

// Error que lanza pedirApi cuando el backend responde con un código de error
export class ApiError extends Error {
    status: number;
    errores: ErrorDeCampo[];

    constructor(status: number, mensaje: string, errores: ErrorDeCampo[] = []) {
        super(mensaje);
        this.name = "ApiError";
        this.status = status;
        this.errores = errores;
    }
}

type Opciones = {
    method?: "GET" | "POST" | "PATCH" | "DELETE";
    body?: unknown;
    token?: string | null;
};

// Forma de los errores del backend: { mensaje, errores? }
type RespuestaDeError = {
    mensaje?: unknown;
    errores?: unknown;
};

const esErrorDeCampo = (valor: unknown): valor is ErrorDeCampo =>
    typeof valor === "object" &&
    valor !== null &&
    "campo" in valor &&
    "mensaje" in valor &&
    typeof valor.campo === "string" &&
    typeof valor.mensaje === "string";

export async function pedirApi<T>(ruta: string, opciones: Opciones = {}): Promise<T> {
    if (!API_URL) {
        throw new Error("Falta NEXT_PUBLIC_API_URL. Revisá el archivo frontend/.env.local");
    }

    const { method = "GET", body, token } = opciones;

    const headers: Record<string, string> = {};
    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }
    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    let respuesta: Response;
    try {
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    } catch {
        // fetch solo falla así si no hubo respuesta: backend apagado o sin internet
        throw new ApiError(0, "No pudimos conectarnos con el servidor. Intentá de nuevo en unos minutos.");
    }

    // Si la respuesta no trae JSON, queda null en vez de romper
    const datos: unknown = await respuesta.json().catch(() => null);

    if (!respuesta.ok) {
        // Mandamos un token y el backend lo rechazó: venció o no es válido.
        // El login también responde 401, pero ahí no se manda token, así que no entra acá.
        if (respuesta.status === 401 && token) {
            useSesionStore.getState().cerrarSesion();
            throw new ApiError(401, "Tu sesión venció. Ingresá de nuevo para continuar.");
        }

        const cuerpo = (datos ?? {}) as RespuestaDeError;
        const mensaje = typeof cuerpo.mensaje === "string" ? cuerpo.mensaje : "Ocurrió un error inesperado";
        const errores = Array.isArray(cuerpo.errores) ? cuerpo.errores.filter(esErrorDeCampo) : [];
        throw new ApiError(respuesta.status, mensaje, errores);
    }


    return datos as T;
}