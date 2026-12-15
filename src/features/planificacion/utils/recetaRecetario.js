import { recetas } from '@/features/recetario/services/recetas';
import { normalizarBusquedaNFD } from '@/features/catalogo/utils/normalizarTexto';

export function idEnRecetario(nombre = '') {
  const buscado = normalizarBusquedaNFD(nombre);
  const receta = recetas.find((item) => normalizarBusquedaNFD(item.nombreReceta) === buscado);
  return receta?.id ?? null;
}
