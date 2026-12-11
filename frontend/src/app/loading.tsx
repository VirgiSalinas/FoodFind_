export default function Cargando() {
    return (
        <div role="status" className="flex flex-1 flex-col gap-6 px-5 py-10 md:px-20">
            <span className="sr-only">Cargando...</span>
            <div className="h-10 w-2/3 max-w-md rounded-2xl bg-crema-oscura motion-safe:animate-pulse" />
            <div className="h-5 w-1/2 max-w-sm rounded-xl bg-crema-oscura motion-safe:animate-pulse" />
            <div className="grid gap-4 md:grid-cols-3">
                <div className="h-40 rounded-2xl bg-crema-oscura motion-safe:animate-pulse" />
                <div className="h-40 rounded-2xl bg-crema-oscura motion-safe:animate-pulse" />
                <div className="h-40 rounded-2xl bg-crema-oscura motion-safe:animate-pulse" />
            </div>
        </div>
    )
}