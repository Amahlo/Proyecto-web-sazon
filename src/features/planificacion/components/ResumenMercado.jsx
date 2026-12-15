import styles from './ListaMercado.module.css';

const formatear = (valor) => new Intl.NumberFormat('es-CO').format(Number(valor) || 0);

export default function ResumenMercado({ total = 0, comprados = 0, recetas = 0, enDespensa = 0 }) {
  const porcentaje = total > 0 ? Math.round((comprados / total) * 100) : 0;
  const completo = total > 0 && comprados === total;

  return (
    <div className={styles.progreso}>
      <div className={styles.progresoCabecera}>
        <p className={styles.progresoTitulo}>
          <strong>{formatear(comprados)}</strong> de {formatear(total)} comprados
        </p>
        <p className={styles.progresoEstado}>
          {completo ? '¡Mercado completo!' : `${formatear(total - comprados)} por comprar`}
        </p>
      </div>
      <div
        className={styles.barra}
        role="progressbar"
        aria-label="Progreso del mercado"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={porcentaje}
      >
        <span className={styles.barraRelleno} style={{ width: `${porcentaje}%` }} />
      </div>
      <ul className={styles.progresoDatos}>
        <li>{formatear(recetas)} recetas del plan</li>
        <li>{formatear(enDespensa)} ya en tu despensa</li>
      </ul>
    </div>
  );
}
