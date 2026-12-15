import { CanvasTexture, SRGBColorSpace } from 'three'

const UMBRAL_BLANCO = 236
const UMBRAL_ALFA = 24

const cargarImagen = (url) =>
  new Promise((resolver, rechazar) => {
    const imagen = new Image()
    imagen.decoding = 'async'
    imagen.onload = () => resolver(imagen)
    imagen.onerror = rechazar
    imagen.src = url
  })

const esFondo = (datos, indice) =>
  datos[indice + 3] < UMBRAL_ALFA ||
  (datos[indice] >= UMBRAL_BLANCO && datos[indice + 1] >= UMBRAL_BLANCO && datos[indice + 2] >= UMBRAL_BLANCO)

function quitarFondo(contexto, ancho, alto) {
  const pixeles = contexto.getImageData(0, 0, ancho, alto)
  const datos = pixeles.data
  const visitado = new Uint8Array(ancho * alto)
  const pila = []

  for (let x = 0; x < ancho; x += 1) pila.push(x, (alto - 1) * ancho + x)
  for (let y = 0; y < alto; y += 1) pila.push(y * ancho, y * ancho + ancho - 1)

  while (pila.length) {
    const posicion = pila.pop()
    if (visitado[posicion] || !esFondo(datos, posicion * 4)) continue
    visitado[posicion] = 1
    datos[posicion * 4 + 3] = 0
    const x = posicion % ancho
    if (x > 0) pila.push(posicion - 1)
    if (x < ancho - 1) pila.push(posicion + 1)
    if (posicion >= ancho) pila.push(posicion - ancho)
    if (posicion < ancho * (alto - 1)) pila.push(posicion + ancho)
  }

  contexto.putImageData(pixeles, 0, 0)
  return datos
}

function medirSilueta(datos, ancho, alto) {
  let minX = ancho
  let minY = alto
  let maxX = 0
  let maxY = 0
  let n = 0
  let sumaX = 0
  let sumaY = 0
  let sumaXX = 0
  let sumaYY = 0
  let sumaXY = 0

  for (let y = 0; y < alto; y += 1) {
    for (let x = 0; x < ancho; x += 1) {
      if (datos[(y * ancho + x) * 4 + 3] < UMBRAL_ALFA) continue
      minX = Math.min(minX, x)
      minY = Math.min(minY, y)
      maxX = Math.max(maxX, x)
      maxY = Math.max(maxY, y)
      n += 1
      sumaX += x
      sumaY += y
      sumaXX += x * x
      sumaYY += y * y
      sumaXY += x * y
    }
  }

  if (!n) return { recorte: { x: 0, y: 0, ancho, alto }, angulo: 0 }
  const mediaX = sumaX / n
  const mediaY = sumaY / n
  const varX = sumaXX / n - mediaX * mediaX
  const varY = sumaYY / n - mediaY * mediaY
  const cov = sumaXY / n - mediaX * mediaY
  return {
    recorte: { x: minX, y: minY, ancho: maxX - minX + 1, alto: maxY - minY + 1 },
    angulo: 0.5 * Math.atan2(2 * cov, varX - varY),
  }
}

function lienzoDe(ancho, alto) {
  const lienzo = document.createElement('canvas')
  lienzo.width = Math.round(ancho)
  lienzo.height = Math.round(alto)
  return lienzo
}

function enderezar(origen, angulo) {
  const coseno = Math.abs(Math.cos(angulo))
  const seno = Math.abs(Math.sin(angulo))
  const destino = lienzoDe(origen.width * coseno + origen.height * seno, origen.width * seno + origen.height * coseno)
  const contexto = destino.getContext('2d', { willReadFrequently: true })
  contexto.translate(destino.width / 2, destino.height / 2)
  contexto.rotate(-angulo)
  contexto.drawImage(origen, -origen.width / 2, -origen.height / 2)
  return destino
}

function recortar(origen, recorte) {
  const destino = lienzoDe(recorte.ancho, recorte.alto)
  destino.getContext('2d').drawImage(origen, recorte.x, recorte.y, recorte.ancho, recorte.alto, 0, 0, recorte.ancho, recorte.alto)
  return destino
}

export async function texturaEmpaque({ foto, enderezarFoto }) {
  const imagen = await cargarImagen(foto)
  let lienzo = lienzoDe(imagen.naturalWidth, imagen.naturalHeight)
  let contexto = lienzo.getContext('2d', { willReadFrequently: true })
  contexto.drawImage(imagen, 0, 0)
  let datos = quitarFondo(contexto, lienzo.width, lienzo.height)
  let { recorte, angulo } = medirSilueta(datos, lienzo.width, lienzo.height)

  if (enderezarFoto && Math.abs(angulo) > 0.05) {
    lienzo = enderezar(lienzo, angulo)
    contexto = lienzo.getContext('2d', { willReadFrequently: true })
    datos = contexto.getImageData(0, 0, lienzo.width, lienzo.height).data
    recorte = medirSilueta(datos, lienzo.width, lienzo.height).recorte
  }

  const textura = new CanvasTexture(recortar(lienzo, recorte))
  textura.colorSpace = SRGBColorSpace
  textura.anisotropy = 4
  return { textura, aspecto: recorte.ancho / recorte.alto }
}
