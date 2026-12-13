import Link from "next/link";
import Logo from "@/components/ui/Logo";

type PanelMarcaProps = {
  // Desktop: panel verde a la izquierda
  titulo: string;
  bajada: string;
  beneficios: string[];
  // Mobile: cabecera verde arriba del formulario
  tituloMobile: string;
  bajadaMobile: string;
};

export default function PanelMarca({ titulo, bajada, beneficios, tituloMobile, bajadaMobile }: PanelMarcaProps) {
  return (
    <section className="relative flex flex-col gap-6 overflow-hidden rounded-b-[32px] bg-verde-monte px-6 pt-6 pb-9 text-crema lg:justify-between lg:rounded-none lg:px-[72px] lg:py-14">
      {/* Círculos decorativos: aria-hidden porque no aportan información */}
      <span aria-hidden="true" className="absolute -right-[70px] -top-[70px] size-[200px] rounded-full bg-terracota lg:-right-[120px] lg:-top-[120px] lg:size-[420px] lg:opacity-90" />
      <span aria-hidden="true" className="absolute right-[60px] top-[110px] size-14 rounded-full bg-maiz lg:right-[140px] lg:top-[220px] lg:size-[120px]" />
      <span aria-hidden="true" className="absolute -bottom-40 -left-20 hidden size-[360px] rounded-full border-[40px] border-crema opacity-[0.12] lg:block" />

      {/* ---------- MOBILE ---------- */}
      <Link
        href="/"
        aria-label="Volver al inicio"
        className="relative flex size-11 items-center justify-center rounded-full bg-crema/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maiz lg:hidden"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5">
          <path d="m15 18-6-6 6-6" />
        </svg>
      </Link>

      <div className="relative flex flex-col gap-3 lg:hidden">
        <div className="self-start">
          <Logo fondo="oscuro" tamano="grande" conLink={false} cargaInmediata />
        </div>
        <h1 className="font-titulo text-[30px] font-bold leading-[1.1]">{tituloMobile}</h1>
        <p className="text-[15px] opacity-90">{bajadaMobile}</p>
      </div>

      {/* ---------- DESKTOP ---------- */}
      <div className="relative hidden self-start lg:block">
        <Logo fondo="oscuro" tamano="grande" cargaInmediata />
      </div>

      <div className="relative hidden max-w-[520px] flex-col gap-5 lg:flex">
        <h1 className="font-titulo text-6xl font-bold leading-[1.05]">{titulo}</h1>
        <p className="text-[19px] leading-normal opacity-90">{bajada}</p>
        <ul className="mt-2 flex flex-col gap-3.5">
          {beneficios.map((beneficio) => (
            <li key={beneficio} className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-maiz text-verde-monte">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
                  <path d="m5 12 5 5 9-10" />
                </svg>
              </span>
              {beneficio}
            </li>
          ))}
        </ul>
      </div>

      <span className="relative hidden text-sm opacity-80 lg:block">Descubrimiento · Comunidad · Confianza</span>
    </section>
  );
}