import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { MathUtils } from 'three'
import { useTexturaEmpaque } from '../hooks/useTexturaEmpaque'
import { escalaEmpaque, posicionEmpaque, PX_POR_CM } from '../utils/objetosPortada'

const SUAVIDAD = 4
const DESPLAZA_X_PX = 34
const DESPLAZA_Y_PX = 26
const SUBE_ETIQUETA_PX = 14

function medidasEnPantalla(producto, tamano, viewport) {
  const pxPorUnidad = tamano.width / viewport.width
  const { top, left } = posicionEmpaque(producto, tamano.width)
  const altoPx = producto.altoCm * PX_POR_CM * escalaEmpaque(tamano.width)
  return {
    pxPorUnidad,
    x: (left / 100 - 0.5) * viewport.width,
    y: (0.5 - top / 100) * viewport.height + SUBE_ETIQUETA_PX / pxPorUnidad,
    alto: altoPx / pxPorUnidad,
  }
}

function EmpaqueFlotante({ producto, indice, punteroRef, enfocadoRef, animado }) {
  const grupoRef = useRef(null)
  const cuerpoRef = useRef(null)
  const empaque = useTexturaEmpaque(producto)
  const tamano = useThree((estado) => estado.size)
  const viewport = useThree((estado) => estado.viewport)
  const medidas = medidasEnPantalla(producto, tamano, viewport)
  const fase = indice * 1.3
  const giroBase = MathUtils.degToRad(-producto.giro)

  useFrame((estado, delta) => {
    const grupo = grupoRef.current
    const cuerpo = cuerpoRef.current
    if (!grupo || !cuerpo) return

    const tiempo = animado ? estado.clock.elapsedTime : 0
    const puntero = punteroRef.current
    const enfocado = enfocadoRef.current === producto.id
    const vaiven = animado ? (Math.sin(tiempo * 0.9 + fase) * 7) / medidas.pxPorUnidad : 0

    const destinoX = medidas.x + (puntero.x * producto.profundidad * DESPLAZA_X_PX) / medidas.pxPorUnidad
    const destinoY = medidas.y - (puntero.y * producto.profundidad * DESPLAZA_Y_PX) / medidas.pxPorUnidad + vaiven
    const destinoEscala = enfocado ? 1.18 : 1

    grupo.position.x = MathUtils.damp(grupo.position.x, destinoX, SUAVIDAD, delta)
    grupo.position.y = MathUtils.damp(grupo.position.y, destinoY, SUAVIDAD, delta)
    grupo.scale.setScalar(MathUtils.damp(grupo.scale.x, destinoEscala, 8, delta))

    const balanceo = animado ? Math.sin(tiempo * 0.55 + fase) * 0.45 : 0
    cuerpo.rotation.y = MathUtils.damp(cuerpo.rotation.y, (enfocado ? 0 : balanceo) + puntero.x * 0.6, SUAVIDAD, delta)
    cuerpo.rotation.x = MathUtils.damp(cuerpo.rotation.x, puntero.y * 0.4 + (enfocado ? 0 : 0.08), SUAVIDAD, delta)
    cuerpo.rotation.z = MathUtils.damp(cuerpo.rotation.z, enfocado ? 0 : giroBase, SUAVIDAD, delta)
  })

  if (!empaque) return null

  const alto = medidas.alto
  const ancho = alto * empaque.aspecto
  const grosor = alto * producto.grosor
  const radio = Math.min(ancho, alto, grosor) * 0.45
  const proporcionCuerpo = producto.cuerpo ?? 0.94

  return (
    <group ref={grupoRef} position={[medidas.x, medidas.y, 0]}>
      <group ref={cuerpoRef} rotation={[0.08, 0, giroBase]}>
        <RoundedBox args={[ancho * proporcionCuerpo, alto * proporcionCuerpo, grosor]} radius={radio} smoothness={4}>
          <meshStandardMaterial color={producto.color} roughness={0.38} metalness={0.08} />
        </RoundedBox>
        <mesh position={[0, 0, grosor / 2 + 0.002]}>
          <planeGeometry args={[ancho, alto]} />
          <meshStandardMaterial
            map={empaque.textura}
            transparent
            alphaTest={0.4}
            roughness={0.45}
            envMapIntensity={0.5}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0, -grosor / 2 - 0.002]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[ancho, alto]} />
          <meshStandardMaterial
            map={empaque.textura}
            color="#9a9a9a"
            transparent
            alphaTest={0.4}
            roughness={0.6}
            envMapIntensity={0.5}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  )
}

export default EmpaqueFlotante
