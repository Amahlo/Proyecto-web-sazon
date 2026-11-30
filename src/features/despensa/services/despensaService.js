import axiosClient from '@/core/api/axiosClient'

const DESPENSA_ENDPOINT = '/despensa'

export const despensaService = {
  async listarDespensa() {
    try {
      const response = await axiosClient.get(DESPENSA_ENDPOINT)
      return response.data
    } catch (error) {
      console.error('Error consultando la despensa', error)
      throw error
    }
  },

  async agregarItem(payload) {
    try {
      const response = await axiosClient.post(DESPENSA_ENDPOINT, payload)
      return response.data
    } catch (error) {
      console.error('Error agregando el ingrediente a la despensa', error)
      throw error
    }
  },
}