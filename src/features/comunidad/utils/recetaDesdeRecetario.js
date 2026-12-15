export function recetaDesdeRecetario(entrada) {
  const minutos = Number(entrada?.tiempoTotal) || 0
  const detalles = [entrada?.dificultad && `Dificultad ${String(entrada.dificultad).toLowerCase()}`]
    .filter(Boolean)
    .join(' · ')

  return {
    id: String(entrada.recetaId),
    nombre: entrada.nombreReceta ?? 'Receta del Recetario',
    imagen: entrada.imagenUrl ?? '',
    marca: 'Recetario',
    categoria: entrada.categoria || 'Recetario Sa·zón',
    tiempo: minutos ? `${minutos} min` : 'Sin tiempo',
    porciones: entrada.porciones ?? null,
    descripcion: detalles || 'La marcaste con el corazón en el Recetario.',
    ruta: `/recetas/${entrada.recetaId}`,
  }
}
