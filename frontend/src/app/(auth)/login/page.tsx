import PanelMarca from "@/components/auth/PanelMarca";

// Login. El formulario llega en la T11.
export default function Login() {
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
      <section className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <p className="text-carbon-suave">Formulario de ingreso · En construcción (T11)</p>
      </section>
    </>
  );
}