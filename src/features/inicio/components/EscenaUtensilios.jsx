import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, useGLTF } from '@react-three/drei'
import { AgXToneMapping, MathUtils } from 'three'
import { PRODUCTOS_PORTADA, UTENSILIOS_PORTADA } from '../utils/objetosPortada'
import EmpaqueFlotante from './EmpaqueFlotante'
import Chef3D from './Chef3D'
import styles from './EscenaUtensilios.module.css'

UTENSILIOS_PORTADA.forEach(({ url }) => useGLTF.preload(url))

const SUAVIDAD = 3.5

function punteroActual(punteroRef, automatico, tiempo) {
  if (!automatico) return punteroRef.current
  return { x: Math.sin(tiempo * 0.35) * 0.6, y: Math.cos(tiempo * 0.27) * 0.4 }
}

function UtensilioFlotante({ utensilio, punteroRef, animado, automatico }) {
  const grupoRef = useRef(null)
  const giroRef = useRef(null)
  const { scene } = useGLTF(utensilio.url)
  const modelo = useMemo(() => scene.clone(true), [scene])
  const viewport = useThree((estado) => estado.viewport)
  const base = [(utensilio.x * viewport.width) / 2, (utensilio.y * viewport.height) / 2, utensilio.z]

  useFrame((estado, delta) => {
    const grupo = grupoRef.current
    const giro = giroRef.current
    if (!grupo || !giro || !animado) return

    const tiempo = estado.clock.elapsedTime
    const { width, height } = estado.viewport
    const puntero = punteroActual(punteroRef, automatico, tiempo)
    const vaiven = Math.sin(tiempo * 0.8 + utensilio.fase) * 0.12

    const destinoX = (utensilio.x * width) / 2 + puntero.x * utensilio.profundidad * 0.5
    const destinoY = (utensilio.y * height) / 2 - puntero.y * utensilio.profundidad * 0.4 + vaiven

    grupo.position.x = MathUtils.damp(grupo.position.x, destinoX, SUAVIDAD, delta)
    grupo.position.y = MathUtils.damp(grupo.position.y, destinoY, SUAVIDAD, delta)
    grupo.rotation.y = MathUtils.damp(grupo.rotation.y, puntero.x * 0.7, SUAVIDAD, delta)
    grupo.rotation.x = MathUtils.damp(grupo.rotation.x, puntero.y * 0.5, SUAVIDAD, delta)

    giro.rotation.x += delta * utensilio.giro[0]
    giro.rotation.y += delta * utensilio.giro[1]
  })

  return (
    <group ref={grupoRef} position={base} scale={utensilio.escala}>
      <group ref={giroRef} rotation={[utensilio.fase, utensilio.fase * 0.6, 0]}>
        <primitive object={modelo} />
      </group>
    </group>
  )
}

function EstudioDeLuz() {
  return (
    <Environment resolution={128}>
      <Lightformer form="rect" intensity={3.2} position={[0, 5, -1]} rotation-x={Math.PI / 2} scale={[10, 4, 1]} />
      <Lightformer form="rect" intensity={1.8} color="#e8f1ff" position={[-6, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
      <Lightformer form="rect" intensity={2} color="#fff1dc" position={[6, 1, 1]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
    </Environment>
  )
}

function EscenaUtensilios({ punteroRef, enfocadoRef, animado, automatico, onLista }) {
  return (
    <div className={styles['inicio-escena']} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={animado ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power', toneMapping: AgXToneMapping, toneMappingExposure: 1.4 }}
        onCreated={onLista}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#fff4e6" />
        <directionalLight position={[-4, 3, -6]} intensity={1.1} color="#dff3ff" />
        <Suspense fallback={null}>
          <EstudioDeLuz />
          {UTENSILIOS_PORTADA.map((utensilio) => (
            <UtensilioFlotante
              key={utensilio.id}
              utensilio={utensilio}
              punteroRef={punteroRef}
              animado={animado}
              automatico={automatico}
            />
          ))}
          {PRODUCTOS_PORTADA.map((producto, indice) => (
            <EmpaqueFlotante
              key={producto.id}
              producto={producto}
              indice={indice}
              punteroRef={punteroRef}
              enfocadoRef={enfocadoRef}
              animado={animado}
            />
          ))}
          <Chef3D punteroRef={punteroRef} enfocadoRef={enfocadoRef} animado={animado} automatico={automatico} />
        </Suspense>
      </Canvas>
    </div>
  )
}

export default EscenaUtensilios
