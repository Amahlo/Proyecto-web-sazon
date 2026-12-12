const normalizar = (texto = '') =>
  String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

export const buscarRecetas = (recetas = [], consulta = '') => {
  const termino = normalizar(consulta);
  if (!termino) return recetas;
  return recetas.filter(
    (receta) => normalizar(receta.nombre).includes(termino) || normalizar(receta.marca).includes(termino),
  );
};
