"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login, type EstadoFormulario } from "@/app/(auth)/acciones";
import PestanasCuenta from "@/components/auth/PestanasCuenta";
import CampoTexto from "@/components/ui/CampoTexto";
import CampoPassword from "@/components/ui/CampoPassword";
import Alerta from "@/components/ui/Alerta";
import Boton from "@/components/ui/Boton";

const estadoInicial: EstadoFormulario = { mensaje: null, errores: [] };

type FormularioLoginProps = {
  emailInicial?: string;                                    // viene de Registro (cookie)
  aviso?: { tipo: "error" | "exito"; texto: string };        // viene de la URL
};

export default function FormularioLogin({ emailInicial, aviso }: FormularioLoginProps) {
  const [estado, accion, isPending] = useActionState(login, estadoInicial);

  // Error de un campo, tal como lo manda el Backend: [{ campo, mensaje }]
  const errorDe = (campo: string) => estado.errores.find((error) => error.campo === campo)?.mensaje;

  // El mensaje general se muestra solo si no hay errores por campo
  // (si los hay, el Backend manda además "Los datos enviados no son válidos", que no aporta)
  const mensajeGeneral = estado.errores.length === 0 ? estado.mensaje : null;

  return (
    <form action={accion} noValidate className="flex w-full max-w-[420px] flex-col gap-5">
      <PestanasCuenta actual="login" />

      {/* En mobile este título ya está en la cabecera verde */}
      <div className="hidden flex-col gap-1.5 lg:flex">
        <h2 className="font-titulo text-[32px] font-bold text-verde-monte">¡Hola de nuevo!</h2>
        <p className="text-carbon-suave">Ingresá para dejar tus reseñas.</p>
      </div>

      {/* El aviso de la URL se va cuando la persona intenta ingresar */}
      {aviso && !estado.mensaje && <Alerta tipo={aviso.tipo}>{aviso.texto}</Alerta>}

      <CampoTexto
        id="email"
        name="email"
        type="email"
        etiqueta="Email"
        placeholder="vos@ejemplo.com"
        autoComplete="email"
        defaultValue={estado.valores?.email ?? emailInicial}
        error={errorDe("email")}
      />
      <CampoPassword
        id="password"
        name="password"
        etiqueta="Contraseña"
        placeholder="Tu contraseña"
        autoComplete="current-password"
        error={errorDe("password")}
      />

      {mensajeGeneral && <Alerta>{mensajeGeneral}</Alerta>}

      <Boton type="submit" cargando={isPending} textoCargando="Ingresando…" className="w-full">
        Ingresar
      </Boton>

      <p className="text-center text-[15px] text-carbon-suave">
        ¿No tenés cuenta?{" "}
        <Link href="/registro" className="font-bold text-terracota-oscura hover:text-verde-monte">
          Creá una
        </Link>
      </p>
      <Link href="/" className="hidden self-center text-sm text-carbon-suave underline hover:text-verde-monte lg:block">
        Seguir sin cuenta y explorar locales
      </Link>
    </form>
  );
}