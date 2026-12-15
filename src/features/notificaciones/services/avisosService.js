import { mercadeoService } from '@/features/mercadeo/campana/services/mercadeoService'
import { obtenerPuntosUsuario } from '@/features/mercadeo/fidelizacion/services/fidelizacionService'
import { semaforoService } from '@/features/nutricion/services/semaforoService'
import { menus } from '@/features/planificacion/data/menus'
import { recetas } from '@/features/planificacion/data/recetas'
import { CLAVE_GUARDADAS_COMUNIDAD } from '@/features/recetario/services/favoritosRecetaService'
import { claveDiaSemana, claveFecha, describirVencimiento, diasHasta } from '../utils/fechasAvisos'

const CLAVE_LEIDOS = 'sazon.notificaciones.leidos'
const DIAS_AVISO_CAMPANA = 7
const ID_RECETA_ANALIZADA = 1

const VERBOS_COMIDA = {
  desayuno: 'desayunas',
  almuerzo: 'almuerzas',
  merienda: 'meriendas',
  cena: 'cenas',
}

const formatoNumero = new Intl.NumberFormat('es-CO')

async function avisosDeCampanas(hoy) {
  const [campanas, participaciones] = await Promise.all([
    mercadeoService.listarCampanas(),
    mercadeoService.listarParticipaciones(),
  ])

  return campanas
    .map((campana) => ({ campana, dias: diasHasta(campana.vigenciaHasta, hoy) }))
    .filter(({ campana, dias }) =>
      dias !== null && dias >= 0 && dias <= DIAS_AVISO_CAMPANA && !participaciones.includes(campana.id),
    )
    .sort((a, b) => a.dias - b.dias)
    .map(({ campana, dias }) => ({
      id: `campana-${campana.id}-${campana.vigenciaHasta}`,
      tipo: 'campana',
      modulo: 'Campañas',
      titulo: `«${campana.titulo}» ${describirVencimiento(dias)}`,
      detalle: `Participa y gana ${formatoNumero.format(campana.puntos)} puntos.`,
      ruta: '/mercadeo',
    }))
}

async function avisosDePuntos() {
  const { puntos, nivel, puntosParaSiguienteNivel } = await obtenerPuntosUsuario()
  const titulo =
    puntosParaSiguienteNivel > 0
      ? `Te faltan ${formatoNumero.format(puntosParaSiguienteNivel)} puntos para el nivel ${nivel + 1}`
      : `Ya puedes subir al nivel ${nivel + 1}`

  return [
    {
      id: `puntos-${puntos}`,
      tipo: 'puntos',
      modulo: 'Puntos',
      titulo,
      detalle: `Tienes ${formatoNumero.format(puntos)} puntos para canjear por recompensas.`,
      ruta: '/mercadeo',
    },
  ]
}

async function avisosDelPlan(hoy) {
  const plan = menus[0]
  const dia = claveDiaSemana(hoy)
  const comidas = plan.asignaciones
    .filter((asignacion) => asignacion.dia === dia)
    .map((asignacion) => ({
      verbo: VERBOS_COMIDA[asignacion.tiempoComida] ?? asignacion.tiempoComida,
      receta: recetas.find((receta) => receta.id === asignacion.idReceta),
    }))
    .filter(({ receta }) => receta)

  if (comidas.length === 0) return []

  const [primera, ...resto] = comidas
  return [
    {
      id: `plan-${plan.id}-${claveFecha(hoy)}`,
      tipo: 'plan',
      modulo: 'Planificador',
      titulo: `Hoy ${primera.verbo}: ${primera.receta.nombre}`,
      detalle:
        resto.length > 0
          ? `Y ${resto.length} ${resto.length === 1 ? 'comida más' : 'comidas más'} en tu «${plan.nombre}».`
          : `Así lo dice tu «${plan.nombre}». Revisa la lista de mercado.`,
      ruta: '/planificacion',
    },
  ]
}

async function avisosDeNutricion() {
  const semaforo = await semaforoService.obtenerSemaforoPorPerfilActivo(ID_RECETA_ANALIZADA)
  if (!semaforo || semaforo.avisos.length === 0) return []

  const nutrientes = semaforo.indicadores
    .filter(({ estado }) => estado === 'alto')
    .map(({ nombre }) => nombre.toLowerCase())

  return [
    {
      id: `nutricion-${ID_RECETA_ANALIZADA}-${nutrientes.join('-')}`,
      tipo: 'nutricion',
      modulo: 'Nutrición',
      titulo: `${semaforo.nombreReceta} supera tu meta de ${nutrientes.join(' y ')}`,
      detalle: `Sugerencia: ${semaforo.avisos[0].sugerencia}.`,
      ruta: '/nutricion',
    },
  ]
}

async function avisosDeGuardadas() {
  const crudo = localStorage.getItem(CLAVE_GUARDADAS_COMUNIDAD)
  const guardadas = crudo ? JSON.parse(crudo) : []
  const total = Array.isArray(guardadas) ? guardadas.length : 0
  if (total === 0) return []

  return [
    {
      id: `guardadas-${total}`,
      tipo: 'guardadas',
      modulo: 'Comunidad',
      titulo: `Tienes ${total} ${total === 1 ? 'receta guardada' : 'recetas guardadas'} para cocinar`,
      detalle: 'Encuéntralas en tus colecciones de la comunidad.',
      ruta: '/comunidad',
    },
  ]
}

export const avisosService = {
  async listarAvisos(hoy = new Date()) {
    const resultados = await Promise.allSettled([
      avisosDeCampanas(hoy),
      avisosDelPlan(hoy),
      avisosDeNutricion(),
      avisosDePuntos(),
      avisosDeGuardadas(),
    ])

    return resultados.flatMap((resultado) =>
      resultado.status === 'fulfilled' ? resultado.value : [],
    )
  },

  leerLeidos() {
    try {
      const crudo = localStorage.getItem(CLAVE_LEIDOS)
      const leidos = crudo ? JSON.parse(crudo) : []
      return Array.isArray(leidos) ? leidos : []
    } catch {
      return []
    }
  },

  guardarLeidos(ids) {
    localStorage.setItem(CLAVE_LEIDOS, JSON.stringify(ids))
  },
}
