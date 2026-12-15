import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import { useSemaforoNutricional } from '../../hooks/useSemaforoNutricional'
import SemaforoNutricional from '../SemaforoNutricional/SemaforoNutricional'
import AvisosNutricionales from '../AvisosNutricionales/AvisosNutricionales'
import styles from './AnalisisNutricional.module.css'

export default function AnalisisNutricional({ idReceta = 1 }) {
  const { semaforo, cargando, error } = useSemaforoNutricional(idReceta)

  if (cargando) return <p className={styles.estado} role="status">Calculando análisis nutricional…</p>
  if (error) return <p className={styles.estado} role="alert">{error}</p>
  if (!semaforo) return <p className={styles.estado}>No hay información nutricional para esta receta.</p>

  return (
    <section className={styles['nutricion-analisis']} aria-labelledby="titulo-analisis-nutricional">
      <figure className={styles.media}>
        <ImagenReceta
          src={semaforo.imagen}
          alt={semaforo.nombreReceta}
          sizes="(min-width: 768px) 24rem, 100vw"
          className={styles.imagen}
        />
      </figure>

      <div className={styles.info}>
        <p className={styles.sobretitulo}>Análisis nutricional</p>
        <h2 id="titulo-analisis-nutricional" className={styles.titulo}>{semaforo.nombreReceta}</h2>
        <p className={styles.nota}>Semáforo calculado según tus preferencias alimentarias activas.</p>
        <SemaforoNutricional indicadores={semaforo.indicadores} tono="oscuro" />
        <AvisosNutricionales avisos={semaforo.avisos} tono="oscuro" />
      </div>
    </section>
  )
}
