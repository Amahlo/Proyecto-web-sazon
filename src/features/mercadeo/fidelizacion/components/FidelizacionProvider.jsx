import { useEffect, useState } from 'react';
import { FidelizacionContext } from '../context/FidelizacionContext';
import { obtenerPuntosUsuario, sumarPuntosUsuario } from '../services/fidelizacionService';

function FidelizacionProvider({ children }) {
  const [puntos, setPuntos] = useState(0);
  const [nivel, setNivel] = useState(1);
  const [puntosSiguienteNivel, setPuntosSiguienteNivel] = useState(2000);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let activo = true;

    async function cargarPuntos() {
      try {
        setCargando(true);
        setError(null);
        const data = await obtenerPuntosUsuario();
        if (!activo) return;

        setPuntos(data.puntos ?? 0);
        setNivel(data.nivel ?? 1);
        setPuntosSiguienteNivel(data.metaNivel ?? 2000);
      } catch (err) {
        if (!activo) return;
        setError(err.message || 'No se pudieron cargar los puntos.');
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    }

    cargarPuntos();

    return () => {
      activo = false;
    };
  }, []);

  const agregarPuntos = (cantidad, origen) => {
    const { puntos: total } = sumarPuntosUsuario(cantidad, origen);
    setPuntos(total);
  };

  return (
    <FidelizacionContext.Provider
      value={{
        puntos,
        nivel,
        puntosSiguienteNivel,
        cargando,
        error,
        agregarPuntos,
      }}
    >
      {children}
    </FidelizacionContext.Provider>
  );
}

export default FidelizacionProvider;
