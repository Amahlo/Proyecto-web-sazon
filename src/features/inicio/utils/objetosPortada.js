import noelLogo from '@/assets/images/noel.svg'
import coronaLogo from '@/assets/images/corona.svg'
import jetLogo from '@/assets/images/jet.svg'
import zenuLogo from '@/assets/images/zenu.png'
import pietranLogo from '@/assets/images/pietran.png'
import doriaLogo from '@/assets/images/doriapng.png'
import fotoFestival from '@/features/catalogo/assets/festival.jpg'
import fotoZenu from '@/features/catalogo/assets/zenu.jpg'
import fotoJet from '@/features/catalogo/assets/jet.jpg'
import fotoSelloRojo from '@/features/catalogo/assets/sello-rojo.jpg'
import fotoDoria from '@/features/catalogo/assets/doria.jpg'
import fotoCorona from '../assets/empaques/corona.png'
import fotoPietran from '../assets/empaques/pietran.png'

export const PRODUCTOS_PORTADA = [
  {
    id: 'noel',
    nombre: 'Galletas Noel',
    categoria: 'galletas',
    forma: 'paquete',
    logo: noelLogo,
    foto: fotoFestival,
    grosor: 0.3,
    altoCm: 10,
    color: '#c8102e',
    posicion: { top: 16, left: 11 },
    posicionMovil: { top: 9, left: 18 },
    profundidad: 1,
    giro: -10,
  },
  {
    id: 'corona',
    nombre: 'Chocolate Corona',
    categoria: 'chocolates',
    forma: 'tableta',
    logo: coronaLogo,
    foto: fotoCorona,
    enderezarFoto: true,
    grosor: 0.12,
    altoCm: 9,
    color: '#643b22',
    posicion: { top: 20, left: 84 },
    posicionMovil: { top: 9, left: 80 },
    profundidad: 0.7,
    giro: 12,
  },
  {
    id: 'pietran',
    nombre: 'Jamón Pietrán',
    categoria: 'carnes-frias',
    forma: 'bandeja',
    logo: pietranLogo,
    foto: fotoPietran,
    grosor: 0.18,
    cuerpo: 0.55,
    altoCm: 12,
    color: '#5c1027',
    posicion: { top: 9, left: 62 },
    posicionMovil: { top: 45, left: 80 },
    profundidad: 0.45,
    giro: 6,
  },
  {
    id: 'zenu',
    nombre: 'Salchichas Zenú',
    categoria: 'carnes-frias',
    forma: 'empacado',
    logo: zenuLogo,
    foto: fotoZenu,
    grosor: 0.24,
    altoCm: 13,
    color: '#d6121a',
    posicion: { top: 52, left: 15 },
    posicionMovil: { top: 45, left: 20 },
    profundidad: 1.2,
    giro: -6,
  },
  {
    id: 'jet',
    nombre: 'Chocolatina Jet',
    categoria: 'chocolates',
    forma: 'barra',
    logo: jetLogo,
    foto: fotoJet,
    grosor: 0.2,
    altoCm: 26,
    color: '#1b3f9a',
    posicion: { top: 55, left: 86 },
    posicionMovil: { top: 60, left: 80 },
    profundidad: 0.9,
    giro: -14,
  },
  {
    id: 'sellorojo',
    nombre: 'Café Sello Rojo',
    categoria: 'cafe',
    forma: 'frasco',
    marca: 'Sello Rojo',
    foto: fotoSelloRojo,
    grosor: 0.26,
    altoCm: 22,
    color: '#b3121b',
    posicion: { top: 78, left: 24 },
    posicionMovil: { top: 59, left: 20 },
    profundidad: 1.4,
    giro: 8,
  },
  {
    id: 'doria',
    nombre: 'Pasta Doria',
    categoria: 'pastas',
    forma: 'caja',
    logo: doriaLogo,
    foto: fotoDoria,
    grosor: 0.16,
    altoCm: 32,
    color: '#1d3f8f',
    posicion: { top: 80, left: 75 },
    posicionMovil: { top: 73, left: 16 },
    profundidad: 1.1,
    giro: 10,
  },
]

const urlModelo = (nombre) => new URL(`../assets/models/${nombre}.glb`, import.meta.url).href

export const UTENSILIOS_PORTADA = [
  { id: 'sarten', x: -0.3, y: 0.94, z: -2.5, escala: 1.1, profundidad: 0.5, giro: [0.12, 0.3], fase: 0.4 },
  { id: 'batidor', x: 0.3, y: 0.82, z: -1, escala: 0.7, profundidad: 0.8, giro: [0.25, 0.4], fase: 1.3 },
  { id: 'olla', x: 0.66, y: -0.05, z: -2.5, escala: 0.75, profundidad: 0.4, giro: [0.1, 0.25], fase: 2.1 },
  { id: 'cuchara', x: -0.84, y: -0.36, z: -0.5, escala: 1.1, profundidad: 1, giro: [0.3, 0.2], fase: 0.9 },
  { id: 'pan', x: 0.93, y: 0.48, z: -1.5, escala: 0.6, profundidad: 0.6, giro: [0.15, 0.35], fase: 2.7 },
  { id: 'tomate', x: -0.3, y: -0.6, z: -1, escala: 0.55, profundidad: 0.9, giro: [0.35, 0.2], fase: 1.8 },
  { id: 'limon', x: 0.44, y: -0.68, z: -0.5, escala: 0.5, profundidad: 1.1, giro: [0.2, 0.45], fase: 0.2 },
  { id: 'aguacate', x: -0.96, y: 0.22, z: -2, escala: 0.6, profundidad: 0.5, giro: [0.25, 0.3], fase: 3.1 },
].map((utensilio) => ({ ...utensilio, url: urlModelo(utensilio.id) }))

export const PENSAMIENTO_INICIAL = '¿Qué preparo hoy?'

const limitar = (valor) => Math.max(-1, Math.min(1, valor))

export const normalizarPuntero = (x, y, ancho, alto) => ({
  x: ancho > 0 ? limitar((x / ancho) * 2 - 1) : 0,
  y: alto > 0 ? limitar((y / alto) * 2 - 1) : 0,
})

export const variablesPosicion = ({ posicion, posicionMovil, profundidad, giro, color }, indice) => ({
  '--inicio-top': `${posicion.top}%`,
  '--inicio-left': `${posicion.left}%`,
  '--inicio-top-movil': `${posicionMovil.top}%`,
  '--inicio-left-movil': `${posicionMovil.left}%`,
  '--inicio-profundidad': profundidad,
  '--inicio-giro': `${giro}deg`,
  '--inicio-color': color,
  '--inicio-retraso': `${indice * -1.3}s`,
  '--inicio-duracion': `${6 + (indice % 3) * 1.4}s`,
})

export const PX_POR_CM = 4.2

export const escalaEmpaque = (anchoPantalla) => {
  if (anchoPantalla >= 1280) return 1
  if (anchoPantalla >= 768) return 0.85
  return 0.66
}

export const posicionEmpaque = (producto, anchoPantalla) =>
  anchoPantalla >= 768 ? producto.posicion : producto.posicionMovil
