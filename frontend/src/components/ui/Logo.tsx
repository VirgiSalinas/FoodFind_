import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  tamano?: "chico" | "grande";   // chico: Navbar · grande: panel de Login y Registro
  fondo?: "claro" | "oscuro";    // sobre qué color va el logo
  conLink?: boolean;             // true: es un link a Inicio
  cargaInmediata?: boolean;            // true si se ve apenas carga la página
};

// Clases completas (no armadas con variables) para que Tailwind las encuentre
const ALTO = {
  chico: "h-10",
  grande: "h-14",
} as const;

// Sobre fondo claro: letras verdes. Sobre fondo oscuro (verde): letras crema.
const IMAGEN = {
  claro: "/karu-logo.png",
  oscuro: "/karu-logo-claro.png",
} as const;

export default function Logo({ tamano = "chico", fondo = "claro", conLink = true, cargaInmediata = false }: LogoProps) {
  const imagen = (
    <Image
      src={IMAGEN[fondo]}
      alt={conLink ? "KARU, ir al inicio" : "KARU"}
      width={689}
      height={398}
      loading={cargaInmediata ? "eager" : "lazy"}
      className={`${ALTO[tamano]} w-auto`}
    />
  );

  if (!conLink) {
    return imagen;
  }

  return (
    <Link href="/" className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura">
      {imagen}
    </Link>
  );
}