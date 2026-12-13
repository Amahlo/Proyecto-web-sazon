import CampanasLista from '../components/CampanasLista'
import styles from './campanasPage.module.css'

function CampanasPage() {
  return (
    <section className={styles.pagina}>
      <h1>Campañas y Puntos</h1>
      <p className={styles.intro}>
        Participa en las campañas de temporada y acumula puntos de fidelidad.
      </p>
      <CampanasLista />
    </section>
  )
}

export default CampanasPage