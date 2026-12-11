// Se muestra mientras el servidor arma una página de (principal): Inicio, Detalle, Mi cuenta.
// Con los datos de ejemplo casi no se ve; con la API (T18) aparece mientras llegan los datos.
export default function Cargando() {
  return (
    <div role="status" className="flex flex-col gap-6 px-5 py-8 lg:px-20">
      <div className="h-8 w-48 rounded-lg bg-crema-oscura motion-safe:animate-pulse" />
      <div className="h-72 rounded-[28px] bg-crema-oscura motion-safe:animate-pulse" />
      <div className="h-24 rounded-[18px] bg-crema-oscura motion-safe:animate-pulse" />
      <span className="sr-only">Cargando…</span>
    </div>
  );
}