import { menus } from '@/features/planificacion/data/menus';
import { recetas } from '@/features/planificacion/data/recetas';
import { listaMercadoInicial } from '@/features/planificacion/data/listaMercado';
import { mercadoServicio } from '@/features/planificacion/services/mercadoServicio';
import { SIMULATED_LATENCY_MS } from '@/core/api/api.config';

const CLAVE_PLANES = 'sazon.planificador.planes';

const leerPlanesGuardados = () => {
  try {
    const guardados = JSON.parse(globalThis.localStorage?.getItem(CLAVE_PLANES) ?? 'null');
    return Array.isArray(guardados) && guardados.length > 0 ? guardados : structuredClone(menus);
  } catch {
    return structuredClone(menus);
  }
};

const guardarPlanes = (lista) => {
  try {
    globalThis.localStorage?.setItem(CLAVE_PLANES, JSON.stringify(lista));
  } catch {
    return;
  }
};

let planes = leerPlanesGuardados();
let listasPorPlan = new Map();
let listaGeneral = structuredClone(listaMercadoInicial);

const responder = (datos) =>
  new Promise((resolve) =>
    setTimeout(() => resolve(structuredClone(datos)), SIMULATED_LATENCY_MS),
  );

const buscarPlan = (semana) => {
  const plan = planes.find((item) => item.semana === Number(semana));
  if (!plan) throw new Error(`No existe un plan para la semana ${semana}.`);
  return plan;
};

const buscarPlanPorId = (idPlan) => {
  const numeroId = Number(idPlan);
  return (
    planes.find((item) => item.id === numeroId || item.semana === numeroId) ??
    planes[0] ??
    null
  );
};

const construirRespuesta = (idPlan, itemsActuales) => {
  const plan = buscarPlanPorId(idPlan);
  const items = structuredClone(itemsActuales ?? []);
  const resumen = mercadoServicio.resumir(plan, items);

  return {
    idPlan: plan?.id ?? (Number(idPlan) || 0),
    plan,
    items,
    resumen,
  };
};

const guardarAsignaciones = (semana, transformar) => {
  const actual = buscarPlan(semana);
  const nuevo = { ...actual, asignaciones: transformar(actual.asignaciones) };
  planes = planes.map((item) => (item.id === nuevo.id ? nuevo : item));
  guardarPlanes(planes);
  listasPorPlan.delete(nuevo.id);
  return responder(nuevo);
};

export const planServicio = {
  async listarTodos() {
    return responder(planes);
  },

  async obtenerPlanSemanal(semana) {
    return responder(buscarPlan(semana));
  },

  async obtenerRecetas() {
    return responder(recetas);
  },

  async agregarAsignacion(semana, asignacion) {
    return guardarAsignaciones(semana, (lista) => [...lista, asignacion]);
  },

  async quitarAsignacion(semana, indice) {
    return guardarAsignaciones(semana, (lista) =>
      lista.filter((_, i) => i !== indice),
    );
  },

  async vaciarPlan(semana) {
    return guardarAsignaciones(semana, () => []);
  },

  async crearPlan({ nombre, semana }) {
    const nombreLimpio = nombre.trim();
    const numero = Number(semana);

    if (!nombreLimpio) throw new Error('El nombre del plan es obligatorio.');
    if (!Number.isInteger(numero) || numero < 1 || numero > 53) {
      throw new Error('La semana debe ser un número entre 1 y 53.');
    }
    if (planes.some((item) => item.semana === numero)) {
      throw new Error(`Ya existe un plan para la semana ${numero}.`);
    }

    const id = Math.max(0, ...planes.map((item) => item.id)) + 1;
    const nuevo = { id, semana: numero, nombre: nombreLimpio, asignaciones: [] };
    planes = [...planes, nuevo];
    guardarPlanes(planes);
    return responder(nuevo);
  },

  async obtenerListaMercado(idPlan) {
    const plan = buscarPlanPorId(idPlan);
    const clavePlan = plan?.id ?? (Number(idPlan) || 0);

    if (!listasPorPlan.has(clavePlan) && plan) {
      const consolidados = mercadoServicio.consolidar(plan);
      listasPorPlan.set(
        clavePlan,
        consolidados.length > 0 ? consolidados : structuredClone(listaGeneral),
      );
    }

    const items = listasPorPlan.get(clavePlan) ?? listaGeneral;
    return responder(construirRespuesta(clavePlan, items));
  },

  async generarListaMercado(idPlan) {
    const plan = buscarPlanPorId(idPlan);
    const clavePlan = plan?.id ?? (Number(idPlan) || 0);
    const consolidados = plan ? mercadoServicio.consolidar(plan) : [];
    const itemsNuevos =
      consolidados.length > 0 ? consolidados : structuredClone(listaGeneral);

    listasPorPlan.set(clavePlan, itemsNuevos);
    return responder(construirRespuesta(clavePlan, itemsNuevos));
  },

  async marcarItemComprado(idItem, estado) {
    if (typeof estado !== 'boolean') {
      throw new Error('El estado de compra debe ser verdadero o falso.');
    }

    let encontrado = false;

    for (const [clavePlan, items] of listasPorPlan.entries()) {
      if (items.some((item) => item.id === idItem)) {
        encontrado = true;
        listasPorPlan.set(
          clavePlan,
          items.map((item) =>
            item.id === idItem ? { ...item, comprado: estado } : item,
          ),
        );
      }
    }

    if (listaGeneral.some((item) => item.id === idItem)) {
      encontrado = true;
      listaGeneral = listaGeneral.map((item) =>
        item.id === idItem ? { ...item, comprado: estado } : item,
      );
    }

    if (!encontrado) {
      throw new Error(`No existe el ítem ${idItem} en la lista de mercado.`);
    }

    return responder({ id: idItem, comprado: estado });
  },
};