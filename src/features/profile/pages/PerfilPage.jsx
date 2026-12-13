import { useAuth } from '@/core/context/useAuth'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import { useProfile } from '@/features/profile/hooks/useProfile'
import styles from './PerfilPage.module.css'

function PerfilPage() {
  const { user } = useAuth()
  const { profile, isLoading, error, isEmpty } = useProfile()
  const inclinacion = useInclinacion3D()

  if (isLoading) {
    return (
      <section className={styles.module}>
        <h1>Mi Perfil</h1>
        <article className={styles.statusCard} role="status">Cargando perfil...</article>
      </section>
    )
  }

  if (error) {
    return (
      <section className={styles.module}>
        <h1>Mi Perfil</h1>
        <article className={styles.errorCard} role="alert">{error}</article>
      </section>
    )
  }

  if (isEmpty) {
    return (
      <section className={styles.module}>
        <h1>Mi Perfil</h1>
        <article className={styles.statusCard}>No hay información de perfil disponible.</article>
      </section>
    )
  }

  const displayName = user?.name || profile.fullName

  return (
    <section className={styles.module}>
      <h1>Mi Perfil</h1>
      <p className={styles.description}>Resumen general de tu cuenta y preferencias del ecosistema Sazón.</p>

      <article className={styles.heroCard} {...inclinacion}>
        <p className={styles.kicker}>Perfil artificial de demostración</p>
        <h2>{displayName}</h2>
        <p>{profile.role}</p>
      </article>

      <div className={styles.grid}>
        <article className={styles.card}>
          <h3>Datos de contacto</h3>
          <ul className={styles.list}>
            <li><span>Correo</span><strong>{profile.email}</strong></li>
            <li><span>Teléfono</span><strong>{profile.phone}</strong></li>
            <li><span>Ciudad</span><strong>{profile.city}</strong></li>
            <li><span>Miembro desde</span><strong>{profile.memberSince}</strong></li>
          </ul>
        </article>

        <article className={styles.card}>
          <h3>Objetivos</h3>
          <ul className={styles.bullets}>
            {profile.goals.map((goal) => (
              <li key={goal}>{goal}</li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h3>Preferencias alimentarias</h3>
          <ul className={styles.preferencesList}>
            {profile.dietaryPreferences.map((preference) => (
              <li key={preference} className={styles.preferenceItem}>
                <span className={styles.tag}>{preference}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className={styles.card}>
          <h3>Actividad reciente</h3>
          <ul className={styles.list}>
            <li><span>Recetas guardadas</span><strong>{profile.stats.savedRecipes}</strong></li>
            <li><span>Planes creados</span><strong>{profile.stats.weeklyPlans}</strong></li>
            <li><span>Coincidencias en despensa</span><strong>{profile.stats.pantryMatches}</strong></li>
          </ul>
        </article>
      </div>
    </section>
  )
}

export default PerfilPage
