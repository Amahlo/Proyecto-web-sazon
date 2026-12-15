import { useState } from 'react';
import { useParams } from 'react-router-dom';
import CalendarioSemanal from '@/features/planificacion/components/CalendarioSemanal';
import CronogramaDiario from '@/features/planificacion/components/CronogramaDiario';
import EstadoCarga from '@/features/planificacion/components/EstadoCarga';
import HistorialPlanes from '@/features/planificacion/components/HistorialPlanes';
import NuevoPlanModal from '@/features/planificacion/components/NuevoPlanModal';
import PestanasPlanificador from '@/features/planificacion/components/PestanasPlanificador';
import ListaMercado from '@/features/planificacion/components/ListaMercado';
import { usePlanSemanal } from '@/features/planificacion/hooks/usePlanSemanal';
import { mostrarAviso } from '@/features/comunidad/utils/avisos';
import '@/features/planificacion/styles/Planificador.css';

export default function PlanSemanalPage() {
  const { semana: semanaUrl = 34 } = useParams();
  const [elegida, setElegida] = useState(null);
  const [vista, setVista] = useState('calendario');
  const [modalAbierto, setModalAbierto] = useState(false);
  const semana = elegida ?? Number(semanaUrl);
  const { plan, dias, recetas, cargando, error, errorAccion, agregar, quitar, vaciar } = usePlanSemanal(semana);

  const abrirSemana = (numero) => {
    setElegida(numero);
    setVista('calendario');
  };

  return (
    <div className="planificador-bloque">
      <PestanasPlanificador activa={vista} onCambiar={setVista} />
      <EstadoCarga cargando={cargando} error={error} />
      {errorAccion && <p role="alert" className="planificador-estado--error">{errorAccion}</p>}

      {plan && vista === 'calendario' && (
        <CalendarioSemanal
          key={plan.id}
          plan={plan}
          dias={dias}
          recetas={recetas}
          onAgregar={agregar}
          onQuitar={quitar}
          onVaciar={vaciar}
          onCrear={() => setModalAbierto(true)}
        />
      )}
      {plan && vista === 'cronograma' && (
        <CronogramaDiario dias={dias} recetas={recetas} onAgregar={agregar} onQuitar={quitar} />
      )}
      {vista === 'historial' && <HistorialPlanes
          semanaActiva={semana}
          recetas={recetas}
          onCargar={abrirSemana}
          onCrear={() => setModalAbierto(true)}
        />}
      {plan && vista === 'mercado' && <ListaMercado idPlan={plan.id} />}

      {modalAbierto && (
        <NuevoPlanModal
          onCerrar={() => setModalAbierto(false)}
          onCreado={(nuevo) => {
            setModalAbierto(false);
            abrirSemana(nuevo.semana);
            mostrarAviso(`Plan «${nuevo.nombre}» creado para la semana ${nuevo.semana}.`);
          }}
        />
      )}
    </div>
  );
}