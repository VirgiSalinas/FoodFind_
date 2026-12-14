"use client";

import { useActionState, useEffect, useState } from "react";
import Link from "next/link";

import { crearResena } from "@/app/(principal)/acciones-resena";
import type { EstadoCrearResena } from "@/app/(principal)/acciones-resena";

import type { Categoria } from "@/tipos/categoria";
import type { Local } from "@/tipos/local";
import type { Plato } from "@/tipos/plato";

import { useSesionStore } from "@/store/useSesionStore";

import Alerta from "@/components/ui/Alerta";
import Boton from "@/components/ui/Boton";
import { ElegirEstrellas } from "@/components/ui/ElegirEstrellas";

type FormularioResenaProps = {
    locales: Local[];
    categorias: Categoria[];
    platos: Plato[];
    // Detalle del local: el local ya viene elegido y no se muestra su selector
    localFijo?: Local;
};

const ESTADO_INICIAL: EstadoCrearResena = {
    ok: false,
    mensaje: null,
    errores: [],
};

const FOCO =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura";

export default function FormularioResena({
    locales,
    categorias,
    platos,
    localFijo,
}: FormularioResenaProps) {
    const usuario = useSesionStore((estado) => estado.usuario);

    const [platoId, setPlatoId] = useState("");
    const [localId, setLocalId] = useState(localFijo?._id ?? "");
    const [categoriaId, setCategoriaId] = useState("");
    const [comentario, setComentario] = useState("");
    // Cambia después de cada reseña publicada: con key={vuelta}, ElegirEstrellas arranca de cero
    const [vuelta, setVuelta] = useState(0);

    // Si la reseña se publicó, el formulario se vacía (en el detalle, el local queda elegido)
    const [estado, accion, isPending] = useActionState(
        async (anterior: EstadoCrearResena, datos: FormData) => {
            const resultado = await crearResena(anterior, datos);
            if (resultado.ok) {
                setLocalId(localFijo?._id ?? "");
                setCategoriaId("");
                setPlatoId("");
                setComentario("");
                setVuelta((v) => v + 1);
            }
            return resultado;
        },
        ESTADO_INICIAL
    );

    useEffect(() => {
        // "Reseñar" de cada plato (Detalle del local) lleva a #resenar-<id del plato>:
        // se eligen solos la categoría y el plato, se baja al formulario y queda el foco en la reseña
        function elegirPlatoDeLaUrl() {
            const coincidencia = window.location.hash.match(/^#resenar-([0-9a-fA-F]{24})$/);
            const plato = coincidencia && platos.find((p) => p._id === coincidencia[1]);
            if (!plato) return;

            setLocalId(plato.local);
            setCategoriaId(plato.categoria);
            setPlatoId(plato._id);

            document.getElementById("resenar")?.scrollIntoView({ behavior: "smooth", block: "start" });
            document.getElementById("resena-comentario")?.focus({ preventScroll: true });

            // Se limpia la URL: así, tocar "Reseñar" del mismo plato otra vez vuelve a funcionar
            history.replaceState(null, "", window.location.pathname + window.location.search);
        }

        elegirPlatoDeLaUrl();
        window.addEventListener("hashchange", elegirPlatoDeLaUrl);
        return () => window.removeEventListener("hashchange", elegirPlatoDeLaUrl);
    }, [platos]);

    function errorDe(campo: string) {
        return estado.errores.find((error) => error.campo === campo)?.mensaje;
    }

    // Las categorías disponibles dependen del local seleccionado.
    const categoriasDelLocal = categorias.filter((categoria) =>
        platos.some(
            (plato) =>
                plato.local === localId && plato.categoria === categoria._id
        )
    );

    // Los platos dependen del local y de la categoría seleccionados.
    const platosDisponibles = platos.filter(
        (plato) =>
            plato.local === localId && plato.categoria === categoriaId
    );

    function cambiarLocal(nuevoLocal: string) {
        setLocalId(nuevoLocal);
        setCategoriaId("");
        setPlatoId("");
    }

    function cambiarCategoria(nuevaCategoria: string) {
        setCategoriaId(nuevaCategoria);
        setPlatoId("");
    }

    // Textos según dónde está el formulario: Inicio o Detalle del local
    const titulo = localFijo ? `Reseñá un plato de ${localFijo.nombre}` : "Dejá tu reseña";
    const bajada = localFijo
        ? "El local ya está elegido. Una reseña por plato."
        : "Elegí un local y contale a la comunidad qué te pareció su plato.";

    // Sin sesión no se permite publicar.
    if (!usuario) {
        return (
            <aside
                id="resenar"
                aria-labelledby="titulo-resenar"
                className="flex flex-col gap-5 rounded-3xl bg-verde-monte p-6 text-crema scroll-mt-6 lg:sticky lg:top-6 lg:rounded-[28px] lg:p-7"
            >
                <div className="flex flex-col gap-2">
                    <h2
                        id="titulo-resenar"
                        className="font-titulo text-xl font-semibold lg:text-[26px]"
                    >
                        {titulo}
                    </h2>

                    <p className="text-sm leading-relaxed opacity-85">
                        Compartí tu experiencia y ayudá a otras personas a elegir dónde
                        comer rico.
                    </p>
                </div>

                <div className="rounded-[18px] border border-crema/20 bg-crema/10 p-4">
                    <p className="text-sm leading-relaxed">
                        Para publicar necesitás ingresar.
                    </p>

                    <Link
                        href="/login"
                        className={`mt-3 inline-flex h-11 items-center justify-center rounded-full bg-crema px-5 font-titulo text-sm font-semibold text-verde-monte transition-colors hover:bg-crema-oscura ${FOCO}`}
                    >
                        Ingresar a mi cuenta
                    </Link>
                </div>
            </aside>
        );
    }

    return (
        <aside
            id="resenar"
            aria-labelledby="titulo-resenar"
            className="flex flex-col gap-5 rounded-3xl bg-verde-monte p-6 text-crema scroll-mt-6 lg:sticky lg:top-6 lg:rounded-[28px] lg:p-7"
        >
            <div className="flex flex-col gap-2">
                <h2
                    id="titulo-resenar"
                    className="font-titulo text-xl font-semibold lg:text-[26px]"
                >
                    {titulo}
                </h2>

                <p className="text-sm leading-relaxed opacity-85">
                    {bajada}
                </p>
            </div>

            {estado.mensaje && (
                <Alerta tipo={estado.ok ? "exito" : "error"}>
                    {estado.mensaje}
                </Alerta>
            )}

            <form action={accion} noValidate className="flex flex-col gap-5">
                {/* Local: en el detalle ya está elegido y viaja oculto */}
                {localFijo ? (
                    <input type="hidden" name="local" value={localFijo._id} />
                ) : (
                    <div className="flex flex-col gap-1.5">
                        <label htmlFor="resena-local" className="text-sm font-bold">
                            Local
                        </label>

                        <select
                            id="resena-local"
                            name="local"
                            value={localId}
                            onChange={(e) => cambiarLocal(e.target.value)}
                            aria-invalid={Boolean(errorDe("local"))}
                            aria-describedby={errorDe("local") ? "resena-local-error" : undefined}
                            className="h-[50px] w-full min-w-0 rounded-[14px] border border-borde bg-superficie px-3 text-sm text-carbon outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
                        >
                            <option value="">Seleccioná un local</option>

                            {locales.map((local) => (
                                <option key={local._id} value={local._id}>
                                    {local.nombre}
                                </option>
                            ))}
                        </select>

                        {errorDe("local") && (
                            <p id="resena-local-error" className="text-sm text-error-fondo">
                                {errorDe("local")}
                            </p>
                        )}
                    </div>
                )}

                {/* Categoría */}
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="resena-categoria" className="text-sm font-bold">
                        Tipo de comida
                    </label>

                    <select
                        id="resena-categoria"
                        name="categoria"
                        value={categoriaId}
                        onChange={(e) => cambiarCategoria(e.target.value)}
                        disabled={!localId || categoriasDelLocal.length === 0}
                        aria-invalid={Boolean(errorDe("categoria"))}
                        aria-describedby={
                            errorDe("categoria") ? "resena-categoria-error" : undefined
                        }
                        className="h-[50px] w-full min-w-0 rounded-[14px] border border-borde bg-superficie px-3 text-sm text-carbon outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <option value="">
                            {!localId
                                ? "Primero seleccioná un local"
                                : categoriasDelLocal.length === 0
                                    ? "No hay categorías disponibles"
                                    : "Seleccioná un tipo de comida"}
                        </option>

                        {categoriasDelLocal.map((categoria) => (
                            <option key={categoria._id} value={categoria._id}>
                                {categoria.nombre}
                            </option>
                        ))}
                    </select>

                    {errorDe("categoria") && (
                        <p
                            id="resena-categoria-error"
                            className="text-sm text-error-fondo"
                        >
                            {errorDe("categoria")}
                        </p>
                    )}
                </div>

                {/* Plato */}
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="resena-plato" className="text-sm font-bold">
                        Plato
                    </label>

                    <select
                        id="resena-plato"
                        name="plato"
                        value={platoId}
                        onChange={(e) => setPlatoId(e.target.value)}
                        disabled={!categoriaId || platosDisponibles.length === 0}
                        aria-invalid={Boolean(errorDe("plato"))}
                        aria-describedby={
                            errorDe("plato") ? "resena-plato-error" : undefined
                        }
                        className="h-[50px] w-full min-w-0 rounded-[14px] border border-borde bg-superficie px-3 text-sm text-carbon outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <option value="">
                            {!categoriaId
                                ? "Primero seleccioná un tipo de comida"
                                : "Seleccioná un plato"}
                        </option>

                        {platosDisponibles.map((plato) => (
                            <option key={plato._id} value={plato._id}>
                                {plato.nombre}
                            </option>
                        ))}
                    </select>

                    {errorDe("plato") && (
                        <p id="resena-plato-error" className="text-sm text-error-fondo">
                            {errorDe("plato")}
                        </p>
                    )}
                </div>

                {/* Puntuación */}
                <fieldset
                    aria-invalid={errorDe("puntuacion") ? true : undefined}
                    aria-describedby={errorDe("puntuacion") ? "resena-puntuacion-error" : undefined}
                    className="flex flex-col gap-2"
                >
                    <legend className="text-sm font-bold">Tu puntuación</legend>

                    <ElegirEstrellas key={vuelta} />

                    <p className="text-xs leading-relaxed opacity-85">
                        Tocá la mitad de una estrella para medio punto.
                    </p>

                    {errorDe("puntuacion") && (
                        <p id="resena-puntuacion-error" className="text-sm text-error-fondo">
                            {errorDe("puntuacion")}
                        </p>
                    )}
                </fieldset>

                {/* Comentario */}
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="resena-comentario" className="text-sm font-bold">
                        Tu reseña
                    </label>

                    <textarea
                        id="resena-comentario"
                        name="comentario"
                        rows={5}
                        minLength={10}
                        maxLength={200}
                        value={comentario}
                        onChange={(e) => setComentario(e.target.value)}
                        placeholder="Contanos qué te pareció el plato..."
                        aria-invalid={Boolean(errorDe("comentario"))}
                        aria-describedby={
                            errorDe("comentario")
                                ? "resena-comentario-error"
                                : "resena-comentario-ayuda"
                        }
                        className="w-full resize-y rounded-[14px] border border-borde bg-superficie p-3 text-sm text-carbon outline-none placeholder:text-carbon-suave focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
                    />

                    <div className="flex items-center justify-between gap-3 text-xs">
                        <p
                            id={
                                errorDe("comentario")
                                    ? "resena-comentario-error"
                                    : "resena-comentario-ayuda"
                            }
                            className={
                                errorDe("comentario")
                                    ? "text-error-fondo"
                                    : "opacity-85"
                            }
                        >
                            {errorDe("comentario") ?? "Mínimo 10 caracteres."}
                        </p>

                        <span
                            aria-live="polite"
                            className="shrink-0 font-semibold tabular-nums"
                        >
                            {comentario.length}/200
                        </span>
                    </div>
                </div>

                <Boton
                    type="submit"
                    cargando={isPending}
                    textoCargando="Publicando reseña…"
                    variante="claro"
                    className="w-full"
                >
                    Publicar reseña
                </Boton>
            </form>
        </aside>
    );
}