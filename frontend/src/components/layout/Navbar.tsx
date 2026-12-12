import Logo from "@/components/ui/Logo";
import MenuUsuario from "@/components/layout/MenuUsuario";

export default function Navbar() {
  return (
    <header className="border-b border-crema-oscura bg-crema px-5 py-4 lg:px-20 lg:py-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Logo cargaInmediata />
          {}
          <p className="hidden text-[13px] text-carbon-suave lg:block">Descubrí dónde comer rico.</p>
        </div>
        <MenuUsuario />
      </div>
    </header>
  );
}