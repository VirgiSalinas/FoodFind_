export function Hero() {
    return (
        <section aria-labelledby="titulo-hero" className="px-5 pt-8 pb-6 lg:px-20 lg:pt-12 lg:pb-8">
            <div>
                <p className="text-xs font-semibold tracking-wide text-terracota-oscura lg:text-sm">
                    <span className="lg:hidden">Descubrí dónde comer rico</span>
                    <span className="hidden lg:inline">Gastronomía del litoral</span>
                </p>

                <h1
                    id="titulo-hero"
                    className="mt-2 font-titulo text-3xl font-bold tracking-tight text-verde-monte lg:text-5xl"
                >
                    ¿Qué se te antoja hoy?
                </h1>

                <p className="mt-3 hidden max-w-2xl text-base text-carbon-suave lg:block">
                    Elegí una categoría y mirá los locales mejor puntuados por la comunidad.
                </p>
            </div>
        </section>
    );
}