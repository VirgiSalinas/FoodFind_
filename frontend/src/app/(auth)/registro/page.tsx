import PanelMarca from "@/components/auth/PanelMarca";
// Registro. El formulario lo hace Ceci en la T12.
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
      <section className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <p className="text-carbon-suave">Formulario de registro · En construcción (T12)</p>
      </section>
    </>
  );
}