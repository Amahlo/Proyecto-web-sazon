import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoCorazon } from '@/features/comunidad/components/Iconos'
import styles from './NutricionPage.module.css'
import { useMetasDiarias } from '../hooks/useMetasDiarias'
import PerfilAlimentario from '../components/PerfilAlimentario/PerfilAlimentario'
import ConfiguracionNutricional from '../components/ConfiguracionNutricional/ConfiguracionNutricional'
import AnalisisNutricional from '../components/AnalisisNutricional/AnalisisNutricional'
import TablaNutricional from '../components/TablaNutricional/TablaNutricional'
import FiltrosRestriccion from '../components/FiltrosRestriccion/FiltrosRestriccion'

function NutricionPage() {
  const { dailyGoal, consumed, progress, remaining, isLoading, error } = useMetasDiarias()
  const porcentaje = Math.round(progress)

  return (
    <section className={styles.module}>
      <EncabezadoComunidad
        etiqueta="Sa·zón · Nutrición"
        icono={<IconoCorazon tamano={14} />}
        titulo="Nutrición y Perfiles"
        descripcion="Configura preferencias alimentarias y consulta recomendaciones orientadas a bienestar."
        aside={
          <PanelDato
            valor={dailyGoal.toLocaleString('es-CO')}
            titulo="kcal de meta diaria"
            detalle="Ajústala en tu configuración nutricional"
          />
        }
      />

      {error && <p className={styles.errorMessage} role="alert">{error}</p>}

      <div className={styles.filaMetas}>
        {isLoading ? (
          <article className={styles.statusCard} role="status">Cargando meta diaria...</article>
        ) : (
          <article className={styles.metaCard} aria-labelledby="calorie-summary-title">
            <div
              className={styles.anillo}
              style={{ '--progreso': `${progress}%` }}
              role="progressbar"
              aria-label="Calorías consumidas"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={porcentaje}
            >
              <span className={styles.anilloValor}>{porcentaje}%</span>
              <span className={styles.anilloTexto}>de tu meta</span>
            </div>

            <div className={styles.metaInfo}>
              <p className={styles.sobretitulo}>Resumen de calorías</p>
              <h2 id="calorie-summary-title" className={styles.metaTitulo}>Meta diaria</h2>

              <dl className={styles.datos}>
                <div className={styles.dato}>
                  <dt>Consumido hoy</dt>
                  <dd>{consumed.toLocaleString('es-CO')} kcal</dd>
                </div>
                <div className={styles.dato}>
                  <dt>Meta</dt>
                  <dd>{dailyGoal.toLocaleString('es-CO')} kcal</dd>
                </div>
                <div className={styles.dato}>
                  <dt>Restante</dt>
                  <dd>{remaining.toLocaleString('es-CO')} kcal</dd>
                </div>
              </dl>

              <p className={styles.progressCaption}>
                {remaining > 0
                  ? `Te faltan ${remaining.toLocaleString('es-CO')} kcal para alcanzar tu meta`
                  : 'Has alcanzado o superado tu meta diaria'}
              </p>
            </div>
          </article>
        )}

        <ConfiguracionNutricional />
      </div>

      <section className={styles.bloqueUnido} aria-label="Plato analizado">
        <AnalisisNutricional idReceta={1} />
        <TablaNutricional idReceta={1} />
      </section>

      <section className={styles.bloqueUnido} aria-label="Preferencias y recetas para tu perfil">
        <PerfilAlimentario />
        <FiltrosRestriccion />
      </section>
    </section>
  )
}

export default NutricionPage
