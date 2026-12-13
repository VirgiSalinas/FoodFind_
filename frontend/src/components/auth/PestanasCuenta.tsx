import Link from "next/link";

// Pestañas "Ingresar | Crear cuenta" de Login y Registro
export default function PestanasCuenta({ actual }: { actual: "login" | "registro" }) {
  const pestanas = [
    { href: "/login", texto: "Ingresar", clave: "login" },
    { href: "/registro", texto: "Crear cuenta", clave: "registro" },
  ] as const;

  return (
    <nav aria-label="Cuenta" className="grid grid-cols-2 rounded-full bg-crema-oscura p-1">
      {pestanas.map((pestana) => {
        const activa = pestana.clave === actual;
        return (
          <Link
            key={pestana.clave}
            href={pestana.href}
            aria-current={activa ? "page" : undefined}
            className={`flex h-11 items-center justify-center rounded-full font-titulo text-[15px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura ${
              activa ? "bg-superficie text-verde-monte shadow-sm" : "text-carbon-suave hover:text-verde-monte"
            }`}
          >
            {pestana.texto}
          </Link>
        );
      })}
    </nav>
  );
}