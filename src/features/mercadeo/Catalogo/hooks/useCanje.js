import { useState } from 'react';
import { recompensasService } from '../services/mercadeoService';

export function useCanje({ onCanjeExitoso }) {
  const [procesandoId, setProcesandoId] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  const canjear = async (recompensa) => {
    if (procesandoId !== null) return;

    setProcesandoId(recompensa.id);
    setMensaje(null);

    try {
      const resultado = await recompensasService.canjearRecompensa(recompensa.id);
      onCanjeExitoso(resultado.puntosDescontados);
      setMensaje({
        tipo: 'exito',
        texto: `¡Canje exitoso! Obtuviste "${recompensa.nombre}".`,
      });
    } catch (err) {
      setMensaje({
        tipo: 'error',
        texto: err.message || 'No se pudo completar el canje. Intenta de nuevo.',
      });
    } finally {
      setProcesandoId(null);
    }
  };

  return { canjear, procesandoId, mensaje };
}