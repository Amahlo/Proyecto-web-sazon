import { useAuth } from '@/core/context/useAuth'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoPersonas } from '@/features/comunidad/components/Iconos'
import { useProfile } from '@/features/profile/hooks/useProfile'
import styles from './PerfilPage.module.css'

function PerfilPage() {
  const { user } = useAuth()
  const { profile, isLoading, error, isEmpty } = useProfile()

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
      <EncabezadoComunidad
        etiqueta="Sa·zón · Perfil"
        icono={<IconoPersonas tamano={14} />}
        titulo="Mi Perfil"
        descripcion="Resumen general de tu cuenta y preferencias del ecosistema Sazón."
        aside={
          <PanelDato
            valor={profile.stats.savedRecipes}
            titulo="recetas"
            detalle="guardadas en tu perfil"
          />
        }
      >
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <span className={styles.kicker}>Perfil artificial de demostración</span>
            <h1>{displayName}</h1>
            <p>{profile.role}</p>
          </div>
        </div>
      </EncabezadoComunidad>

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
