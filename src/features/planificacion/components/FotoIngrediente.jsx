import { useState } from 'react';
import { datosIngrediente } from '../utils/fotosMercado';
import styles from './ListaMercado.module.css';

export default function FotoIngrediente({ nombre, pequena = false }) {
  const [fallo, setFallo] = useState(false);
  const { imagen } = datosIngrediente(nombre);
  const clase = `${styles.foto} ${pequena ? styles.fotoPequena : ''}`;

  return (
    <span className={clase} aria-hidden="true">
      {imagen && !fallo ? (
        <img src={imagen} alt="" loading="lazy" onError={() => setFallo(true)} />
      ) : (
        <span className={styles.inicial}>{nombre.charAt(0)}</span>
      )}
    </span>
  );
}
