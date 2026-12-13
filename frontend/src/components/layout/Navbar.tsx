import Logo from "@/components/ui/Logo";
import MenuUsuario from "@/components/layout/MenuUsuario";
import { obtenerUsuario } from "@/lib/sesion";

// Server Component asíncrono: lee la sesión en el servidor y se la pasa a MenuUsuario.
export default async function Navbar() {
  const usuario = await obtenerUsuario();

  return (
    <header className="border-b border-crema-oscura bg-crema px-5 py-4 lg:px-20 lg:py-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo cargaInmediata />
          {/* El lema solo se ve en desktop */}
          <p className="hidden text-[13px] text-carbon-suave lg:block">Descubrí dónde comer rico.</p>
        </div>
        <MenuUsuario usuario={usuario} />
      </div>
    </header>
  );
}