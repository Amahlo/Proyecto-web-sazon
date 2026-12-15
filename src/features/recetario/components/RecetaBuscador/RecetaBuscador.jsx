import { IconoCerrar, IconoLupa } from '@/features/comunidad/components/Iconos';
import styles from './RecetaBuscador.module.css';

export default function RecetaBuscador({ termino, onChangeTermino, integrado = false }) {
  return (
    <div className={`${styles.buscador} ${integrado ? styles.integrado : ''}`}>
      <label htmlFor="buscador-recetas" className={styles.etiqueta}>
        Buscar receta por nombre o ingrediente
      </label>

      <div className={styles.campo}>
        {integrado && (
          <span className={styles.lupa} aria-hidden="true">
            <IconoLupa tamano={18} />
          </span>
        )}
        <input
          id="buscador-recetas"
          name="buscador"
          type="search"
          className={styles.input}
          value={termino}
          placeholder="Ej. Ajiaco, ensalada, pasta..."
          autoComplete="off"
          onChange={(evento) => onChangeTermino(evento.target.value)}
        />

        {termino && (
          <button
            type="button"
            className={`${styles.limpiar} ${integrado ? styles.limpiarIcono : ''}`}
            aria-label="Limpiar búsqueda"
            onClick={() => onChangeTermino('')}
          >
            {integrado ? <IconoCerrar tamano={14} /> : 'Limpiar'}
          </button>
        )}
      </div>
    </div>
  );
}