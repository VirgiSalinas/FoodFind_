import { cookies } from "next/headers";
import PanelMarca from "@/components/auth/PanelMarca";
import FormularioLogin from "@/components/auth/FormularioLogin";
import type { Metadata } from "next";

// Mensajes según cómo se llegó al login
const AVISOS = {
  cuentaCreada: { tipo: "exito", texto: "¡Cuenta creada! Ingresá con tu email y contraseña." },
  sesionVencida: { tipo: "error", texto: "Tu sesión venció. Ingresá de nuevo para continuar." },
} as const;

export const metadata: Metadata = {
  title: "Ingresar · KARU",
};

export default async function Login({ searchParams }: PageProps<"/login">) {
  const { cuenta, sesion } = await searchParams;

  // La acción registrar deja el email en esta cookie (vence a los 5 minutos)
  const emailRegistro = (await cookies()).get("karu-email-registro")?.value;

  const aviso =
    cuenta === "creada" ? AVISOS.cuentaCreada : sesion === "vencida" ? AVISOS.sesionVencida : undefined;

  return (
    <>
      <PanelMarca
        titulo="Descubrí dónde comer rico."
        bajada="Entrá a tu cuenta para puntuar platos, contar qué te pareció cada lugar y ayudar a la comunidad a elegir mejor."
        beneficios={[
          "Locales de la región, elegidos por la gente",
          "Reseñas reales, una por plato",
          "Gastronomía local con sabor a litoral",
        ]}
        tituloMobile="¡Hola de nuevo!"
        bajadaMobile="¿Qué se te antoja hoy? Ingresá y contale a la comunidad."
      />
      <section className="flex flex-1 justify-center p-6 lg:items-center lg:p-12">        <FormularioLogin emailInicial={emailRegistro} aviso={aviso} />
      </section>
    </>
  );
}