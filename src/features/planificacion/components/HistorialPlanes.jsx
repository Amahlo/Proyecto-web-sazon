import { useListaPlanes } from '@/features/planificacion/hooks/useListaPlanes';
import TarjetaPlantilla from './TarjetaPlantilla';
import styles from './HistorialPlanes.module.css';

export default function HistorialPlanes({ semanaActiva, recetas = [], onCargar, onCrear }) {
  const { planes, error } = useListaPlanes();

  return (
    <section className="planificador-tarjeta planificador-bloque" aria-labelledby="plantillas-titulo">
      <header className={styles.cabecera}>
        <div>
          <p className="planificador-sobretitulo">Plantillas y menús</p>
          <h2 id="plantillas-titulo">Tus planes semanales</h2>
        </div>
        <p className={styles.conteo}>{planes.length} planes guardados</p>
      </header>
      {error && <p role="alert" className="planificador-estado--error">{error}</p>}
      <ul className={styles.grilla}>
        {planes.map((plan) => (
          <TarjetaPlantilla
            key={plan.id}
            plan={plan}
            recetas={recetas}
            activa={plan.semana === semanaActiva}
            onCargar={onCargar}
          />
        ))}
        <li>
          <button type="button" className={styles.nueva} onClick={onCrear}>
            <span className={styles.nuevaIcono} aria-hidden="true">+</span>
            <strong>Nueva plantilla</strong>
            <span>Ponle nombre, elige la semana y llénala desde el calendario.</span>
          </button>
        </li>
      </ul>
    </section>
  );
}
