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
}