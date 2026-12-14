interface EstrellasProps {
  puntuacion: number;
}

function formatearPuntuacion(valor: number): string {
  const acotado = Math.min(5, Math.max(0, valor));
  const redondeado = Math.round(acotado * 2) / 2;
  return Number.isInteger(redondeado)
    ? String(redondeado)
    : redondeado.toFixed(1).replace(".", ",");
}

export function Estrellas({ puntuacion }: EstrellasProps) {
  const acotado = Math.min(5, Math.max(0, puntuacion));
  const redondeado = Math.round(acotado * 2) / 2;
  const texto = formatearPuntuacion(redondeado);

  return (
    <span
      aria-label={`Puntuación: ${texto} de 5`}
      className="inline-flex items-center gap-1.5"
    >
      <span className="inline-flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((estrella) => {
          const llena = redondeado >= estrella;
          const media = !llena && redondeado >= estrella - 0.5;

          return (
            <span
              key={estrella}
              className="relative inline-flex h-5 w-5 items-center justify-center text-lg leading-none"
            >
              <span className="text-borde">★</span>
              {(llena || media) && (
                <span
                  style={{ width: llena ? "100%" : "50%" }}
                  className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden text-terracota-oscura"
                >
                  ★
                </span>
              )}
            </span>
          );
        })}
      </span>
      <span className="font-titulo text-sm font-semibold text-carbon">
        {texto}
      </span>
    </span>
  );
}