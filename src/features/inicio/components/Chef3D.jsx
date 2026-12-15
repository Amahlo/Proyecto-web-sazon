import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils, Vector3 } from 'three'
import { posicionEmpaque, PRODUCTOS_PORTADA } from '../utils/objetosPortada'
import { altoFiguraChef, giroHaciaProducto } from '../utils/medidasChef'

const PIEL = '#c98d5f'
const PIEL_SOMBRA = '#a86f45'
const TELA = '#fbfaf2'
const GORRO = '#ffffff'
const VERDE = '#1b5a31'
const LIMA = '#7fba00'
const PELO = '#2a1605'
const SUAVIDAD = 4

function Material({ color, rugosidad = 0.6 }) {
  return <meshStandardMaterial color={color} roughness={rugosidad} metalness={0} />
}

function Capsula({ desde, hasta, radio, color }) {
  const { posicion, rotacion, largo } = useMemo(() => {
    const a = new Vector3(...desde)
    const b = new Vector3(...hasta)
    const direccion = b.clone().sub(a)
    return {
      posicion: a.clone().add(b).multiplyScalar(0.5).toArray(),
      rotacion: [0, 0, Math.atan2(direccion.y, direccion.x) - Math.PI / 2],
      largo: direccion.length(),
    }
  }, [desde, hasta])

  return (
    <mesh position={posicion} rotation={rotacion}>
      <capsuleGeometry args={[radio, largo, 8, 16]} />
      <Material color={color} />
    </mesh>
  )
}

const BRAZO_DESDE = [0.3, 0.2, 0.05]
const BRAZO_HASTA = [0.07, 0.42, 0.16]
const BOTONES = [
  [-0.07, 0.24],
  [-0.08, 0.13],
  [0.07, 0.26],
  [0.08, 0.15],
]
const NUBES_GORRO = [
  [0, 0.0, 0, 0.13],
  [-0.1, 0.06, 0, 0.085],
  [0.1, 0.06, 0, 0.085],
  [0, 0.1, 0.02, 0.1],
  [-0.05, 0.11, -0.05, 0.08],
  [0.05, 0.11, -0.05, 0.08],
]

function Chef3D({ punteroRef, enfocadoRef, animado, automatico }) {
  const chefRef = useRef(null)
  const cabezaRef = useRef(null)
  const torsoRef = useRef(null)
  const ojosRef = useRef([])
  const pupilasRef = useRef(null)
  const tamano = useThree((estado) => estado.size)
  const viewport = useThree((estado) => estado.viewport)

  const pxPorUnidad = tamano.width / viewport.width
  const escala = altoFiguraChef(tamano.width, tamano.height) / pxPorUnidad
  const base = [0, -viewport.height / 2, 0.6]

  useFrame((estado, delta) => {
    const chef = chefRef.current
    const cabeza = cabezaRef.current
    if (!chef || !cabeza) return

    const tiempo = animado ? estado.clock.elapsedTime : 0
    const puntero = automatico
      ? { x: Math.sin(tiempo * 0.35) * 0.6, y: Math.cos(tiempo * 0.27) * 0.3 }
      : punteroRef.current
    const producto = PRODUCTOS_PORTADA.find((item) => item.id === enfocadoRef.current)
    const destino = producto
      ? giroHaciaProducto(posicionEmpaque(producto, tamano.width))
      : { y: puntero.x * 0.55, x: puntero.y * 0.35 }

    chef.position.x = MathUtils.damp(chef.position.x, (-puntero.x * 10) / pxPorUnidad, SUAVIDAD, delta)
    cabeza.rotation.y = MathUtils.damp(cabeza.rotation.y, destino.y, SUAVIDAD, delta)
    cabeza.rotation.x = MathUtils.damp(cabeza.rotation.x, destino.x - 0.05, SUAVIDAD, delta)
    cabeza.rotation.z = MathUtils.damp(cabeza.rotation.z, producto ? 0 : -0.08 + Math.sin(tiempo * 0.6) * 0.04, SUAVIDAD, delta)

    if (pupilasRef.current) {
      pupilasRef.current.position.x = MathUtils.damp(pupilasRef.current.position.x, destino.y * 0.02, 8, delta)
      pupilasRef.current.position.y = MathUtils.damp(pupilasRef.current.position.y, -destino.x * 0.02, 8, delta)
    }

    if (torsoRef.current) torsoRef.current.scale.y = 1 + Math.sin(tiempo * 1.6) * 0.012

    const ciclo = tiempo % 4.2
    const parpado = animado && ciclo > 4.05 ? 0.12 : 1
    ojosRef.current.forEach((ojo) => {
      if (ojo) ojo.scale.y = MathUtils.damp(ojo.scale.y, parpado, 30, delta)
    })
  })

  return (
    <group ref={chefRef} position={base} scale={escala}>
      <group ref={torsoRef}>
        <mesh position={[0, 0.1, 0]} scale={[0.43, 0.3, 0.26]}>
          <sphereGeometry args={[1, 32, 24]} />
          <Material color={TELA} />
        </mesh>
        {BOTONES.map(([x, y]) => (
          <mesh key={`${x}-${y}`} position={[x, y, 0.235]}>
            <sphereGeometry args={[0.018, 12, 12]} />
            <Material color={VERDE} rugosidad={0.3} />
          </mesh>
        ))}
        <mesh position={[0, 0.33, 0.06]} rotation={[0.25, 0, 0]}>
          <torusGeometry args={[0.085, 0.028, 12, 24]} />
          <Material color={LIMA} rugosidad={0.5} />
        </mesh>
        <mesh position={[0, 0.27, 0.2]} rotation={[0.3, 0, Math.PI]}>
          <coneGeometry args={[0.055, 0.1, 16]} />
          <Material color={LIMA} rugosidad={0.5} />
        </mesh>
      </group>

      <mesh position={[0, 0.37, 0.02]}>
        <cylinderGeometry args={[0.06, 0.07, 0.1, 16]} />
        <Material color={PIEL_SOMBRA} />
      </mesh>

      <group ref={cabezaRef} position={[0, 0.48, 0.02]}>
        <group position={[0, 0.11, 0]}>
          <mesh scale={[0.155, 0.18, 0.15]}>
            <sphereGeometry args={[1, 32, 24]} />
            <Material color={PIEL} />
          </mesh>
          <mesh position={[-0.155, 0, 0]} scale={[0.03, 0.045, 0.025]}>
            <sphereGeometry args={[1, 12, 12]} />
            <Material color={PIEL} />
          </mesh>
          <mesh position={[0.155, 0, 0]} scale={[0.03, 0.045, 0.025]}>
            <sphereGeometry args={[1, 12, 12]} />
            <Material color={PIEL} />
          </mesh>
          <mesh position={[0, 0.06, -0.02]} scale={[0.158, 0.13, 0.145]}>
            <sphereGeometry args={[1, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <Material color={PELO} rugosidad={0.8} />
          </mesh>

          {[-0.055, 0.055].map((x, indice) => (
            <group key={x} position={[x, 0.02, 0.13]}>
              <group
                ref={(nodo) => {
                  ojosRef.current[indice] = nodo
                }}
              >
                <mesh scale={[0.032, 0.036, 0.015]}>
                  <sphereGeometry args={[1, 16, 12]} />
                  <meshStandardMaterial color="#ffffff" roughness={0.3} />
                </mesh>
              </group>
              <mesh position={[0, 0.06, 0]} rotation={[0, 0, x < 0 ? 0.12 : -0.2]}>
                <boxGeometry args={[0.055, 0.011, 0.01]} />
                <Material color={PELO} />
              </mesh>
            </group>
          ))}
          <group ref={pupilasRef}>
            {[-0.055, 0.055].map((x) => (
              <mesh key={x} position={[x, 0.018, 0.147]}>
                <sphereGeometry args={[0.016, 12, 12]} />
                <meshStandardMaterial color={PELO} roughness={0.2} />
              </mesh>
            ))}
          </group>

          <mesh position={[0, -0.03, 0.15]} scale={[0.026, 0.034, 0.03]}>
            <sphereGeometry args={[1, 12, 12]} />
            <Material color={PIEL_SOMBRA} />
          </mesh>
          {[-0.085, 0.085].map((x) => (
            <mesh key={x} position={[x, -0.05, 0.115]} scale={[0.03, 0.022, 0.01]}>
              <sphereGeometry args={[1, 12, 12]} />
              <meshStandardMaterial color="#e8735a" transparent opacity={0.35} roughness={0.8} />
            </mesh>
          ))}
          <mesh position={[0.008, -0.1, 0.135]} rotation={[0.2, 0, Math.PI + 0.12]}>
            <torusGeometry args={[0.03, 0.006, 8, 16, Math.PI * 0.8]} />
            <Material color="#7a3b22" />
          </mesh>

          <group position={[0, 0.14, -0.01]}>
            <mesh>
              <cylinderGeometry args={[0.145, 0.15, 0.07, 32]} />
              <Material color="#ecebdf" rugosidad={0.7} />
            </mesh>
            <group position={[0, 0.07, 0]}>
              {NUBES_GORRO.map(([x, y, z, radio]) => (
                <mesh key={`${x}-${y}-${z}`} position={[x, y, z]}>
                  <sphereGeometry args={[radio, 24, 16]} />
                  <Material color={GORRO} rugosidad={0.75} />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </group>

      <Capsula desde={BRAZO_DESDE} hasta={BRAZO_HASTA} radio={0.06} color={TELA} />
      <mesh position={[0.06, 0.45, 0.17]} scale={[0.045, 0.04, 0.04]}>
        <sphereGeometry args={[1, 16, 12]} />
        <Material color={PIEL} />
      </mesh>
    </group>
  )
}

export default Chef3D
