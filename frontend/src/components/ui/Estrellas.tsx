interface EstrellasProps {
    puntuacion?: number | null;
}

function normalizarPuntuacion(valor: number | null | undefined): number {
    if (typeof valor !== "number" || Number.isNaN(valor) || !Number.isFinite(valor)) {
        return 0;
    }
    const acotado = Math.min(5, Math.max(0, valor));
    return Math.round(acotado * 2) / 2;
}

function formatearDecimal(valor: number): string {
    return Number.isInteger(valor) ? String(valor) : valor.toFixed(1).replace(".", ",");
}

export function Estrellas({ puntuacion }: EstrellasProps) {
    const valor = normalizarPuntuacion(puntuacion);
    const sinDatos = valor === 0;
    const texto = sinDatos ? "Sin puntuación" : `${formatearDecimal(valor)} / 5`;

    return (
        <span
            role="img"
            aria-label={
                sinDatos
                    ? "Sin puntuación"
                    : `Puntuación: ${formatearDecimal(valor)} de 5`
            }
            className="inline-flex items-center gap-1.5"
        >
            <span className="inline-flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((estrella) => {
                    const llena = valor >= estrella;
                    const media = !llena && valor >= estrella - 0.5;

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