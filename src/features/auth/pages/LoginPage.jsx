import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import tazaIcon from '@/assets/images/taza.jpeg'
import { useAuth } from '@/core/context/useAuth'
import ImagenReceta from '@/features/comunidad/components/ImagenReceta'
import {
  IconoCarpeta,
  IconoCorazon,
  IconoEstrella,
  IconoReloj,
} from '@/features/comunidad/components/Iconos'
import styles from './LoginPage.module.css'

const FOTOS = 'https://www.themealdb.com/images/media/meals'

const PLATOS = [
  { src: `${FOTOS}/sutysw1468247559.jpg`, alt: 'Pasta con salsa de tomate' },
  { src: `${FOTOS}/tqtywx1468317395.jpg`, alt: 'Torta de chocolate' },
  { src: `${FOTOS}/k29viq1585565980.jpg`, alt: 'Ensalada fresca' },
]

const BENEFICIOS = [
  { icono: IconoCarpeta, texto: 'Guarda recetas y arma tus colecciones' },
  { icono: IconoReloj, texto: 'Planea tu semana y tu lista de mercado' },
  { icono: IconoCorazon, texto: 'Cuida tu meta diaria y tus preferencias' },
  { icono: IconoEstrella, texto: 'Gana puntos y canjéalos por recompensas' },
]

function LoginPage() {
  const { isAuthenticated, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const nextPath = location.state?.from || '/dashboard'

  if (isAuthenticated) return <Navigate to={nextPath} replace />

  const handleDemoLogin = () => {
    login('demo-token', { name: 'Valentina Restrepo', role: 'viewer' })
    navigate(nextPath, { replace: true })
  }

  return (
    <section className={styles.wrapper}>
      <span className={styles.fondoUno} aria-hidden />
      <span className={styles.fondoDos} aria-hidden />

      <div className={styles.tarjeta}>
        <aside className={styles.bienvenida}>
          <Link to="/" className={styles.marca}>
            <img src={tazaIcon} alt="" />
            <span>Sa·zón</span>
          </Link>

          <div>
            <span className={styles.etiqueta}>Sa·zón · Bienvenida</span>
            <h1>Cocina, planea y gana con Sa·zón</h1>
            <p>Todo el ecosistema de recetas y productos Nutresa en un solo lugar.</p>
          </div>

          <ul className={styles.beneficios}>
            {BENEFICIOS.map(({ icono: Icono, texto }) => (
              <li key={texto}>
                <span aria-hidden>
                  <Icono tamano={16} />
                </span>
                {texto}
              </li>
            ))}
          </ul>

          <div className={styles.platos} aria-hidden>
            {PLATOS.map((plato) => (
              <figure key={plato.src} className={styles.plato}>
                <ImagenReceta src={plato.src} alt={plato.alt} sizes="8rem" className={styles.foto} />
              </figure>
            ))}
          </div>
        </aside>

        <div className={styles.acceso}>
          <span className={styles.sobretitulo}>Iniciar sesión</span>
          <h2>Entra a tu cuenta</h2>
          <p className={styles.texto}>
            Accede al ecosistema completo de Sa·zón y desbloquea tus módulos personalizados.
          </p>

          <button type="button" className={styles.botonPrincipal} onClick={handleDemoLogin}>
            Ingresar en modo demo
          </button>
          <Link to="/catalogo" className={styles.botonSecundario}>
            Explorar sin cuenta
          </Link>

          <p className={styles.nota}>
            En modo demo entras con un perfil de prueba, sin contraseña. Tus avances se guardan en
            este navegador.
          </p>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
