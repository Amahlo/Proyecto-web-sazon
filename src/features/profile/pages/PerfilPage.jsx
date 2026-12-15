import { Link } from 'react-router-dom'
import { useAuth } from '@/core/context/useAuth'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import {
  IconoCarpeta,
  IconoCorazon,
  IconoEstrella,
  IconoFlecha,
  IconoPersonas,
  IconoReloj,
  IconoVerificado,
} from '@/features/comunidad/components/Iconos'
import AvatarChef from '@/features/profile/components/AvatarChef'
import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import { useProfile } from '@/features/profile/hooks/useProfile'
import { useResumenPerfil } from '@/features/profile/hooks/useResumenPerfil'
import styles from './PerfilPage.module.css'

const formatoNumero = new Intl.NumberFormat('es-CO')
const formatoFecha = new Intl.DateTimeFormat('es-CO', { month: 'long', year: 'numeric' })

function fechaMiembro(texto) {
  const [anio, mes, dia] = String(texto).split('-').map(Number)
  if (!anio || !mes) return texto
  return formatoFecha.format(new Date(anio, mes - 1, dia || 1))
}

function TarjetaDato({ icono, valor, titulo, detalle, ruta, enlace }) {
  return (
    <Link to={ruta} className={styles.dato}>
      <span className={styles.datoIcono} aria-hidden>
        {icono}
      </span>
      <span className={styles.datoValor}>{valor}</span>
      <span className={styles.datoTitulo}>{titulo}</span>
      <span className={styles.datoDetalle}>{detalle}</span>
      <span className={styles.datoEnlace}>
        {enlace} <IconoFlecha tamano={14} />
      </span>
    </Link>
  )
}

function Estado({ children, rol = 'status', tono }) {
  return (
    <section className={styles.module}>
      <EncabezadoComunidad
        etiqueta="Sa·zón · Perfil"
        icono={<IconoPersonas tamano={14} />}
        titulo="Mi Perfil"
      />
      <p className={`${styles.estado} ${tono === 'error' ? styles.error : ''}`} role={rol}>
        {children}
      </p>
    </section>
  )
}

function PerfilPage() {
  const { user } = useAuth()
  const { profile, isLoading, error, isEmpty } = useProfile()
  const resumen = useResumenPerfil()
  const inclinacion = useInclinacion3D(4)

  if (isLoading) return <Estado>Cargando perfil…</Estado>
  if (error) return <Estado rol="alert" tono="error">{error}</Estado>
  if (isEmpty) return <Estado>No hay información de perfil disponible.</Estado>

  const nombre = user?.name || user?.nombre || profile.fullName
  const primerNombre = nombre.trim().split(/\s+/)[0]
  const puntos = resumen?.puntos
  const preferencias = resumen?.preferencias ?? profile.dietaryPreferences
  const cargandoResumen = resumen === null

  return (
    <section className={styles.module}>
      <EncabezadoComunidad
        etiqueta="Sa·zón · Perfil"
        icono={<IconoPersonas tamano={14} />}
        titulo={`Hola, ${primerNombre}`}
        descripcion={`${profile.role} · ${profile.city} · Miembro desde ${fechaMiembro(profile.memberSince)}`}
        aside={
          <PanelDato
            valor={puntos ? formatoNumero.format(puntos.puntos) : '…'}
            titulo="puntos Sa·zón"
            detalle={puntos ? `Nivel ${puntos.nivel} de fidelización` : 'Consultando tu saldo'}
          />
        }
      />

      <div className={styles.datos} aria-busy={cargandoResumen}>
        <TarjetaDato
          icono={<IconoCarpeta tamano={18} />}
          valor={cargandoResumen ? '…' : resumen.recetasEnColeccion}
          titulo="Recetas en tu colección"
          detalle={
            cargandoResumen
              ? ''
              : `${resumen.recetasFavoritas} favoritas · ${resumen.recetasGuardadas} guardadas`
          }
          ruta="/comunidad"
          enlace="Ver colecciones"
        />
        <TarjetaDato
          icono={<IconoCorazon tamano={18} />}
          valor={cargandoResumen ? '…' : formatoNumero.format(resumen.metaDiaria ?? 2000)}
          titulo="kcal de meta diaria"
          detalle="Según tu configuración nutricional"
          ruta="/nutricion"
          enlace="Ajustar meta"
        />
        <TarjetaDato
          icono={<IconoReloj tamano={18} />}
          valor={cargandoResumen ? '…' : resumen.plan.comidas}
          titulo="Comidas planeadas"
          detalle={cargandoResumen ? '' : `En tu «${resumen.plan.nombre}»`}
          ruta="/planificacion"
          enlace="Ver planificador"
        />
        <TarjetaDato
          icono={<IconoEstrella tamano={18} />}
          valor={puntos ? formatoNumero.format(puntos.puntosParaSiguienteNivel) : '…'}
          titulo="Puntos para subir de nivel"
          detalle={puntos ? `Meta del nivel: ${formatoNumero.format(puntos.metaNivel)}` : ''}
          ruta="/mercadeo"
          enlace="Ver recompensas"
        />
      </div>

      <div className={styles.grid}>
        <article className={`${styles.card} ${styles.contacto}`} {...inclinacion}>
          <div className={styles.identidad}>
            <div className={styles.avatar}>
              <AvatarChef genero={profile.genero} />
            </div>
            <div>
              <span className={styles.sobretitulo}>Tu cuenta</span>
              <h2>Datos de contacto</h2>
            </div>
          </div>
          <dl className={styles.lista}>
            <div>
              <dt>Nombre</dt>
              <dd>{nombre}</dd>
            </div>
            <div>
              <dt>Correo</dt>
              <dd>{profile.email}</dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>{profile.phone}</dd>
            </div>
            <div>
              <dt>Ciudad</dt>
              <dd>{profile.city}</dd>
            </div>
            <div>
              <dt>Miembro desde</dt>
              <dd>{fechaMiembro(profile.memberSince)}</dd>
            </div>
          </dl>
        </article>

        <div className={styles.columna}>
          <article className={styles.card}>
            <div>
              <span className={styles.sobretitulo}>Lo que buscas</span>
              <h2>Objetivos</h2>
            </div>
            <p className={styles.conteoObjetivos}>
              {profile.goals.length} {profile.goals.length === 1 ? 'objetivo' : 'objetivos'} en tu plan
            </p>
            <ul className={styles.objetivos} tabIndex={0} aria-label="Lista de objetivos">
              {profile.goals.map((objetivo) => (
                <li key={objetivo}>
                  <span className={styles.check} aria-hidden>
                    <IconoVerificado tamano={16} />
                  </span>
                  {objetivo}
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.card}>
            <div className={styles.cabeceraCard}>
              <div>
                <span className={styles.sobretitulo}>Nutrición</span>
                <h2>Preferencias alimentarias</h2>
              </div>
              <Link to="/nutricion" className={styles.enlaceSuave}>
                Editar
              </Link>
            </div>
            {preferencias.length > 0 ? (
              <ul className={styles.chips}>
                {preferencias.map((preferencia) => (
                  <li key={preferencia} className={styles.chip}>
                    {preferencia}
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.vacio}>No tienes preferencias activas.</p>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}

export default PerfilPage
