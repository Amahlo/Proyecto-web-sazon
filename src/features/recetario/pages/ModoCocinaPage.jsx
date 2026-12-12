import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CelebracionCocina from '@/features/recetario/components/CelebracionCocina/CelebracionCocina'
import EtiquetaDificultad from '@/features/recetario/components/EtiquetaDificultad/EtiquetaDificultad'
import {
  IconoAlternativa,
  IconoCheck,
  IconoCocinaGuiada,
  IconoConsejo,
  IconoIngredientes,
  IconoPausa,
  IconoPlay,
  IconoReiniciar,
  IconoTemporizador,
  IconoTexto,
} from '@/features/recetario/components/IconosRecetario/IconosRecetario'
import PasoChecklistCocina from '@/features/recetario/components/PasoChecklistCocina/PasoChecklistCocina'
import TemporizadorCocina from '@/features/recetario/components/TemporizadorCocina/TemporizadorCocina'
import useModoCocina from '@/features/recetario/hooks/useModoCocina'
import useTemporizadoresCocina, {
  formatearTiempoCocina,
} from '@/features/recetario/hooks/useTemporizadoresCocina'
import { resaltarTextoCocina } from '@/features/recetario/utils/resaltarInstruccion'
import { obtenerSustitutoIngrediente } from '@/features/recetario/utils/sustitutosIngredientes'
import botonesStyles from '@/features/recetario/styles/recetarioBotones.module.css'
import styles from './ModoCocinaPage.module.css'

const OPCIONES_ESCALA_TEXTO = [
  { id: 'normal', etiqueta: 'A-', descripcion: 'Texto estándar' },
  { id: 'grande', etiqueta: 'A', descripcion: 'Texto grande para leer de lejos' },
  { id: 'extra', etiqueta: 'A+', descripcion: 'Texto extra grande para leer desde la estufa' },
]

function ModoCocinaPage() {
  const { id } = useParams()
  const { receta, pasos, isLoading, error, empty } = useModoCocina(id)
  const [sesion, setSesion] = useState({
    id,
    paso: 0,
    checksPorPaso: {},
    ingredientesPorPaso: {},
  })
  const [escalaTexto, setEscalaTexto] = useState('normal')
  const [sustitutoAbierto, setSustitutoAbierto] = useState(null)
  const [miniaturaFallida, setMiniaturaFallida] = useState('')

  const {
    obtenerEstadoPaso,
    alternarPaso,
    reiniciarPaso,
    reiniciarTodos,
    obtenerFlotantes,
  } = useTemporizadoresCocina(id)

  const sesionActiva =
    sesion.id === id
      ? sesion
      : { id, paso: 0, checksPorPaso: {}, ingredientesPorPaso: {} }
  const pasoActual = sesionActiva.paso
  const checksPorPaso = sesionActiva.checksPorPaso
  const ingredientesPorPaso = sesionActiva.ingredientesPorPaso

  const estaFinalizado = pasos.length > 0 && pasoActual >= pasos.length
  const titulo =
    receta?.nombreReceta || receta?.nombre || receta?.titulo || 'Modo cocina'
  const imagenReceta =
    receta?.imagenUrl ?? receta?.imagenPrincipal ?? receta?.imagen ?? receta?.urlImagen ?? ''
  const mostrarMiniatura = Boolean(imagenReceta) && miniaturaFallida !== imagenReceta

  function obtenerChecksDePaso(indicePaso) {
    const paso = pasos[indicePaso]
    if (!paso) return []
    const mapaPaso = checksPorPaso[indicePaso] ?? {}
    return paso.subpasos.map((_, indiceSubpaso) => Boolean(mapaPaso[indiceSubpaso]))
  }

  function esPasoCompleto(indicePaso) {
    const checks = obtenerChecksDePaso(indicePaso)
    return checks.length > 0 && checks.every(Boolean)
  }

  const totalAccionesReceta = pasos.reduce(
    (acumulado, paso) => acumulado + paso.subpasos.length,
    0,
  )
  const accionesCompletadasReceta = pasos.reduce(
    (acumulado, _, indicePaso) =>
      acumulado + obtenerChecksDePaso(indicePaso).filter(Boolean).length,
    0,
  )
  const pasosCompletados = pasos.reduce(
    (acumulado, _, indicePaso) => acumulado + (esPasoCompleto(indicePaso) ? 1 : 0),
    0,
  )
  const porcentajeGeneral = estaFinalizado
    ? 100
    : totalAccionesReceta > 0
      ? Math.round((accionesCompletadasReceta / totalAccionesReceta) * 100)
      : pasos.length > 0
        ? Math.round(((pasoActual + 1) / pasos.length) * 100)
        : 0

  const pasoEnCurso = !estaFinalizado ? pasos[pasoActual] : null
  const checksPasoActual = !estaFinalizado ? obtenerChecksDePaso(pasoActual) : []
  const ingredientesPasoChecks = !estaFinalizado
    ? ingredientesPorPaso[pasoActual] ?? {}
    : {}
  const pasoActualCompleto = !estaFinalizado && esPasoCompleto(pasoActual)
  const esUltimoPaso = pasoActual === pasos.length - 1

  const estadoTemporizadorActual = pasoEnCurso
    ? obtenerEstadoPaso(pasoActual, pasoEnCurso.temporizadorSegundos)
    : null
  const temporizadoresFlotantes = obtenerFlotantes(
    estaFinalizado ? -1 : pasoActual,
  )

  const claseEscala =
    escalaTexto === 'extra'
      ? styles.escalaExtra
      : escalaTexto === 'grande'
        ? styles.escalaGrande
        : styles.escalaNormal

  function alternarSubpaso(indiceSubpaso) {
    setSesion((actual) => {
      const base =
        actual.id === id
          ? actual
          : { id, paso: 0, checksPorPaso: {}, ingredientesPorPaso: {} }
      const mapaActual = base.checksPorPaso[pasoActual] ?? {}

      return {
        ...base,
        checksPorPaso: {
          ...base.checksPorPaso,
          [pasoActual]: {
            ...mapaActual,
            [indiceSubpaso]: !mapaActual[indiceSubpaso],
          },
        },
      }
    })
  }

  function alternarIngredientePaso(indiceIngrediente) {
    setSesion((actual) => {
      const base =
        actual.id === id
          ? actual
          : { id, paso: 0, checksPorPaso: {}, ingredientesPorPaso: {} }
      const mapaActual = base.ingredientesPorPaso[pasoActual] ?? {}

      return {
        ...base,
        ingredientesPorPaso: {
          ...base.ingredientesPorPaso,
          [pasoActual]: {
            ...mapaActual,
            [indiceIngrediente]: !mapaActual[indiceIngrediente],
          },
        },
      }
    })
  }

  function irAPaso(indiceDestino) {
    const seguro = Math.max(0, Math.min(pasos.length, indiceDestino))
    setSustitutoAbierto(null)
    setSesion((actual) => {
      const base =
        actual.id === id
          ? actual
          : { id, paso: 0, checksPorPaso: {}, ingredientesPorPaso: {} }
      return {
        ...base,
        paso: seguro,
      }
    })
  }

  function irAlPasoAnterior() {
    irAPaso(pasoActual - 1)
  }

  function irAlSiguientePaso() {
    irAPaso(pasoActual + 1)
  }

  function reiniciarReceta() {
    setSustitutoAbierto(null)
    reiniciarTodos()
    setSesion({ id, paso: 0, checksPorPaso: {}, ingredientesPorPaso: {} })
  }

  if (isLoading) {
    return (
      <section className={styles.pagina} aria-live="polite">
        <p className={styles.estado} role="status">
          Preparando tu cocina paso a paso...
        </p>
      </section>
    )
  }

  if (error) {
    return (
      <section className={styles.pagina}>
        <p className={styles.estadoError} role="alert">
          No se pudo cargar la receta: {error}
        </p>
        <nav className={styles.barraSuperior} aria-label="Navegación de retorno">
          <div className={styles.enlacesRetorno}>
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
              to="/recetario"
            >
              ← Volver al recetario
            </Link>
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
              to={`/recetas/${encodeURIComponent(id)}`}
            >
              Ver detalle
            </Link>
          </div>
        </nav>
      </section>
    )
  }

  if (empty) {
    return (
      <section className={styles.pagina}>
        <h1>Modo cocina</h1>
        <p className={styles.estado}>
          Esta receta aún no tiene pasos de preparación.
        </p>
        <nav className={styles.barraSuperior} aria-label="Navegación de retorno">
          <div className={styles.enlacesRetorno}>
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
              to="/recetario"
            >
              ← Volver al recetario
            </Link>
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
              to={`/recetas/${encodeURIComponent(id)}`}
            >
              Ver detalle
            </Link>
          </div>
        </nav>
      </section>
    )
  }

  return (
    <section
      className={`${styles.pagina} ${claseEscala} ${temporizadoresFlotantes.length > 0 ? styles.paginaConFlotante : ''}`.trim()}
      aria-label={`Modo cocina: ${titulo}`}
    >
      <header className={styles.cabecera}>
        <nav className={styles.barraSuperior} aria-label="Navegación y lectura">
          <div className={styles.enlacesRetorno}>
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
              to="/recetario"
            >
              ← Volver al recetario
            </Link>
            <Link
              className={`${botonesStyles.boton} ${botonesStyles.botonSecundario} ${styles.botonVolver}`}
              to={`/recetas/${encodeURIComponent(id)}`}
            >
              Ver detalle
            </Link>
          </div>

          <div
            className={styles.selectorTexto}
            role="group"
            aria-label="Tamaño de letra de las instrucciones"
          >
            <span className={styles.selectorTextoEtiqueta} aria-hidden="true">
              <IconoTexto className={styles.iconoSelectorTexto} />
              <span className={styles.selectorTextoNombre}>Lectura</span>
            </span>
            <div className={styles.selectorTextoOpciones}>
              {OPCIONES_ESCALA_TEXTO.map(({ id: escalaId, etiqueta, descripcion }) => {
                const activa = escalaTexto === escalaId
                return (
                  <button
                    key={escalaId}
                    type="button"
                    className={`${styles.botonEscala} ${activa ? styles.botonEscalaActiva : ''}`}
                    onClick={() => setEscalaTexto(escalaId)}
                    aria-pressed={activa}
                    aria-label={descripcion}
                    title={descripcion}
                  >
                    {etiqueta}
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        <section
          className={styles.cabeceraCompacta}
          aria-label="Resumen de la receta y navegación de pasos"
        >
          <div className={styles.identidadReceta}>
            {mostrarMiniatura && (
              <div className={styles.miniaturaMarco}>
                <img
                  src={imagenReceta}
                  alt={`Miniatura de ${titulo}`}
                  className={styles.miniaturaImagen}
                  onError={() => setMiniaturaFallida(imagenReceta)}
                />
              </div>
            )}

            <div className={styles.titular}>
              <div className={styles.etiquetasCabecera}>
                <span className={styles.etiquetaModo}>
                  <IconoCocinaGuiada className={styles.iconoModo} />
                  <span>Modo cocina</span>
                </span>
                <EtiquetaDificultad
                  dificultad={receta?.dificultad ?? receta?.difficulty}
                  tamano="sm"
                />
              </div>
              <h1 className={styles.tituloReceta}>{titulo}</h1>
            </div>
          </div>

          <div className={styles.progresoCompacto}>
            <div className={styles.progresoFila}>
              <span className={styles.progresoTexto}>
                {pasosCompletados} de {pasos.length}{' '}
                {pasos.length === 1 ? 'paso' : 'pasos'} marcados
              </span>
              <strong className={styles.progresoPorcentaje}>
                {porcentajeGeneral}%
              </strong>
            </div>

            <progress
              className={styles.barraGeneral}
              value={porcentajeGeneral}
              max={100}
              aria-label={`Progreso general: ${porcentajeGeneral}%`}
            />

            <ol className={styles.stepper} aria-label="Pasos de la receta">
              {pasos.map((paso, indice) => {
                const completado = esPasoCompleto(indice)
                const activo = !estaFinalizado && indice === pasoActual
                const clasePaso = activo
                  ? styles.stepActivo
                  : completado
                    ? styles.stepCompletado
                    : styles.stepDisponible

                return (
                  <li key={paso.numeroPaso} className={styles.stepItem}>
                    <button
                      type="button"
                      className={`${styles.stepBoton} ${clasePaso}`}
                      onClick={() => irAPaso(indice)}
                      aria-current={activo ? 'step' : undefined}
                      title={`Ir al paso ${indice + 1}: ${paso.titulo}`}
                    >
                      <span className={styles.stepNumero} aria-hidden="true">
                        {completado ? (
                          <IconoCheck className={styles.iconoStepCheck} />
                        ) : (
                          indice + 1
                        )}
                      </span>
                      <span className={styles.stepNombre}>Paso {indice + 1}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      </header>

      {temporizadoresFlotantes.length > 0 && (
        <aside
          className={styles.barraTemporizadoresFlotantes}
          aria-label="Temporizadores activos en otros pasos"
        >
          {temporizadoresFlotantes.map((timer) => {
            const pasoRef = pasos[timer.indicePaso]
            const numeroPaso = timer.indicePaso + 1
            return (
              <div
                key={`flotante-paso-${timer.indicePaso}`}
                className={`${styles.pildoraTemporizador} ${timer.completado ? styles.pildoraTemporizadorLista : ''}`}
                role="status"
                aria-live="polite"
              >
                <span className={styles.pildoraTimerIcono} aria-hidden="true">
                  {timer.completado ? (
                    <IconoCheck className={styles.iconoTimerFlotante} />
                  ) : (
                    <IconoTemporizador className={styles.iconoTimerFlotante} />
                  )}
                </span>

                <div className={styles.pildoraTimerTexto}>
                  <strong className={styles.pildoraTimerPaso}>
                    Paso {numeroPaso}
                    {pasoRef?.titulo ? ` · ${pasoRef.titulo}` : ''}
                  </strong>
                  <span className={styles.pildoraTimerEstado}>
                    {timer.completado
                      ? '¡Tiempo cumplido! Revisa tu olla'
                      : timer.activo
                        ? 'Corriendo en segundo plano'
                        : 'En pausa'}
                  </span>
                </div>

                <output className={styles.pildoraTimerReloj}>
                  {formatearTiempoCocina(timer.segundosRestantes)}
                </output>

                <div className={styles.pildoraTimerAcciones}>
                  <button
                    type="button"
                    className={styles.botonTimerMini}
                    onClick={() =>
                      alternarPaso(
                        timer.indicePaso,
                        timer.segundosIniciales,
                        pasoRef?.titulo ?? '',
                      )
                    }
                    aria-label={
                      timer.activo
                        ? `Pausar temporizador del paso ${numeroPaso}`
                        : `Reanudar temporizador del paso ${numeroPaso}`
                    }
                    title={timer.activo ? 'Pausar' : 'Reanudar'}
                  >
                    {timer.activo ? (
                      <IconoPausa className={styles.iconoMini} />
                    ) : (
                      <IconoPlay className={styles.iconoMini} />
                    )}
                  </button>

                  <button
                    type="button"
                    className={styles.botonTimerIr}
                    onClick={() => irAPaso(timer.indicePaso)}
                  >
                    Ver paso {numeroPaso}
                  </button>

                  <button
                    type="button"
                    className={styles.botonTimerMini}
                    onClick={() =>
                      reiniciarPaso(timer.indicePaso, timer.segundosIniciales)
                    }
                    aria-label={`Reiniciar y cerrar temporizador del paso ${numeroPaso}`}
                    title="Reiniciar"
                  >
                    <IconoReiniciar className={styles.iconoMini} />
                  </button>
                </div>
              </div>
            )
          })}
        </aside>
      )}

      {estaFinalizado ? (
        <CelebracionCocina
          recetaId={id}
          titulo={titulo}
          imagen={imagenReceta}
          totalPasos={pasos.length}
          totalAcciones={totalAccionesReceta}
          onReiniciar={reiniciarReceta}
        />
      ) : (
        pasoEnCurso && (
          <div className={styles.experiencia}>
            <article
              key={`paso-tarjeta-${pasoActual}`}
              className={styles.tarjetaPaso}
              aria-live="polite"
            >
              <div className={styles.pasoCabecera}>
                <span className={styles.contadorPaso}>
                  Paso {pasoActual + 1} de {pasos.length}
                </span>
                <h2 className={styles.tituloPaso}>{pasoEnCurso.titulo}</h2>
                <p className={styles.explicacionPaso}>
                  {resaltarTextoCocina(pasoEnCurso.descripcion, {
                    claseTiempo: styles.resaltadoTiempo,
                    claseCantidad: styles.resaltadoCantidad,
                  })}
                </p>
              </div>

              <div className={styles.cuerpoPaso}>
                <div className={styles.columnaAcciones}>
                  <PasoChecklistCocina
                    numeroPaso={pasoEnCurso.numeroPaso}
                    subpasos={pasoEnCurso.subpasos}
                    completados={checksPasoActual}
                    onAlternar={alternarSubpaso}
                  />
                </div>

                <aside
                  className={styles.columnaApoyo}
                  aria-label="Apoyo del paso actual"
                >
                  {pasoEnCurso.ingredientesPaso.length > 0 && (
                    <section
                      className={styles.cajaIngredientes}
                      aria-labelledby="ingredientes-paso-titulo"
                    >
                      <div className={styles.encabezadoApoyo}>
                        <span className={styles.iconoApoyoBadge} aria-hidden="true">
                          <IconoIngredientes className={styles.iconoApoyoSvg} />
                        </span>
                        <h3
                          id="ingredientes-paso-titulo"
                          className={styles.tituloApoyo}
                        >
                          Ingredientes para este paso
                        </h3>
                      </div>

                      <ul className={styles.listaIngredientes}>
                        {pasoEnCurso.ingredientesPaso.map((ingrediente, idx) => {
                          const marcado = Boolean(ingredientesPasoChecks[idx])
                          const claveIngrediente = `${pasoEnCurso.numeroPaso}-ing-${idx}`
                          const sustituto = obtenerSustitutoIngrediente(ingrediente)
                          const mostrandoSustituto =
                            sustitutoAbierto === claveIngrediente

                          return (
                            <li
                              key={claveIngrediente}
                              className={`${styles.itemIngrediente} ${marcado ? styles.itemIngredienteListo : ''}`}
                            >
                              <div className={styles.filaIngrediente}>
                                <label
                                  htmlFor={claveIngrediente}
                                  className={styles.etiquetaIngrediente}
                                >
                                  <input
                                    id={claveIngrediente}
                                    type="checkbox"
                                    className={styles.checkboxIngrediente}
                                    checked={marcado}
                                    onChange={() => alternarIngredientePaso(idx)}
                                  />
                                  <span
                                    className={styles.casillaIngrediente}
                                    aria-hidden="true"
                                  >
                                    {marcado && (
                                      <IconoCheck className={styles.iconoCheckIng} />
                                    )}
                                  </span>
                                  <span className={styles.textoIngrediente}>
                                    {resaltarTextoCocina(ingrediente, {
                                      claseTiempo: styles.resaltadoTiempo,
                                      claseCantidad: styles.resaltadoCantidad,
                                    })}
                                  </span>
                                </label>

                                {sustituto && (
                                  <button
                                    type="button"
                                    className={styles.enlaceSustituto}
                                    aria-expanded={mostrandoSustituto}
                                    onClick={() =>
                                      setSustitutoAbierto((actual) =>
                                        actual === claveIngrediente
                                          ? null
                                          : claveIngrediente,
                                      )
                                    }
                                  >
                                    <IconoAlternativa className={styles.iconoSustituto} />
                                    <span>¿No tienes {sustituto.etiqueta}?</span>
                                  </button>
                                )}
                              </div>

                              {sustituto && mostrandoSustituto && (
                                <p className={styles.notaSustituto} role="note">
                                  <strong>Alternativa casera:</strong>{' '}
                                  {sustituto.alternativa}
                                </p>
                              )}
                            </li>
                          )
                        })}
                      </ul>
                    </section>
                  )}

                  {pasoEnCurso.tipChef && (
                    <section
                      className={styles.tipChef}
                      aria-labelledby="tip-chef-titulo"
                    >
                      <div className={styles.encabezadoConsejo}>
                        <span className={styles.iconoConsejoBadge} aria-hidden="true">
                          <IconoConsejo className={styles.iconoApoyoSvg} />
                        </span>
                        <h3 id="tip-chef-titulo" className={styles.tipTitulo}>
                          Consejo de cocina
                        </h3>
                      </div>
                      <p className={styles.tipTexto}>
                        {resaltarTextoCocina(pasoEnCurso.tipChef, {
                          claseTiempo: styles.resaltadoTiempo,
                          claseCantidad: styles.resaltadoCantidad,
                        })}
                      </p>
                    </section>
                  )}

                  {pasoEnCurso.temporizadorSegundos > 0 &&
                    estadoTemporizadorActual && (
                      <TemporizadorCocina
                        segundosIniciales={pasoEnCurso.temporizadorSegundos}
                        segundosRestantes={estadoTemporizadorActual.segundosRestantes}
                        activo={estadoTemporizadorActual.activo}
                        onAlternar={() =>
                          alternarPaso(
                            pasoActual,
                            pasoEnCurso.temporizadorSegundos,
                            pasoEnCurso.titulo,
                          )
                        }
                        onReiniciar={() =>
                          reiniciarPaso(
                            pasoActual,
                            pasoEnCurso.temporizadorSegundos,
                          )
                        }
                      />
                    )}
                </aside>
              </div>
            </article>

            <footer className={styles.pieNavegacion}>
              {pasoActualCompleto && (
                <p
                  className={styles.avisoListo}
                  role="status"
                  aria-live="polite"
                >
                  <span className={styles.avisoIcono} aria-hidden="true">
                    <IconoCheck className={styles.iconoCheckIng} />
                  </span>
                  <span>
                    {esUltimoPaso
                      ? '¡Listo! Ya completaste las acciones de este último paso.'
                      : '¡Listo! Ya completaste las acciones de este paso.'}
                  </span>
                </p>
              )}

              <nav
                className={styles.controles}
                aria-label="Navegación de pasos"
              >
                <button
                  className={`${botonesStyles.boton} ${botonesStyles.botonTactil} ${botonesStyles.botonSecundario}`}
                  type="button"
                  onClick={irAlPasoAnterior}
                  disabled={pasoActual === 0}
                >
                  ← Paso anterior
                </button>

                <button
                  className={`${botonesStyles.boton} ${botonesStyles.botonTactil} ${botonesStyles.botonPrimario}`}
                  type="button"
                  onClick={irAlSiguientePaso}
                >
                  {esUltimoPaso ? 'Finalizar receta' : 'Siguiente paso →'}
                </button>
              </nav>
            </footer>
          </div>
        )
      )}
    </section>
  )
}

export default ModoCocinaPage