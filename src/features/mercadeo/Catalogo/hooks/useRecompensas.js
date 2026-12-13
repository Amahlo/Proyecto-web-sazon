import { useEffect, useState } from 'react';
import { recompensasService } from '../services/mercadeoService';

export function useRecompensas() {
  const [recompensas, setRecompensas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargar() {
      try {
        const datos = await recompensasService.listarRecompensas();
        if (activo) setRecompensas(datos);
      } catch {
        if (activo) setError('No pudimos cargar las recompensas. Intenta de nuevo.');
      } finally {
        if (activo) setCargando(false);
      }
    }

    cargar();
    return () => {
      activo = false;
    };
  }, []);

  return { recompensas, cargando, error };
}