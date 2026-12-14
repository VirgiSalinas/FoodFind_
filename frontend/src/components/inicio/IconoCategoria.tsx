// Ícono de cada categoría según el campo "icono" que guarda el Backend
// (hamburguesa, lomo, milanesa, pizza). Si llega uno que no está acá, no se muestra nada.
const DIBUJOS: Record<string, React.ReactNode> = {
  hamburguesa: (
    <>
      <path d="M4 11c0-3.9 3.6-7 8-7s8 3.1 8 7z" />
      <path d="M3 14.5c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0" />
      <path d="M5 17.5h14v.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 5 18z" />
    </>
  ),
  lomo: (
    <>
      <path d="M2 10.5C2 9.1 3.1 8 4.5 8h15c1.4 0 2.5 1.1 2.5 2.5v.5H2z" />
      <path d="M2.5 13.5c1.5-.8 3-.8 4.5 0s3 .8 4.5 0 3-.8 4.5 0 3 .8 4.5 0" />
      <path d="M3 16h18" />
      <path d="M3 18.5h18v.2a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 18.7z" />
    </>
  ),
  milanesa: (
    <>
      <path d="M2.5 14c0-3.6 3.4-6.5 7.5-6.5s7.5 2.9 7.5 6.5-3.4 6.5-7.5 6.5-7.5-2.9-7.5-6.5z" />
      <path d="M7 12h.01M10 15h.01M13 12.5h.01M8 17h.01M12.5 17.5h.01" />
      <circle cx="18.5" cy="6" r="3" />
      <path d="M18.5 3v6M15.5 6h6" />
    </>
  ),
  pizza: (
    <>
      <path d="M12 21 3.5 7a16 16 0 0 1 17 0z" />
      <path d="M5.3 10a13 13 0 0 1 13.4 0" />
      <circle cx="10.5" cy="12.5" r="1" />
      <circle cx="13.5" cy="15.5" r="1" />
    </>
  ),
};

type IconoCategoriaProps = {
  icono?: string;
  className?: string;
};

export default function IconoCategoria({ icono, className = "" }: IconoCategoriaProps) {
  const dibujo = icono ? DIBUJOS[icono] : undefined;
  if (!dibujo) return null;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {dibujo}
    </svg>
  );
}