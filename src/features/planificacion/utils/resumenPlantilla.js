const TEMAS = [
  { clave: 'fitness', etiqueta: 'Fitness' },
  { clave: 'familiar', etiqueta: 'Familiar' },
  { clave: 'rapida', etiqueta: 'Rápida' },
  { clave: 'antojos', etiqueta: 'Antojos' },
];

const sinTildes = (texto = '') => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function temaDelPlan(nombre = '') {
  const texto = sinTildes(nombre);
  return TEMAS.find((tema) => texto.includes(tema.clave)) ?? { clave: 'principal', etiqueta: 'Equilibrada' };
}

export function resumirPlantilla(plan, recetas = []) {
  const asignaciones = plan?.asignaciones ?? [];
  const idsUnicos = [...new Set(asignaciones.map((item) => Number(item.idReceta)))];
  const recetasPlan = idsUnicos
    .map((id) => recetas.find((receta) => Number(receta.id) === id))
    .filter(Boolean);
  const dias = new Set(asignaciones.map((item) => item.dia)).size;
  const kcal = asignaciones.reduce((total, item) => {
    const receta = recetas.find((r) => Number(r.id) === Number(item.idReceta));
    return total + (Number(receta?.kcal) || 0);
  }, 0);

  return {
    fotos: recetasPlan.slice(0, 4),
    comidas: asignaciones.length,
    dias,
    kcal,
    tema: temaDelPlan(plan?.nombre),
  };
}
