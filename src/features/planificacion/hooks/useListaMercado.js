import { useCallback, useEffect, useState } from 'react';
import { mercadoServicio } from '../services/mercadoServicio';
import { planServicio } from '../services/planServicio';

const conEstadoItem = (items, idItem, comprado) =>
  items.map((item) =>
    item.id === idItem ? { ...item, comprado: Boolean(comprado) } : item,
  );

function calcularResumen(plan, items, resumenBase = {}) {
  if (mercadoServicio && typeof mercadoServicio.resumir === 'function') {
    return mercadoServicio.resumir(plan, items);
  }

  const comprados = items.filter((item) => Boolean(item.comprado)).length;
  const enDespensa = items.filter((item) => Boolean(item.enDespensa)).length;
  const porComprar = items.filter(
    (item) => !item.enDespensa && !item.comprado,
  ).length;

  return {
    recetas: resumenBase.recetas ?? 0,
    enDespensa,
    porComprar,
    comprados,
  };
}

function normalizarDatosLista(datos, idPlan) {
  if (Array.isArray(datos)) {
    return {
      idPlan: Number(idPlan) || 0,
      plan: null,
      items: datos,
      resumen: calcularResumen(null, datos),
    };
  }

  const items = datos?.items ?? [];
  const plan = datos?.plan ?? null;
  return {
    idPlan: datos?.idPlan ?? (Number(idPlan) || 0),
    plan,
    items,
    resumen: datos?.resumen ?? calcularResumen(plan, items),
  };
}

export function useListaMercado(idPlan) {
  const idEfectivo = idPlan || 1;
  const [resultado, setResultado] = useState({
    idPlan: null,
    plan: null,
    lista: {
      idPlan: Number(idEfectivo) || 0,
      items: [],
      resumen: { recetas: 0, enDespensa: 0, porComprar: 0, comprados: 0 },
    },
    error: null,
  });
  const [procesando, setProcesando] = useState(false);
  const [errorAccion, setErrorAccion] = useState(null);
  const [exito, setExito] = useState(null);

  useEffect(() => {
    let activo = true;

    const cargar = async () => {
      try {
        const datosRaw = await planServicio.obtenerListaMercado(idEfectivo);
        const datos = normalizarDatosLista(datosRaw, idEfectivo);
        if (activo) {
          setResultado({
            idPlan: idEfectivo,
            plan: datos.plan,
            lista: {
              idPlan: datos.idPlan,
              items: datos.items,
              resumen: datos.resumen,
            },
            error: null,
          });
        }
      } catch (err) {
        if (activo) {
          setResultado((previo) => ({
            ...previo,
            idPlan: idEfectivo,
            error: err.message || 'No se pudo cargar la lista de mercado.',
          }));
        }
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [idEfectivo]);

  const recargar = useCallback(async () => {
    setProcesando(true);
    setErrorAccion(null);
    try {
      const datosRaw = await planServicio.obtenerListaMercado(idEfectivo);
      const datos = normalizarDatosLista(datosRaw, idEfectivo);
      setResultado({
        idPlan: idEfectivo,
        plan: datos.plan,
        lista: {
          idPlan: datos.idPlan,
          items: datos.items,
          resumen: datos.resumen,
        },
        error: null,
      });
    } catch (err) {
      setErrorAccion(
        err.message || 'No se pudo actualizar la lista de mercado.',
      );
    } finally {
      setProcesando(false);
    }
  }, [idEfectivo]);

  const generar = useCallback(async () => {
    setProcesando(true);
    setErrorAccion(null);
    setExito(null);
    try {
      const datosRaw =
        typeof planServicio.generarListaMercado === 'function'
          ? await planServicio.generarListaMercado(idEfectivo)
          : await planServicio.obtenerListaMercado(idEfectivo);
      const datos = normalizarDatosLista(datosRaw, idEfectivo);

      setResultado({
        idPlan: idEfectivo,
        plan: datos.plan,
        lista: {
          idPlan: datos.idPlan,
          items: datos.items,
          resumen: datos.resumen,
        },
        error: null,
      });

      const formateador = new Intl.NumberFormat('es-CO');
      setExito(
        `Lista generada: ${formateador.format(datos.resumen.porComprar)} ítems por comprar de ${formateador.format(datos.resumen.recetas)} recetas del plan.`,
      );
    } catch (err) {
      setErrorAccion(
        err.message || 'Ocurrió un error al generar la lista de mercado.',
      );
    } finally {
      setProcesando(false);
    }
  }, [idEfectivo]);

  const cambiarEstadoItem = useCallback(async (idItem, comprado) => {
    setErrorAccion(null);

    setResultado((previo) => {
      const itemsActualizados = conEstadoItem(
        previo.lista.items,
        idItem,
        comprado,
      );
      return {
        ...previo,
        lista: {
          ...previo.lista,
          items: itemsActualizados,
          resumen: calcularResumen(
            previo.plan,
            itemsActualizados,
            previo.lista.resumen,
          ),
        },
      };
    });

    if (typeof planServicio.marcarItemComprado !== 'function') {
      return;
    }

    try {
      await planServicio.marcarItemComprado(idItem, Boolean(comprado));
    } catch (err) {
      setResultado((previo) => {
        const itemsRevertidos = conEstadoItem(
          previo.lista.items,
          idItem,
          !comprado,
        );
        return {
          ...previo,
          lista: {
            ...previo.lista,
            items: itemsRevertidos,
            resumen: calcularResumen(
              previo.plan,
              itemsRevertidos,
              previo.lista.resumen,
            ),
          },
        };
      });
      setErrorAccion(
        err.message || 'No se pudo actualizar el ítem. Inténtalo de nuevo.',
      );
    }
  }, []);

  const cargandoInicial = resultado.idPlan !== idEfectivo;

  return {
    lista: resultado.lista,
    items: resultado.lista.items,
    cargando: cargandoInicial || procesando,
    error: errorAccion || (cargandoInicial ? null : resultado.error),
    exito,
    generar,
    recargar,
    cambiarEstadoItem,
  };
}