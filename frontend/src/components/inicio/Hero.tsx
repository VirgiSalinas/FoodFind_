export function Hero() {
    return (
        <section aria-labelledby="titulo-hero" className="px-5 pt-8 pb-6 md:px-20 md:pt-12 md:pb-8">
            <div className="mx-auto max-w-6xl">
                <p className="text-xs font-semibold tracking-wide text-terracota-oscura md:text-sm">
                    <span className="md:hidden">Descubrí dónde comer rico</span>
                    <span className="hidden md:inline">Gastronomía del litoral</span>
                </p>

                <h1
                    id="titulo-hero"
                    className="mt-2 font-titulo text-3xl font-bold tracking-tight text-verde-monte md:text-5xl"
                >
                    ¿Qué se te antoja hoy?
                </h1>

                <p className="mt-3 hidden max-w-2xl text-base text-carbon-suave md:block">
                    Elegí una categoría y mirá los locales mejor puntuados por la comunidad.
                </p>
            </div>
        </section>
    );
}