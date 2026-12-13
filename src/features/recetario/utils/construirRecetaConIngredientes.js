export const construirRecetaConIngredientes = (datosReceta, ingredientes = []) => ({
  ...datosReceta,
  ingredientes: ingredientes.map(({ nombre, productoId, ...ingrediente }) => ({
    ...ingrediente,
    ...(productoId.startsWith('ingrediente-') ? {} : { productoId }),
    nombreIngrediente: ingrediente.nombreIngrediente ?? nombre,
  })),
});