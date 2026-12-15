export function recetasParecidas(receta, recetas = [], limite = 3) {
  if (!receta) return []
  const otras = recetas.filter((item) => item.id !== receta.id)
  const puntaje = (item) =>
    (item.categoria === receta.categoria ? 2 : 0) + (item.marca === receta.marca ? 1 : 0)
  return otras
    .map((item) => ({ item, puntos: puntaje(item) }))
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, limite)
    .map(({ item }) => item)
}
