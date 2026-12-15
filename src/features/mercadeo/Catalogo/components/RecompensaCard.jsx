import { tieneSaldoSuficiente } from '../utils/tieneSaldoSuficiente';
import ImagenReceta from '@/features/comunidad/components/ImagenReceta';
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D';
import styles from './RecompensaCard.module.css';

function RecompensaCard({ recompensa, saldo, onCanjear, procesandoId }) {
  const { nombre, descripcion, costoPuntos, imagen } = recompensa;
  const puedeCanjear = tieneSaldoSuficiente(saldo, costoPuntos);
  const ocupado = procesandoId !== null;
  const canjeandoEste = procesandoId === recompensa.id;
  const inclinacion = useInclinacion3D(5);

  return (
    <article className={styles['mercadeo-recompensa-card']} {...inclinacion}>
      <div className={styles['mercadeo-recompensa-media']}>
        <ImagenReceta
          src={imagen}
          alt={nombre}
          sizes="(min-width: 1024px) 18rem, (min-width: 640px) 45vw, 100vw"
          className={styles['mercadeo-recompensa-imagen']}
        />
        <span className={styles['mercadeo-recompensa-costo']}>
          {costoPuntos.toLocaleString('es-CO')} pts
        </span>
      </div>
      <div className={styles['mercadeo-recompensa-cuerpo']}>
        <h3 className={styles['mercadeo-recompensa-titulo']}>{nombre}</h3>
        <p className={styles['mercadeo-recompensa-descripcion']}>{descripcion}</p>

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