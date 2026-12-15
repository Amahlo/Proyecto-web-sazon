import { useState } from 'react'
import { IconoChevron, IconoMenu } from './Iconos'
import { validarLlavesForaneas } from '../utils/validarLlavesForaneas'
import styles from './SemillaComunidad.module.css'

function SemillaComunidad({ valoraciones, recetas, usuarios, idReceta }) {
  const registros = valoraciones.filter((valoracion) => valoracion.idReceta === idReceta)
  const validacion = validarLlavesForaneas(registros, recetas, usuarios)
  const errores = new Set(validacion.errores.map((error) => error.id))
  const [abierta, setAbierta] = useState(false)

  return (
    <section className={`${styles.section} ${abierta ? '' : styles.cerrada}`} aria-label="Datos técnicos de calificaciones">
      <button
        type="button"
        className={styles.alternar}
        aria-expanded={abierta}
        aria-controls="semilla-contenido"
        onClick={() => setAbierta((actual) => !actual)}
      >
        <IconoMenu tamano={18} />
        <span className={styles.alternarTexto}>
          <strong>Datos técnicos</strong>
          <small>Semilla de calificaciones · {validacion.totalRevisados} registros</small>
        </span>
        <span className={`${styles.chevron} ${abierta ? styles.chevronAbierto : ''}`}>
          <IconoChevron tamano={18} />
        </span>
      </button>

      {abierta && (
        <div id="semilla-contenido" className={styles.contenido}>
          <header className={styles.header}>
            <h2 id="semilla-titulo">Semilla de calificaciones y validación de llaves foráneas</h2>
            <span className={`${styles.status} ${validacion.esValido ? styles.valid : styles.invalid}`}>
              {validacion.esValido ? '✓ IDs 1–5 conservados · extensión válida' : 'Hay llaves inválidas'}
            </span>
          </header>

          <div className={styles.tableWrap} role="region" aria-label="Tabla de la semilla de calificaciones" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">ID</th>
                  <th scope="col">idReceta</th>
                  <th scope="col">idUsuario</th>
                  <th scope="col">Puntuación</th>
                  <th scope="col">Llave foránea</th>
                  <th scope="col">Origen</th>
                </tr>
              </thead>
              <tbody>
                {registros.map((valoracion) => {
                  const receta = recetas.find((item) => item.id === valoracion.idReceta)
                  const usuario = usuarios.find((item) => item.id === valoracion.idUsuario)
                  const registroValido = !errores.has(valoracion.id)
                  const esExtension = valoracion.id > 5

                  return (
                    <tr key={valoracion.id}>
                      <td>{valoracion.id}</td>
                      <td>
                        {receta?.id} · {receta?.nombre || 'Receta no encontrada'}
                      </td>
                      <td>
                        {usuario?.id} · {usuario?.nombre || 'Usuario no encontrado'}
                      </td>
                      <td>{valoracion.calificacion} ★</td>
                      <td>
                        <span className={registroValido ? styles.validText : styles.invalidText}>
                          {registroValido ? 'Válida' : 'Inválida'}
                        </span>
                      </td>
                      <td>{esExtension ? 'Extensión' : 'Base (1–5)'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <footer className={styles.footer}>
            <span>
              {validacion.totalRevisados} registros revisados · {validacion.errores.length} errores
            </span>
            <span>validarLlavesForaneas()</span>
          </footer>
        </div>
      )}
    </section>
  )
}

export default SemillaComunidad
