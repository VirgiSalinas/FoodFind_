import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

// Layout de las páginas con Navbar y Footer: Inicio, Detalle del local y Mi cuenta.
// Login y Registro están en el grupo (auth) y no pasan por acá.
export default function LayoutPrincipal({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
}