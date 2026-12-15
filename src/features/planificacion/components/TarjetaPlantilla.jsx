import ImagenReceta from '@/features/comunidad/components/ImagenReceta';
import { IconoCalendario } from '@/features/comunidad/components/Iconos';
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D';
import { resumirPlantilla } from '../utils/resumenPlantilla';
import styles from './HistorialPlanes.module.css';

export default function TarjetaPlantilla({ plan, recetas, activa, onCargar }) {
  const { ref: tarjetaRef, onPointerMove, onPointerLeave } = useInclinacion3D(5);
  const { fotos, comidas, dias, kcal, tema } = resumirPlantilla(plan, recetas);
  const clases = `${styles.tarjeta} ${activa ? styles.activa : ''}`;

  return (
    <li>
      <article
        ref={tarjetaRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className={clases}
        aria-label={plan.nombre}
      >
        <div className={`${styles.mosaico} ${styles[`fotos${fotos.length}`] ?? ''}`}>
          {fotos.length > 0 ? (
            fotos.map((receta) => (
              <ImagenReceta
                key={receta.id}
                src={receta.imagen}
                alt={receta.nombre}
                sizes="12rem"
                className={styles.mosaicoFoto}
              />
            ))
          ) : (
            <span className={styles.mosaicoVacio}>Sin recetas aún</span>
          )}
          <span className={`${styles.tema} ${styles[tema.clave] ?? ''}`}>{tema.etiqueta}</span>
          {activa && <span className={styles.etiquetaActiva}>Activo</span>}
        </div>

        <div className={styles.cuerpo}>
          <p className={styles.semana}>
            <IconoCalendario tamano={14} /> Semana {plan.semana}
          </p>
          <h3>{plan.nombre}</h3>
          <ul className={styles.datos}>
            <li>{comidas} {comidas === 1 ? 'comida' : 'comidas'}</li>
            <li>{dias} {dias === 1 ? 'día' : 'días'}</li>
            <li>{kcal} kcal</li>
          </ul>
          <button
            type="button"
            className={styles.boton}
            disabled={activa}
            onClick={() => onCargar(plan.semana)}
          >
            {activa ? 'Plan en uso' : 'Usar este plan'}
          </button>
        </div>
      </article>
    </li>
  );
}
