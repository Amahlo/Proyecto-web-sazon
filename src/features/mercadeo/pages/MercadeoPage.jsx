import { useState } from 'react'


// ===== IMPORTS · Bloque 1: Mis puntos (Andrés Felipe) =====
import { FidelizacionProvider, usePuntosUsuario } from '../fidelizacion/hooks/UsePuntosUsuario.jsx';
import PuntosCard from '../fidelizacion/components/PuntosCard.jsx';

// ===== IMPORTS · Bloque 2: Campañas (Jorge Chaves) =====
import CampanasLista from '../campana/components/CampanasLista.jsx'

// ===== IMPORTS · Bloque 3: Recompensas (José Javier) =====
// (agrega aquí solo tus imports)
import CatalogoRecompensas from '../Catalogo/components/CatalogoRecompensas.jsx'

// ===== IMPORTS · Bloque 4: Cupones (Julian Obando) =====
import CuponActivoCard from '../Cupones/CuponActivoCard/CuponActivoCard.jsx'
import CuponFormulario from '../Cupones/CuponFormulario/CuponFormulario.jsx'
import CuponValidador from '../Cupones/CuponValidador/CuponValidador.jsx'

import styles from './MercadeoPage.module.css'


// Une campañas con puntos sin que una feature importe a la otra.
// Debe renderizarse dentro de FidelizacionProvider.
function CampanasConPuntos() {
  const { agregarPuntos } = usePuntosUsuario()
  return <CampanasLista onPuntosGanados={agregarPuntos} />
}


function MercadeoPage() {
  // ===== ESTADO · Bloque 1: Mis puntos (Andrés Felipe) =====
  // (agrega aquí solo tu estado o hooks)

  // ===== ESTADO · Bloque 2: Campañas (Jorge Chaves) =====
  // (las campañas no necesitan estado en esta página)

  // ===== ESTADO · Bloque 3: Recompensas (José Javier) =====
  // (agrega aquí solo tu estado o hooks)

  // ===== ESTADO · Bloque 4: Cupones (Julian Obando) =====
  const [cuponAplicado, setCuponAplicado] = useState(null)
  const [estadoValidacion, setEstadoValidacion] = useState(null)


  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <p className={styles.kicker}>Promociones</p>
        <h1>Mercadeo y Cupones</h1>
        <p>Aplica cupones promocionales y consulta su vigencia.</p>
      </header>

      <div className={styles.filaSuperior}>
        {/* Un solo provider para que Mis puntos y Campañas compartan los puntos */}
        <FidelizacionProvider>

          {/* ===== BLOQUE 1: Mis puntos (Andrés Felipe) ===== */}
          <PuntosCard />

          {/* ===== BLOQUE 4: Cupones (Julian Obando) ===== */}
          <div className={styles.validadorCompacto}>
            <CuponValidador onResultadoValidacion={setEstadoValidacion} />
          </div>

          <div className={styles.cuponFormCompacto}>
            <CuponFormulario
              onCuponAplicado={(cupon) => {
                setCuponAplicado(cupon)
                setEstadoValidacion(null)
              }}
            />
          </div>

          <div className={styles.cuponActivoCompacto}>
            <CuponActivoCard
              cuponExterno={cuponAplicado}
              estadoValidacion={estadoValidacion}
            />
          </div>
          {/* ===== BLOQUE 3: Recompensas (José Javier) ===== */}
          {/* (agrega aquí solo tu componente) */}
          <CatalogoRecompensas />

          {/* ===== BLOQUE 2: Campañas (Jorge Chaves) ===== */}
          <CampanasConPuntos />

        </FidelizacionProvider>
      </div>
    </section>
  );
}

export default MercadeoPage;
