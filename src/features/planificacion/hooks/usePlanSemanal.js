import { useEffect, useState } from 'react';
import { mostrarAviso } from '@/features/comunidad/utils/avisos';
import { planServicio } from '@/features/planificacion/services/planServicio';
import { organizarSemana } from '@/features/planificacion/utils/planUtils';

export function usePlanSemanal(semana) {
  const [resultado, setResultado] = useState({ semana: null, plan: null, recetas: [], error: null });
  const [errorAccion, setErrorAccion] = useState(null);

  useEffect(() => {
    let activo = true;

    const cargar = async () => {
      try {
        const [plan, recetas] = await Promise.all([
          planServicio.obtenerPlanSemanal(semana),
          planServicio.obtenerRecetas(),
        ]);
        if (activo) setResultado({ semana, plan, recetas, error: null });
      } catch (error) {
        if (activo) setResultado({ semana, plan: null, recetas: [], error: error.message });
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [semana]);

  const nombreReceta = (idReceta) => {
    const receta = resultado.recetas.find((item) => String(item.id) === String(idReceta));
    return receta?.nombre ? `«${receta.nombre}»` : 'La receta';
  };

  const ejecutar = async (accion, mensaje) => {
    try {
      setErrorAccion(null);
      const plan = await accion();
      setResultado((previo) => (previo.plan?.id === plan.id ? { ...previo, plan } : previo));
      mostrarAviso(mensaje);
    } catch (error) {
      setErrorAccion(error.message);
    }
  };

  const cargando = resultado.semana !== semana;
  const plan = cargando ? null : resultado.plan;

  return {
    plan,
    recetas: resultado.recetas,
    dias: plan ? organizarSemana(plan.asignaciones, resultado.recetas) : [],
    cargando,
    error: cargando ? null : resultado.error,
    errorAccion,
    agregar: (asignacion) =>
      ejecutar(
        () => planServicio.agregarAsignacion(semana, asignacion),
        `${nombreReceta(asignacion.idReceta)} se agregó al ${asignacion.dia} (${asignacion.tiempoComida}).`,
      ),
    quitar: (indice) =>
      ejecutar(() => planServicio.quitarAsignacion(semana, indice), 'La receta se quitó del plan.'),
    vaciar: () => ejecutar(() => planServicio.vaciarPlan(semana), `La semana ${semana} quedó vacía.`),
  };
}