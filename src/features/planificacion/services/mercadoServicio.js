import { despensa } from '../data/despensa';
import { ingredientes } from '../data/ingredientes';

const normalizarTexto = (texto = '') => String(texto).normalize('NFC').trim();

export const mercadoServicio = {
  consolidar(plan) {
    if (!plan || !Array.isArray(plan.asignaciones)) return [];

    const idsEnDespensa = new Set(despensa);
    const acumulados = new Map();

    plan.asignaciones.forEach(({ idReceta }) => {
      const ingredientesReceta = ingredientes.filter(
        (item) => item.idReceta === Number(idReceta),
      );

      ingredientesReceta.forEach((ing) => {
        const clave = `${plan.id}-${ing.id}`;
        const existente = acumulados.get(clave);
        if (existente) {
          existente.cantidad += Number(ing.cantidad) || 0;
        } else {
          acumulados.set(clave, {
            id: clave,
            nombre: normalizarTexto(ing.nombre),
            cantidad: Number(ing.cantidad) || 0,
            unidad: normalizarTexto(ing.unidad),
            enDespensa: idsEnDespensa.has(ing.id),
            comprado: false,
          });
        }
      });
    });

    return Array.from(acumulados.values());
  },

  resumir(plan, items = []) {
    const recetas = plan?.asignaciones?.length ?? 0;
    const enDespensa = items.filter((item) => Boolean(item.enDespensa)).length;
    const comprados = items.filter((item) => Boolean(item.comprado)).length;
    const porComprar = items.filter(
      (item) => !item.enDespensa && !item.comprado,
    ).length;

    return {
      recetas,
      enDespensa,
      porComprar,
      comprados,
    };
  },
};