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

export const recompensasService = {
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
};