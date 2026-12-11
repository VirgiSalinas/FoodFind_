import Link from "next/link";
import Logo from "@/components/ui/Logo";


export default function NoEncontrado() {
    return (
        <main className="flex flex-1 flex-col items-center justify-center gap-6 px-5 py-16 text-center">
            <Logo cargaInmediata />
            <p aria-hidden="true" className="font-titulo text-7xl font-bold text-terracota-oscura">
                404
            </p>
            <h1 className="font-titulo text-3xl font-bold text-verde-monte">No encontramos esta página</h1>
            <p className="max-w-md text-carbon-suave">
                Puede que el link esté mal escrito o que el local ya no exista.
            </p>
            <Link
                href="/"
                className="inline-flex h-14 items-center justify-center rounded-full bg-verde-monte px-6 font-titulo text-[17px] font-semibold text-crema transition-colors hover:bg-carbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura"
            >
                Volver al inicio
            </Link>
        </main>
    );
}
