// Detalle del local (T16). El id llega desde la URL: /locales/<id>
export default async function DetalleLocal({ params }: PageProps<"/locales/[id]">) {
  const { id } = await params;
  return <p className="p-8">Local {id} · En construcción</p>;
}