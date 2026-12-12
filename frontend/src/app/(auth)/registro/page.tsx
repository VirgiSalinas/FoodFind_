import PanelMarca from "@/components/auth/PanelMarca";
import FormularioRegistro from "@/components/auth/FormularioRegistro";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Crear cuenta · KARU",
};

// Registro (T12). Si la cuenta se crea, la acción registrar redirige a /login con el email precargado.
export default function Registro() {
  return (
    <>
      <PanelMarca
        titulo="Tu opinión suma."
        bajada="Con tu cuenta podés puntuar cada plato que probaste y ayudar a otros a elegir dónde comer rico."
        beneficios={[
          "Una reseña por plato, de 0,5 a 5 estrellas",
          "Editá o borrá tus reseñas cuando quieras",
          "Gratis y en menos de un minuto",
        ]}
        tituloMobile="Sumate a KARU"
        bajadaMobile="Creá tu cuenta para puntuar platos y dejar reseñas."
      />
      <section className="flex flex-1 justify-center p-6 lg:items-center lg:p-12">
        <FormularioRegistro />
      </section>
    </>
  );
}