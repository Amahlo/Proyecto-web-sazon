const PUNTOS_BASE = 1240;
const META_NIVEL = 2000;
const ESTADO_KEY = 'sazon.fidelizacion.estado';

function leerEstado() {
  try {
    const guardado = localStorage.getItem(ESTADO_KEY);
    const estado = guardado ? JSON.parse(guardado) : {};
    return {
      puntosGanados: Number(estado.puntosGanados) || 0,
      origenes: Array.isArray(estado.origenes) ? estado.origenes : [],
    };
  } catch {
    return { puntosGanados: 0, origenes: [] };
  }
}

export const obtenerPuntosUsuario = async () => {
  try {
    // Simulo un pequeño delay para que la tarjeta muestre el estado de carga
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const puntos = PUNTOS_BASE + leerEstado().puntosGanados;

    return {
      puntos,
      nivel: 2,
      puntosParaSiguienteNivel: Math.max(META_NIVEL - puntos, 0),
      metaNivel: META_NIVEL,
    };
  } catch (error) {
    console.error("Error al traer los puntos:", error);
    throw new Error("No se pudieron cargar los puntos.");
  }
};

export const sumarPuntosUsuario = (cantidad, origen) => {
  const estado = leerEstado();
  const puntosActuales = PUNTOS_BASE + estado.puntosGanados;

  if (origen && estado.origenes.includes(origen)) {
    return { agregado: false, puntos: puntosActuales };
  }

  const nuevoEstado = {
    puntosGanados: estado.puntosGanados + cantidad,
    origenes: origen ? [...estado.origenes, origen] : estado.origenes,
  };
  localStorage.setItem(ESTADO_KEY, JSON.stringify(nuevoEstado));

  return { agregado: true, puntos: PUNTOS_BASE + nuevoEstado.puntosGanados };
};