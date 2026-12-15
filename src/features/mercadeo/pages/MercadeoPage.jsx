import { useState } from 'react'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoEstrella } from '@/features/comunidad/components/Iconos'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import FidelizacionProvider from '../fidelizacion/components/FidelizacionProvider'
import { usePuntosUsuario } from '../fidelizacion/hooks/usePuntosUsuario.jsx'
import { formatearPuntos } from '../fidelizacion/utils/formatters.js'
import PuntosCard from '../fidelizacion/components/PuntosCard.jsx'
import CampanasLista from '../campana/components/CampanasLista.jsx'
import CatalogoRecompensas from '../Catalogo/components/CatalogoRecompensas.jsx'
import CuponActivoCard from '../Cupones/CuponActivoCard/CuponActivoCard.jsx'
import CuponFormulario from '../Cupones/CuponFormulario/CuponFormulario.jsx'
import CuponValidador from '../Cupones/CuponValidador/CuponValidador.jsx'
import styles from './MercadeoPage.module.css'

function EncabezadoMercadeo() {
  const { puntos, nivel, cargando } = usePuntosUsuario()

  return (
    <EncabezadoComunidad
      etiqueta="Sa·zón · Campañas"
      icono={<IconoEstrella tamano={14} />}
      titulo="Campañas y Puntos"
      descripcion="Participa en campañas de temporada, acumula puntos, canjea recompensas y aplica tus cupones promocionales."
      aside={
        <PanelDato
          valor={cargando ? '…' : formatearPuntos(puntos)}
          titulo="puntos"
          detalle={`Nivel ${nivel} de fidelización`}
        />
      }
    />
  )
}

function CampanasConPuntos() {
  const { agregarPuntos } = usePuntosUsuario()
  return <CampanasLista onPuntosGanados={agregarPuntos} />
}

function MercadeoPage() {
  const [cuponAplicado, setCuponAplicado] = useState(null)
  const [estadoValidacion, setEstadoValidacion] = useState(null)

  return (
    <FidelizacionProvider>
      <section className={styles.page}>
        <EncabezadoMercadeo />

        <div className={styles.resumen}>
          <PuntosCard />

          <div className={styles.cupones}>
            <CuponValidador onResultadoValidacion={setEstadoValidacion} />
            <CuponFormulario
              onCuponAplicado={(cupon) => {
                setCuponAplicado(cupon)
                setEstadoValidacion(null)
              }}
            />
            <div className={styles.cuponActivo}>
              <CuponActivoCard cuponExterno={cuponAplicado} estadoValidacion={estadoValidacion} />
            </div>
          </div>
        </div>

        <section className={styles.bloque} aria-labelledby="mercadeo-campanas-titulo">
          <SeccionTitulo
            id="mercadeo-campanas-titulo"
            sobretitulo="Temporada"
            titulo="Campañas activas"
          />
          <CampanasConPuntos />
        </section>

        <CatalogoRecompensas />
      </section>
    </FidelizacionProvider>
  )
}

export default MercadeoPage
