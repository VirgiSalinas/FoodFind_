// Botones chicos de Mi cuenta (Editar, Borrar, Cancelar, Guardar): 44 px de alto, el área táctil mínima.
// Se escriben completos para que Tailwind los detecte.
export const BOTON_CHICO =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 font-titulo text-[15px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracota-oscura disabled:cursor-not-allowed disabled:opacity-85";

export const BOTON_CHICO_PRIMARIO = `${BOTON_CHICO} bg-verde-monte text-crema hover:bg-carbon`;
export const BOTON_CHICO_SECUNDARIO = `${BOTON_CHICO} border-[1.5px] border-verde-monte text-verde-monte hover:bg-crema-oscura`;
