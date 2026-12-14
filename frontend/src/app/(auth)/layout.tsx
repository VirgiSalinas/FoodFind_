// Layout de Login y Registro (grupo de rutas: no cambia la URL).
// Mobile: PanelMarca arriba y el formulario abajo.
// Desktop: dos columnas que ocupan toda la pantalla (panel 6/11, formulario 5/11).
// Cada página pone su <PanelMarca> con sus textos y su formulario.
export default function LayoutAuth({ children }: { children: React.ReactNode }) {
  return <main className="flex flex-1 flex-col lg:grid lg:grid-cols-[6fr_5fr]">{children}</main>;
}