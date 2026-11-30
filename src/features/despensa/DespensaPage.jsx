import IngredienteChipList from '@/features/despensa/components/IngredienteChipList/IngredienteChipList'
import { useDespensa } from '@/features/despensa/hooks/useDespensa'
import styles from './DespensaPage.module.css'

function DespensaPage() {
  const { ingredientes, isLoading, error, empty } = useDespensa()
  const hayIngredientes = !isLoading && !error && !empty

  return (
    <section className={styles.module} aria-labelledby="despensa-titulo">
      <h1 id="despensa-titulo" className={styles.title}>
        Mi despensa
      </h1>
      <p className={styles.description}>
        Estos son los ingredientes que tienes disponibles para cocinar.
      </p>

      {isLoading && (
        <p className={styles.status} role="status">
          Cargando tu despensa...
        </p>
      )}

      {error && (
        <p className={`${styles.status} ${styles.statusError}`} role="alert">
          {error}
        </p>
      )}

      {empty && (
        <p className={styles.status}>
          Tu despensa está vacía. Agrega tu primer ingrediente.
        </p>
      )}

      {hayIngredientes && <IngredienteChipList ingredientes={ingredientes} />}
    </section>
  )
}

export default DespensaPage