// Se muestra mientras el servidor pide los datos del local (T16).
// Bloques con la forma de la pantalla, en crema-oscura, como pide la guía.
const BLOQUE = "rounded-[18px] bg-crema-oscura motion-safe:animate-pulse";

export default function CargandoLocal() {
  return (
    <div role="status" className="flex flex-col gap-6 pb-10 lg:gap-8">
      <div className={`${BLOQUE} hidden h-5 w-64 lg:mx-20 lg:mt-8 lg:block`} />
      <div className="h-56 bg-crema-oscura motion-safe:animate-pulse sm:h-72 lg:mx-20 lg:h-80 lg:rounded-[28px]" />

      <div className="flex flex-col gap-3 px-5 lg:px-20">
        <div className={`${BLOQUE} h-6 w-28`} />
        <div className={`${BLOQUE} h-10 w-3/4 max-w-md lg:h-14`} />
        <div className={`${BLOQUE} h-5 w-56`} />
      </div>

      <div className="grid gap-8 px-5 lg:grid-cols-[minmax(0,1fr)_420px] lg:px-20">
        <div className="flex flex-col gap-3">
          <div className={`${BLOQUE} h-24`} />
          <div className={`${BLOQUE} h-24`} />
          <div className={`${BLOQUE} h-24`} />
        </div>
        <div className="hidden h-80 rounded-[28px] bg-crema-oscura motion-safe:animate-pulse lg:block" />
      </div>

      <span className="sr-only">Cargando el local…</span>
    </div>
  );
}
