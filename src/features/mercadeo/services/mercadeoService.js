import axiosClient from '../../../core/api/axiosClient'; // ← ajusta esta ruta a donde esté tu axiosClient

const RECOMPENSAS_MOCK = [
  {
    id: 1,
    nombre: 'Café de la casa',
    descripcion: 'Un café artesanal recién molido, cortesía de Sazón.',
    costoPuntos: 120,
    imagen: 'https://placehold.co/400x240?text=Caf%C3%A9',
  },
  {
    id: 2,
    nombre: 'Postre del día',
    descripcion: 'Elige tu postre favorito: tres leches, brownie o flan de coco.',
    costoPuntos: 250,
    imagen: 'https://placehold.co/400x240?text=Postre',
  },
  {
    id: 3,
    nombre: 'Cena para dos',
    descripcion: 'Menú completo con entrada, plato fuerte y bebida para dos personas.',
    costoPuntos: 900,
    imagen: 'https://placehold.co/400x240?text=Cena',
  },
  {
    id: 4,
    nombre: 'Descuento del 20 %',
    descripcion: 'Cupón válido en tu próxima compra de la despensa virtual.',
    costoPuntos: 400,
    imagen: 'https://placehold.co/400x240?text=20%25',
  },
];

const CANJES_REGISTRADOS = [];

const simularLatencia = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
};

let cuponActivoActual = CUPONES_MOCK.SAZON15;

export const mercadeoService = {
  async listarRecompensas() {
    await simularLatencia(600);
    return RECOMPENSAS_MOCK.map((recompensa) => ({ ...recompensa }));
  },

  async canjearRecompensa(idRecompensa) {
    await simularLatencia(500);

    const recompensa = RECOMPENSAS_MOCK.find((item) => item.id === idRecompensa);
    if (!recompensa) {
      throw new Error('La recompensa solicitada no existe.');
    }

    const canje = {
      idRecompensa,
      puntosDescontados: recompensa.costoPuntos,
      fecha: new Date().toISOString(),
    };
    CANJES_REGISTRADOS.push(canje);

    return canje;
  },

  async obtenerCuponActivo() {
    try {
      const { data } = await axiosClient.get('/mercadeo/cupones/activo');
      return data;
    } catch {
      return cuponActivoActual;
    }
  },

  async aplicarCupon(payload) {
    const codigoCupon = String(payload.codigoCupon ?? '').trim().toUpperCase();
    if (!codigoCupon) {
      throw new Error('Ingresa un código de cupón antes de continuar.');
    }

    try {
      const { data } = await axiosClient.post('/mercadeo/cupones/aplicar', {
        ...payload,
        codigoCupon,
      });
      cuponActivoActual = {
        ...data,
        codigoCupon: data.codigoCupon || codigoCupon,
      };
      return cuponActivoActual;
    } catch {
      const cupon = CUPONES_MOCK[codigoCupon];
      if (!cupon || !cupon.vigente) {
        throw new Error(`El código "${codigoCupon}" no existe o no está vigente.`);
      }

      cuponActivoActual = cupon;
      return cuponActivoActual;
    }
  },

  async validarCodigo(codigo) {
    const codigoNormalizado = String(codigo ?? '').trim().toUpperCase();

    try {
      const { data } = await axiosClient.post('/mercadeo/cupones/validar', {
        codigoCupon: codigoNormalizado,
      });
      return {
        ...data,
        codigoCupon: data.codigoCupon || codigoNormalizado,
      };
    } catch {
      const cupon = CUPONES_MOCK[codigoNormalizado];

      if (!cupon) {
        return {
          codigoCupon: codigoNormalizado,
          vigente: false,
          estado: 'Expirado',
          mensaje: `El código "${codigoNormalizado}" no existe o ya no está vigente.`,
        };
      }

      return {
        ...cupon,
        mensaje: cupon.vigente
          ? `Cupón ${cupon.codigoCupon} verificado: ${cupon.descripcion}.`
          : `El cupón ${cupon.codigoCupon} se encuentra expirado.`,
      };
    }
  },

  async getCampanas(params = {}) {
    try {
      const response = await axiosClient.get('/mercadeo/campanas', { params });
      return response.data;
    } catch (error) {
      console.error('Error consultando campañas', error);
      throw error;
    }
  },
};