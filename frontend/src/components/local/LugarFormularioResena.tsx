type LugarFormularioResenaProps = {
  nombreLocal: string;
};

// Columna "Reseñá un plato de <local>" del lienzo.
// El formulario es el de "Dejá tu reseña" (T15, Gabi): cuando esté en develop se pone acá,
// con el local ya elegido. Mientras tanto queda el lugar armado con el título del lienzo.
export default function LugarFormularioResena({ nombreLocal }: LugarFormularioResenaProps) {
  return (
    <aside
      id="resenar"
      aria-labelledby="titulo-resenar"
      className="flex scroll-mt-6 flex-col gap-2 rounded-3xl bg-verde-monte p-6 text-crema lg:sticky lg:top-6 lg:rounded-[28px] lg:p-7"
    >
      <h2 id="titulo-resenar" className="font-titulo text-xl font-semibold leading-snug lg:text-[26px]">
        Reseñá un plato de {nombreLocal}
      </h2>
      <p className="text-sm opacity-85 lg:text-[15px]">El local ya está elegido. Una reseña por plato.</p>
      {/* FormularioResena (T15) */}
    </aside>
  );
}

// Mobile: botón fijo abajo que lleva al formulario (en mobile va al final de la página)
export function BotonResenarMobile() {
  return (
    <div className="sticky bottom-0 z-10 border-t border-crema-oscura bg-crema/95 px-5 py-3 lg:hidden">
      <a
        href="#resenar"
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-verde-monte font-titulo text-[15px] font-semibold text-crema hover:bg-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px]">
          <path d="m12 3 2.6 5.5 6 .8-4.4 4.2 1.1 6L12 16.6l-5.3 2.9 1.1-6L3.4 9.3l6-.8z" />
        </svg>
        Reseñar un plato
      </a>
    </div>
  );
}
