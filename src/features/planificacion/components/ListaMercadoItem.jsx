import { IconoVerificado } from '@/features/comunidad/components/Iconos';
import FotoIngrediente from './FotoIngrediente';
import styles from './ListaMercado.module.css';

export default function ListaMercadoItem({ item, onCambiar }) {
  const comprado = Boolean(item?.comprado);
  const nombre = item?.nombre ?? item?.producto ?? 'Ingrediente';
  const cantidad = item?.cantidadTexto ?? [item?.cantidad, item?.unidad].filter(Boolean).join(' ');
  const inputId = `mercado-item-${String(item?.id ?? nombre).replace(/\s+/g, '-')}`;

  return (
    <li className={`${styles.item} ${comprado ? styles.itemComprado : ''}`}>
      <input
        id={inputId}
        type="checkbox"
        className={styles.check}
        checked={comprado}
        onChange={(evento) => onCambiar?.(item?.id, evento.target.checked)}
      />
      <label htmlFor={inputId} className={styles.itemEtiqueta}>
        <FotoIngrediente nombre={nombre} />
        <span className={styles.itemTexto}>
          <strong>{nombre}</strong>
          {cantidad && <span className={styles.cantidad}>{cantidad}</span>}
        </span>
        <span className={styles.marca} aria-hidden="true">
          <IconoVerificado tamano={16} />
        </span>
      </label>
    </li>
  );
}
