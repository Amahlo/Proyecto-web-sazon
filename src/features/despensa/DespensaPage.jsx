import { useState } from 'react'
import AgregarIngredienteModal from '@/features/despensa/components/AgregarIngredienteModal/AgregarIngredienteModal'
import IngredienteChipList from '@/features/despensa/components/IngredienteChipList/IngredienteChipList'
import { useDespensa } from '@/features/despensa/hooks/useDespensa'
import styles from './DespensaPage.module.css'

function DespensaPage() {
  const { ingredientes, isLoading, error, empty, agregarIngrediente } = useDespensa()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const hayIngredientes = !isLoading && !error && !empty

  const abrirModal = () => setIsModalOpen(true)
  const cerrarModal = () => setIsModalOpen(false)

  return (
    <section className={styles.module} aria-labelledby="despensa-titulo">
      <div className={styles.heading}>
        <h1 id="despensa-titulo" className={styles.title}>
          Mi despensa
        </h1>
        <button type="button" className={styles.addButton} onClick={abrirModal}>
          + Agregar
        </button>
      </div>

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

      {isModalOpen && (
        <AgregarIngredienteModal onSubmit={agregarIngrediente} onClose={cerrarModal} />
      )}
    </section>
  )
}

export default DespensaPage