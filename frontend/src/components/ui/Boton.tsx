type BotonProps = React.ComponentProps<"button"> & {
  variante?: "primario" | "secundario" | "claro";
  cargando?: boolean;
  textoCargando?: string; // en gerundio: "Ingresando…", "Creando cuenta…"
};

const VARIANTES = {
  primario: "bg-verde-monte text-crema hover:bg-carbon",
  secundario: "border-[1.5px] border-verde-monte bg-transparent text-verde-monte hover:bg-crema-oscura",
    // Sobre fondo verde (formulario de reseña)
  claro: "bg-crema text-verde-monte hover:bg-crema-oscura",
} as const;

export default function Boton({
  variante = "primario",
  cargando = false,
  textoCargando,
  type = "button",
  disabled,
  className = "",
  children,
  ...resto
}: BotonProps) {
  return (
    <button
      type={type}
      disabled={disabled || cargando}
      aria-busy={cargando}
      className={`inline-flex h-14 items-center justify-center gap-2.5 rounded-full px-6 font-titulo text-[17px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura disabled:cursor-not-allowed disabled:opacity-85 ${VARIANTES[variante]} ${className}`}
      {...resto}
    >
      {cargando && (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          aria-hidden="true"
          className="size-5 motion-safe:animate-spin"
        >
          <path d="M21 12a9 9 0 1 1-6.2-8.6" />
        </svg>
      )}
      {cargando && textoCargando ? textoCargando : children}
    </button>
  );
}