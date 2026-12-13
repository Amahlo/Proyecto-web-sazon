import { tieneSaldoSuficiente } from '../utils/tieneSaldoSuficiente';
import styles from './RecompensaCard.module.css';

function RecompensaCard({ recompensa, saldo, onCanjear, procesandoId }) {
  const { nombre, descripcion, costoPuntos, imagen } = recompensa;
  const puedeCanjear = tieneSaldoSuficiente(saldo, costoPuntos);
  const ocupado = procesandoId !== null;
  const canjeandoEste = procesandoId === recompensa.id;

  return (
    <article className={styles['mercadeo-recompensa-card']}>
      <img
        className={styles['mercadeo-recompensa-imagen']}
        src={imagen}
        alt={nombre}
        loading="lazy"
      />
      <div className={styles['mercadeo-recompensa-cuerpo']}>
        <h3 className={styles['mercadeo-recompensa-titulo']}>{nombre}</h3>
        <p className={styles['mercadeo-recompensa-descripcion']}>{descripcion}</p>
        <p className={styles['mercadeo-recompensa-costo']}>
          {costoPuntos.toLocaleString('es-CO')} puntos
        </p>

        <button
          type="button"
          disabled={!puedeCanjear || ocupado}
          onClick={() => onCanjear(recompensa)}
          className={
            puedeCanjear
              ? styles['mercadeo-btn-canjeable']
              : styles['mercadeo-btn-bloqueado']
          }
        >
          {canjeandoEste ? 'Procesando…' : 'Canjear'}
        </button>

        {!puedeCanjear && (
          <p role="alert" className={styles['mercadeo-recompensa-aviso']}>
            Saldo insuficiente: te faltan {(costoPuntos - saldo).toLocaleString('es-CO')} puntos.
          </p>
        )}
      </div>
    </article>
  );
}

export default RecompensaCard;