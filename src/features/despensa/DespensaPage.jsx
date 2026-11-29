import IngredienteChip from "@/features/despensa/components/IngredienteChip.jsx"
import { useDespensa } from "@/features/despensa/hooks/useDespensa"
import styles from './DespensaPage.module.css'

function DespensaPage() {
  const {
    ingredientes,
    isLoading,
    error,
    empty,
    eliminandoId,
    eliminarIngrediente
  } = useDespensa()

  return (
    <section className={styles.module}>
      <div className={styles.header}>
        <h1>Despensa Virtual</h1>
        <p className={styles.subtitle}>
          Organiza ingredientes, controla existencias y recibe alertas de reposición.
        </p>
      </div>

      {error ? (
        <p className={styles.errorBanner} role="alert">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <article className={styles.statusCard}>
          Cargando ingredientes de tu despensa...
        </article>
      ) : null }

      {empty ? (
        <article className={styles.statusCard}>
          Tu despensa está vacía. Agrega ingredientes para comenzar.
        </article>
      ) : null}

      {!isLoading && ingredientes.length > 0 ? (
        <div className={styles.chipsContainer} role="list" aria-label="Ingredientes en despensa">
          {ingredientes.map((item) => (
            <IngredienteChip
              key={item.id}
              id={item.id}
              nombre={item.nombreItem ?? item.nombre ?? item.name ?? ''}
              cantidad={item.cantidad ?? item.quantity ?? ''}
              isEliminando={eliminandoId === item.id}
              onEliminar={eliminarIngrediente}
            />
          ))}
        </div>
      ) : null}      
    </section>
  )
}
export default DespensaPage
