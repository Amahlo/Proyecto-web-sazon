import styles from './IngredienteChipList.module.css'

/**
 * Lista presentacional de ingredientes de la despensa.
 * @param {{ ingredientes: Array<{ idIngrediente: string|number, nombreItem: string }> }} props
 */
function IngredienteChipList({ ingredientes = [] }) {
  return (
    <ul className={styles.chipList} aria-label="Ingredientes en tu despensa">
      {ingredientes.map((ingrediente) => (
        <li key={ingrediente.idIngrediente} className={styles.chip}>
          {ingrediente.nombreItem}
        </li>
      ))}
    </ul>
  )
}

export default IngredienteChipList