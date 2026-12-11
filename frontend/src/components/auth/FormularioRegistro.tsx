"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { registrar, type EstadoFormulario } from "@/app/(auth)/acciones";
import PestanasCuenta from "@/components/auth/PestanasCuenta";
import CampoTexto from "@/components/ui/CampoTexto";
import CampoPassword from "@/components/ui/CampoPassword";
import Alerta from "@/components/ui/Alerta";
import Boton from "@/components/ui/Boton";

const estadoInicial: EstadoFormulario = { mensaje: null, errores: [] };

export default function FormularioRegistro() {
  // La acción registrar valida los datos (con los mensajes del lienzo) y crea la cuenta
  const [estado, accion, isPending] = useActionState(registrar, estadoInicial);

  // Campos que la persona tocó después del último envío: su error deja de mostrarse (sección 9)
  const [editados, setEditados] = useState<string[]>([]);

  const errorDe = (campo: string) =>
    editados.includes(campo) ? undefined : estado.errores.find((error) => error.campo === campo)?.mensaje;

  // Error general (500, sin conexión): solo si no hay errores por campo
  const mensajeGeneral = estado.errores.length === 0 ? estado.mensaje : null;

  function alEditar(evento: React.FormEvent<HTMLFormElement>) {
    const campo = (evento.target as HTMLInputElement).name;
    if (campo && !editados.includes(campo)) setEditados([...editados, campo]);
  }

  return (
    <form
      action={accion}
      onSubmit={() => setEditados([])}
      onInput={alEditar}
      noValidate
      className="flex w-full max-w-[420px] flex-col gap-5"
    >
      <PestanasCuenta actual="registro" />

      {/* En mobile este título ya está en la cabecera verde */}
      <div className="hidden flex-col gap-1.5 lg:flex">
        <h2 className="font-titulo text-[32px] font-bold text-verde-monte">Sumate a KARU</h2>
        <p className="text-carbon-suave">Creá tu cuenta para puntuar platos y dejar reseñas.</p>
      </div>

      <CampoTexto
        id="nombre"
        name="nombre"
        etiqueta="Nombre"
        placeholder="Cómo querés que te vean"
        autoComplete="name"
        defaultValue={estado.valores?.nombre}
        error={errorDe("nombre")}
      />
      <CampoTexto
        id="email"
        name="email"
        type="email"
        etiqueta="Email"
        placeholder="vos@ejemplo.com"
        autoComplete="email"
        defaultValue={estado.valores?.email}
        error={errorDe("email")}
      />
      <CampoPassword
        id="password"
        name="password"
        etiqueta="Contraseña"
        placeholder="Creá una contraseña"
        autoComplete="new-password"
        ayuda="Entre 8 y 72 caracteres."
        error={errorDe("password")}
      />

      {/* 409: el email ya tiene cuenta. Se va al corregir el email, como los errores de campo */}
      {estado.emailRegistrado && !editados.includes("email") && (
        <Alerta>
          Ese email ya está registrado.{" "}
          <Link href="/login" className="font-bold underline hover:text-verde-monte">
            Ingresá con tu cuenta
          </Link>
          .
        </Alerta>
      )}
      {mensajeGeneral && <Alerta>No pudimos crear tu cuenta. Probá de nuevo en un rato.</Alerta>}

      <Boton type="submit" cargando={isPending} textoCargando="Creando cuenta…" className="w-full">
        Crear cuenta
      </Boton>

      <p className="text-center text-[15px] text-carbon-suave">
        ¿Ya tenés cuenta?{" "}
        <Link href="/login" className="font-bold text-terracota-oscura hover:text-verde-monte">
          Ingresá
        </Link>
      </p>
      {/* En Registro se ve también en mobile (tablero Crear cuenta · Mobile); en Login va oculto */}
      <Link href="/" className="self-center text-sm text-carbon-suave underline hover:text-verde-monte">
        Seguir sin cuenta y explorar locales
      </Link>
    </form>
  );
}
