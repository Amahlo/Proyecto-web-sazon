import axiosClient from '@/core/api/axiosClient'

export const despensaService = {
  async getDespensa() {
    try {
      const response = await axiosClient.get('/despensa')
      return response.data
    } catch (error) {
      console.error('Error consultando despensa', error)
      throw error
    }
  },

  async eliminarItem(id) {
    if (id === undefined || id === null || id === "") {
      throw new Error('El ID del ingrediente es obligatorio para eliminarlo')
    }

    try {
      const response = await axiosClient.delete(`/despensa/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error eliminado el ingrediente con id ${id}`, error)
      throw error
    }
  },  
}