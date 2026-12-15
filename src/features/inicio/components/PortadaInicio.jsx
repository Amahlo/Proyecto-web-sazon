import { Suspense, lazy, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { usePrefiereMenosMovimiento, useTienePunteroFino } from '../hooks/useConsultaMedia'
import { usePunteroParallax } from '../hooks/usePunteroParallax'
import { PENSAMIENTO_INICIAL, PRODUCTOS_PORTADA } from '../utils/objetosPortada'
import ProductoFlotante from './ProductoFlotante'
import PersonajePensativo from './PersonajePensativo'
import styles from './PortadaInicio.module.css'

const EscenaUtensilios = lazy(() => import('./EscenaUtensilios'))

function PortadaInicio() {
  const reducido = usePrefiereMenosMovimiento()
  const punteroFino = useTienePunteroFino()
  const sigueMouse = punteroFino && !reducido
  const { contenedorRef, punteroRef } = usePunteroParallax(sigueMouse)
  const [pensamiento, setPensamiento] = useState(PENSAMIENTO_INICIAL)
  const [escena3D, setEscena3D] = useState(false)
  const enfocadoRef = useRef(null)

  const enfocarProducto = (producto) => {
    enfocadoRef.current = producto.id
    setPensamiento(`¿${producto.nombre}?`)
  }
  const soltarProducto = () => {
    enfocadoRef.current = null
    setPensamiento(PENSAMIENTO_INICIAL)
  }

  return (
    <section
      ref={contenedorRef}
      className={styles['inicio-portada']}
      data-theme="dark"
      aria-labelledby="inicio-titulo"
    >
      <Suspense fallback={null}>
        <EscenaUtensilios
          punteroRef={punteroRef}
          enfocadoRef={enfocadoRef}
          animado={!reducido}
          automatico={!punteroFino}
          onLista={() => setEscena3D(true)}
        />
      </Suspense>

      <div className={styles['inicio-texto']}>
        <p className={styles['inicio-antetitulo']}>Sazón · recetas con productos Nutresa</p>
        <h1 id="inicio-titulo" className={styles['inicio-titulo']}>
          El Sabor que nos Une
        </h1>
        <p className={styles['inicio-descripcion']}>
          ¿Galletas, chocolate, café o algo de sal? Elige un producto y te llevamos a su categoría.
        </p>
        <Link to="/catalogo" className={styles['inicio-cta']}>
          Explora el catálogo
        </Link>
      </div>

      <nav className={styles['inicio-productos']} aria-label="Productos destacados por categoría">
        {PRODUCTOS_PORTADA.map((producto, indice) => (
          <ProductoFlotante
            key={producto.id}
            producto={producto}
            indice={indice}
            onEnfocar={enfocarProducto}
            onSoltar={soltarProducto}
            en3D={escena3D}
          />
        ))}
      </nav>

      <div className={styles['inicio-pie']}>
        <PersonajePensativo pensamiento={pensamiento} automatico={!punteroFino && !reducido} en3D={escena3D} />
      </div>

      <a href="https://poly.pizza" target="_blank" rel="noreferrer" className={styles['inicio-creditos']}>
        Modelos 3D: Poly Pizza (CC0)
      </a>
    </section>
  )
}

export default PortadaInicio
