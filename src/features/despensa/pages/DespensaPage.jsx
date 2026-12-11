import { useState } from 'react'
import { useSearch } from '@/core/context/useSearch'
import AgregarIngredienteModal from '@/features/despensa/components/AgregarIngredienteModal/AgregarIngredienteModal'
import HistorialBusquedasPanel from '@/features/despensa/components/HistorialBusquedasPanel/HistorialBusquedasPanel'
import IngredienteChip from '@/features/despensa/components/IngredienteChip.jsx'
import PanelSugerenciasRecetas from '@/features/despensa/components/PanelSugerenciasRecetas'
import { useDespensa } from '@/features/despensa/hooks/useDespensa'
import { useHistorialDespensa } from '@/features/despensa/hooks/useHistorialDespensa'
import { useSugerenciasRecetas } from '@/features/despensa/hooks/useSugerenciasRecetas'
import { normalizarTexto } from '@/features/despensa/utils/despensaValidaciones'
import styles from './DespensaPage.module.css'

const obtenerNombre = (item) => item.nombreItem ?? item.nombre ?? item.name ?? ''

function DespensaPage() {
  const {
    ingredientes,
    isLoading,
    error,
    empty,
    eliminandoId,
    agregarIngrediente,
    eliminarIngrediente,
    limpiarError,
  } = useDespensa()

  const {
    sugerencias,
    isLoading: isLoadingSugerencias,
    error: errorSugerencias,
    empty: emptySugerencias,
  } = useSugerenciasRecetas(ingredientes)

  const {
    historial,
    busquedaSeleccionada,
    reintentarBusqueda,
    limpiarHistorial,
  } = useHistorialDespensa(ingredientes)

  const { terminoBusqueda } = useSearch()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const busqueda = normalizarTexto(terminoBusqueda)
  const ingredientesFiltrados = ingredientes.filter((item) =>
    normalizarTexto(obtenerNombre(item)).includes(busqueda),
  )
  const sinResultados = ingredientes.length > 0 && ingredientesFiltrados.length === 0

  const abrirModal = () => setIsModalOpen(true)

  const cerrarModal = () => {
    limpiarError()
    setIsModalOpen(false)
  }

  return (
    <section className={styles.module} aria-labelledby="despensa-titulo">
      <div className={styles.header}>
        <div className={styles.heading}>
          <h1 id="despensa-titulo">Despensa Virtual</h1>
          <button type="button" className={styles.addButton} onClick={abrirModal}>
            + Agregar
          </button>
        </div>
        <p className={styles.subtitle}>
          Organiza ingredientes, controla existencias y elimina los que ya no tengas disponibles.
        </p>
      </div>

      {error && !isModalOpen ? (
        <p className={styles.errorBanner} role="alert">
          {error}
        </p>
      ) : null}

      {isLoading ? (
        <article className={styles.statusCard} role="status">
          Cargando ingredientes de tu despensa...
        </article>
      ) : null}

      {empty ? (
        <article className={styles.statusCard}>
          Tu despensa está vacía. Agrega ingredientes para comenzar.
        </article>
      ) : null}

      {!isLoading && sinResultados ? (
        <article className={styles.statusCard} role="status">
          No hay ingredientes que coincidan con "{terminoBusqueda}".
        </article>
      ) : null}

      {!isLoading && ingredientesFiltrados.length > 0 ? (
        <div className={styles.chipsContainer} role="list" aria-label="Ingredientes en despensa">
          {ingredientesFiltrados.map((item) => (
            <IngredienteChip
              key={item.id}
              id={item.id}
              nombre={obtenerNombre(item)}
              cantidad={item.cantidad ?? item.quantity ?? ''}
              isEliminando={eliminandoId === item.id}
              onEliminar={eliminarIngrediente}
            />
          ))}
        </div>
      ) : null}

      <HistorialBusquedasPanel
        historial={historial}
        busquedaSeleccionada={busquedaSeleccionada}
        onReintentar={reintentarBusqueda}
        onLimpiar={limpiarHistorial}
      />

      <PanelSugerenciasRecetas
        sugerencias={sugerencias}
        isLoading={isLoadingSugerencias}
        error={errorSugerencias}
        empty={emptySugerencias}
        despensaVacia={empty}
      />

      {isModalOpen && (
        <AgregarIngredienteModal
          error={error}
          onSubmit={agregarIngrediente}
          onClose={cerrarModal}
        />
      )}
    </section>
  )
}

export default DespensaPage