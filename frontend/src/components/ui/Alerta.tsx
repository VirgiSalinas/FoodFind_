type AlertaProps = {
  tipo?: "error" | "exito";
  children: React.ReactNode;
};

const ESTILOS = {
  error: "bg-error-fondo text-error",
  exito: "border-[1.5px] border-verde-monte bg-superficie text-verde-monte",
} as const;

// Mensaje general de un formulario (no de un campo): "Email o contraseña incorrectos", "Cuenta creada"...
export default function Alerta({ tipo = "error", children }: AlertaProps) {
  return (
    <p
      role={tipo === "error" ? "alert" : "status"}
      className={`flex items-center gap-2.5 rounded-[14px] px-3.5 py-3 text-sm ${ESTILOS[tipo]}`}
    >
      {tipo === "error" ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true" className="size-[18px] flex-none">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5M12 16h.01" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[18px] flex-none">
          <path d="m5 12 5 5 9-10" />
        </svg>
      )}
      <span>{children}</span>
    </p>
  );
}