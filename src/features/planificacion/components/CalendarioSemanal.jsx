import { useState } from 'react';
import DiaCard from '@/features/planificacion/components/DiaCard';
import ResumenPlan from '@/features/planificacion/components/ResumenPlan';
import SelectorRecetaModal from '@/features/planificacion/components/SelectorRecetaModal';

const CLAVES_POR_INDICE = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

const diaDeHoy = () => CLAVES_POR_INDICE[new Date().getDay()];

export default function CalendarioSemanal({ plan, dias, recetas, onAgregar, onQuitar, onVaciar, onCrear }) {
  const [destino, setDestino] = useState(null);
  const [diaActivo, setDiaActivo] = useState(diaDeHoy);

  const elegirReceta = (idReceta) => {
    onAgregar({ dia: destino.dia, tiempoComida: destino.tiempoComida, idReceta });
    setDestino(null);
  };

  return (
    <section className="planificador-bloque" aria-labelledby="calendario-titulo">
      <header className="planificador-encabezado">
        <div>
          <p className="planificador-sobretitulo">Calendario semanal</p>
          <h2 id="calendario-titulo">Semana {plan.semana}: {plan.nombre}</h2>
        </div>
        <div className="planificador-acciones">
          <button type="button" className="planificador-btn" onClick={onCrear}>
            Crear plan semanal
          </button>
          <button type="button" className="planificador-btn planificador-btn--secundario" onClick={onVaciar}>
            Vaciar semana
          </button>
        </div>
      </header>
      <ResumenPlan dias={dias} />

      <nav className="planificador-selector-dias" aria-label="Elegir día de la semana">
        {dias.map((dia) => {
          const llenos = dia.comidas.filter((comida) => comida.recetas.length > 0).length;
          return (
            <button
              key={dia.clave}
              type="button"
              className="planificador-selector-dias__dia"
              aria-pressed={dia.clave === diaActivo}
              aria-label={`${dia.nombre}, ${llenos} de ${dia.comidas.length} comidas`}
              onClick={() => setDiaActivo(dia.clave)}
            >
              <span>{dia.corto}</span>
              <small>{llenos}/{dia.comidas.length}</small>
            </button>
          );
        })}
      </nav>

      <div className="planificador-calendario__grid">
        {dias.map((dia) => (
          <div key={dia.clave} className="planificador-dia" data-activo={dia.clave === diaActivo}>
            <DiaCard dia={dia} onSeleccionar={setDestino} onQuitar={onQuitar} />
          </div>
        ))}
      </div>

      {destino && (
        <SelectorRecetaModal
          recetas={recetas}
          destino={destino}
          onElegir={elegirReceta}
          onCerrar={() => setDestino(null)}
        />
      )}
    </section>
  );
}
