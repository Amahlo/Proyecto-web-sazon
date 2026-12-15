import { useState } from 'react';
import VentanaFormulario from '@/features/comunidad/components/VentanaFormulario';
import { planServicio } from '@/features/planificacion/services/planServicio';

export default function NuevoPlanModal({ onCerrar, onCreado }) {
  const [datos, setDatos] = useState({ nombre: '', semana: '' });
  const [error, setError] = useState(null);
  const [creando, setCreando] = useState(false);

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setCreando(true);
    try {
      onCreado(await planServicio.crearPlan(datos));
    } catch (err) {
      setError(err.message);
      setCreando(false);
    }
  };

  return (
    <VentanaFormulario etiqueta="Nuevo plan semanal" onCerrar={onCerrar} compacta>
      <form className="planificador-modal__caja planificador-modal__caja--ventana" onSubmit={enviar} noValidate>
        <p className="planificador-sobretitulo">Planificador</p>
        <h2 id="nuevo-plan">Nuevo plan semanal</h2>
        <label htmlFor="plan-nombre">Nombre del plan</label>
        <input id="plan-nombre" name="nombre" className="planificador-campo" value={datos.nombre} onChange={cambiar} autoFocus />
        <label htmlFor="plan-semana">Número de semana</label>
        <input id="plan-semana" name="semana" type="number" min="1" max="53" className="planificador-campo" value={datos.semana} onChange={cambiar} />
        {error && <p role="alert" className="planificador-estado--error">{error}</p>}
        <button type="submit" className="planificador-btn" disabled={creando}>
          {creando ? 'Creando...' : 'Crear plan'}
        </button>
        <button type="button" className="planificador-btn planificador-btn--secundario" onClick={onCerrar}>
          Cancelar
        </button>
      </form>
    </VentanaFormulario>
  );
}