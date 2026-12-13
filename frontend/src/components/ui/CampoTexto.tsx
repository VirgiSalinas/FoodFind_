type CampoTextoProps = React.ComponentProps<"input"> & {
  id: string;                 // obligatorio: une el label con el input
  name: string;               // obligatorio: la Server Action lee el valor con formData.get(name)
  etiqueta: string;           // texto del label
  error?: string;             // mensaje de error de este campo (lo manda el Backend)
  ayuda?: string;             // texto de ayuda, por ejemplo "Mínimo 8 caracteres"
  accion?: React.ReactNode;   // algo para poner al final de la caja (CampoPassword pone el ojo)
};

// Mensaje de error con ícono. Lo usan los campos; el id lo une al input con aria-describedby.
export function MensajeError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm leading-snug text-error">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" className="mt-px size-4 flex-none">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16h.01" />
      </svg>
      {children}
    </p>
  );
}

export default function CampoTexto({ id, etiqueta, error, ayuda, accion, type = "text", className = "", ...resto }: CampoTextoProps) {
  const idError = `${id}-error`;
  const idAyuda = `${id}-ayuda`;

  // aria-describedby puede apuntar a varios ids separados por espacio
  const describedBy = [error && idError, ayuda && idAyuda].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-sm font-bold">
        {etiqueta}
      </label>

      {/* La caja: el foco se ve en todo el contenedor (focus-within), incluido el botón del ojo */}
      <div
        className={`flex h-[52px] items-center rounded-[14px] border-[1.5px] bg-superficie pl-4 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-terracota-oscura ${
          accion ? "pr-1" : "pr-4"
        } ${error ? "border-error" : "border-borde"}`}
      >
        <input
          id={id}
          type={type}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="min-w-0 flex-1 bg-transparent text-base text-carbon outline-none placeholder:text-carbon-suave"
          {...resto}
        />
        {accion}
      </div>

      {ayuda && !error && (
        <p id={idAyuda} className="text-[13px] text-carbon-suave">
          {ayuda}
        </p>
      )}
      {error && <MensajeError id={idError}>{error}</MensajeError>}
    </div>
  );
}