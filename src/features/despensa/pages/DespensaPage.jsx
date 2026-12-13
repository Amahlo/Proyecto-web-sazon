import { useState } from 'react'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoCarpeta } from '@/features/comunidad/components/Iconos'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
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
    editandoId,
    aviso,
    puedeReintentar,
    agregarIngrediente,
    eliminarIngrediente,
    actualizarCantidad,
    reintentar,
    limpiarError,
    cerrarAviso,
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

  const totalIngredientes = ingredientes.length

  return (
    <section className={styles.module} aria-labelledby="despensa-titulo">
      <EncabezadoComunidad
        etiqueta="Sa·zón · Despensa"
        icono={<IconoCarpeta tamano={14} />}
        titulo={<span id="despensa-titulo">Despensa Virtual</span>}
        descripcion="Organiza ingredientes, controla existencias y elimina los que ya no tengas disponibles."
        aside={
          <PanelDato
            valor={totalIngredientes}
            titulo={totalIngredientes === 1 ? 'ingrediente' : 'ingredientes'}
            detalle="guardados en tu despensa"
          />
        }
        accion={
          <button type="button" className={styles.addButton} onClick={abrirModal}>
            + Agregar
          </button>
        }
      />

      <p className={styles.aviso} role="status">
        {aviso ? (
          <>
            <span className={styles.avisoIcono} aria-hidden="true">✓</span>
            {aviso}
            <button type="button" className={styles.avisoCerrar} onClick={cerrarAviso} aria-label="Cerrar aviso">
              ×
            </button>
          </>
        ) : null}
      </p>

      <div className={styles.zona}>
        <section className={styles.seccion} aria-labelledby="despensa-ingredientes-titulo">
          <SeccionTitulo
            id="despensa-ingredientes-titulo"
            sobretitulo="Tu despensa"
            titulo="Ingredientes guardados"
            complemento={`${totalIngredientes} en total`}
          />

          {error && !isModalOpen ? (
            <div className={styles.errorBanner} role="alert">
              <span>{error}</span>
              {puedeReintentar ? (
                <button type="button" className={styles.botonReintentar} onClick={reintentar}>
                  Reintentar
                </button>
              ) : null}
            </div>
          ) : null}

          {isLoading ? (
            <article className={styles.statusCard} role="status">
              <span className={styles.spinner} aria-hidden="true" />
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
                  isEditando={editandoId === item.id}
                  onEliminar={eliminarIngrediente}
                  onEditarCantidad={actualizarCantidad}
                />
              ))}
            </div>
          ) : null}
        </section>

        <HistorialBusquedasPanel
          historial={historial}
          busquedaSeleccionada={busquedaSeleccionada}
          onReintentar={reintentarBusqueda}
          onLimpiar={limpiarHistorial}
        />
      </div>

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