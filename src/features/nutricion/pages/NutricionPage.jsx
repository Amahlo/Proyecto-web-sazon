import { useEffect, useState } from 'react'
import styles from './NutricionPage.module.css'
import { nutricionService } from '../services/nutricionService'
import PerfilAlimentario from '../components/PerfilAlimentario/PerfilAlimentario'
import ConfiguracionNutricional from '../components/ConfiguracionNutricional/ConfiguracionNutricional'
import AnalisisNutricional from '../components/AnalisisNutricional/AnalisisNutricional'
import TablaNutricional from '../components/TablaNutricional/TablaNutricional'
import FiltrosRestriccion from '../components/FiltrosRestriccion/FiltrosRestriccion'

const DEFAULT_GOALS = {
  dailyGoal: 2000,
  consumed: 1120,
}

function normalizeGoals(data) {
  if (!data) return DEFAULT_GOALS

  const dailyGoal = Number(data.metaDiaria ?? data.dailyGoal)
  const consumed = Number(data.consumidoHoy ?? data.consumed)

  return {
    dailyGoal: Number.isFinite(dailyGoal) && dailyGoal > 0
      ? dailyGoal
      : DEFAULT_GOALS.dailyGoal,
    consumed: Number.isFinite(consumed) && consumed >= 0
      ? consumed
      : DEFAULT_GOALS.consumed,
  }
}

function NutricionPage() {
  const [goals, setGoals] = useState(DEFAULT_GOALS)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const dailyGoal = Number.isFinite(goals.dailyGoal) && goals.dailyGoal > 0
    ? goals.dailyGoal
    : DEFAULT_GOALS.dailyGoal
  const consumed = Number.isFinite(goals.consumed) ? Math.max(goals.consumed, 0) : 0
  const progress = Math.min((consumed / dailyGoal) * 100, 100)
  const remaining = Math.max(dailyGoal - consumed, 0)

  useEffect(() => {
    let isActive = true

    async function loadGoals() {
      try {
        const data = await nutricionService.getMetasDiarias()
        if (isActive && data) {
          setGoals(normalizeGoals(data))
        }
      } catch {
        if (isActive) {
          setError('No se pudo actualizar la meta diaria. Se muestran datos de referencia.')
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    loadGoals()
    return () => {
      isActive = false
    }
  }, [])

  return (
    <section className={styles.module}>
      <h1>Nutrición y Perfiles</h1>
      <p>Configura preferencias alimentarias y consulta recomendaciones orientadas a bienestar.</p>

      {isLoading ? (
        <article className={styles.statusCard} role="status">Cargando meta diaria...</article>
      ) : (
        <>
          {error && <p className={styles.errorMessage} role="alert">{error}</p>}
          <article className={styles.summaryCard} aria-labelledby="calorie-summary-title">
            <div>
              <p className={styles.summaryLabel}>Resumen de calorías</p>
              <h2 id="calorie-summary-title">Meta diaria</h2>
            </div>
            <p className={styles.summaryValues}>
              <strong>{dailyGoal.toLocaleString('es-CO')} kcal</strong>
              <span>Consumido hoy: {consumed.toLocaleString('es-CO')} kcal</span>
            </p>
          </article>
          <article className={styles.progressCard} aria-labelledby="calorie-progress-title">
            <div className={styles.progressHeader}>
              <h2 id="calorie-progress-title">Progreso diario</h2>
              <strong>{Math.round(progress)}%</strong>
            </div>
            <div
              className={styles.progressTrack}
              role="progressbar"
              aria-label="Calorías consumidas"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-valuenow={Math.round(progress)}
            >
              <span className={styles.progressFill} style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
            <p className={styles.progressCaption}>
              {remaining > 0
                ? `Te faltan ${remaining.toLocaleString('es-CO')} kcal para alcanzar tu meta`
                : 'Has alcanzado o superado tu meta diaria'}
            </p>
          </article>
        </>
      )}

      <TablaNutricional idReceta={1} />
      <PerfilAlimentario />
      <AnalisisNutricional idReceta={1} />
      <ConfiguracionNutricional />
      <FiltrosRestriccion />
    </section>
  )
}

export default NutricionPage
