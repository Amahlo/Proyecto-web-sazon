import axiosClient from '@/core/api/axiosClient'

const CUPONES_MOCK = {
  SAZON15: {
    codigoCupon: 'SAZON15',
    descripcion: '15% en productos Noel',
    descuento: 15,
    tipo: 'porcentaje',
    vigente: true,
    estado: 'Válido',
  },
  NOEL20: {
    codigoCupon: 'NOEL20',
    descripcion: '20% de descuento en selección de panadería y galletas',
    descuento: 20,
    tipo: 'porcentaje',
    vigente: true,
    estado: 'Válido',
  },
  VIEJO10: {
    codigoCupon: 'VIEJO10',
    descripcion: '10% en temporada anterior',
    descuento: 10,
    tipo: 'porcentaje',
    vigente: false,
    estado: 'Expirado',
  },
}

let cuponActivoActual = CUPONES_MOCK.SAZON15

export const mercadeoService = {
  async obtenerCuponActivo() {
    try {
      const { data } = await axiosClient.get('/mercadeo/cupones/activo')
      return data
    } catch {
      return cuponActivoActual
    }
  },

  async aplicarCupon(payload) {
    const codigoCupon = String(payload.codigoCupon ?? '').trim().toUpperCase()
    if (!codigoCupon) {
      throw new Error('Ingresa un código de cupón antes de continuar.')
    }

    try {
      const { data } = await axiosClient.post('/mercadeo/cupones/aplicar', {
        ...payload,
        codigoCupon,
      })
      cuponActivoActual = {
        ...data,
        codigoCupon: data.codigoCupon || codigoCupon,
      }
      return cuponActivoActual
    } catch {
      const cupon = CUPONES_MOCK[codigoCupon]
      if (!cupon || !cupon.vigente) {
        throw new Error(`El código "${codigoCupon}" no existe o no está vigente.`)
      }

      cuponActivoActual = cupon
      return cuponActivoActual
    }
  },

  async validarCodigo(codigo) {
    const codigoNormalizado = String(codigo ?? '').trim().toUpperCase()

    try {
      const { data } = await axiosClient.post('/mercadeo/cupones/validar', {
        codigoCupon: codigoNormalizado,
      })
      return {
        ...data,
        codigoCupon: data.codigoCupon || codigoNormalizado,
      }
    } catch {
      const cupon = CUPONES_MOCK[codigoNormalizado]

      if (!cupon) {
        return {
          codigoCupon: codigoNormalizado,
          vigente: false,
          estado: 'Expirado',
          mensaje: `El código "${codigoNormalizado}" no existe o ya no está vigente.`,
        }
      }

      return {
        ...cupon,
        mensaje: cupon.vigente
          ? `Cupón ${cupon.codigoCupon} verificado: ${cupon.descripcion}.`
          : `El cupón ${cupon.codigoCupon} se encuentra expirado.`,
      }
    }
  },

  async getCampanas(params = {}) {
    try {
      const response = await axiosClient.get('/mercadeo/campanas', { params })
      return response.data
    } catch (error) {
      console.error('Error consultando campañas', error)
      throw error
    }
  },
}
