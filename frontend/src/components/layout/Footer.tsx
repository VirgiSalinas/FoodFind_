import { equipo } from "@/datos/equipo";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-crema-oscura px-5 py-6 lg:px-20 lg:py-7">
      <div className="flex flex-col gap-2 text-[13px] text-carbon-suave lg:flex-row lg:items-center lg:justify-between lg:text-sm">
        {/* Mobile: KARU y debajo el lema. Desktop: en una fila con un punto */}
        <p className="flex flex-col lg:flex-row lg:items-baseline lg:gap-2">
          <span className="font-marca text-xl text-verde-monte">KARU</span>
          <span aria-hidden="true" className="hidden lg:inline">·</span>
          <span>Descubrí dónde comer rico.</span>
        </p>

        <p className="hidden lg:block">Descubrimiento · Comunidad · Confianza · Gastronomía local</p>
      </div>

      {/* Créditos: link externo con <a>, en pestaña nueva */}
      <p className="mt-3 text-[13px] text-carbon-suave">
        Hecho por{" "}
        {equipo.map((persona, i) => (
          <span key={persona.nombre}>
            {persona.url ? (
              <a
                href={persona.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${persona.nombre} (se abre en una pestaña nueva)`}
                className="underline-offset-4 hover:underline focus-visible:underline"
              >
                {persona.nombre}
              </a>
            ) : (
              persona.nombre
            )}
            {i < equipo.length - 1 && " · "}
          </span>
        ))}
      </p>
    </footer>
  );
}