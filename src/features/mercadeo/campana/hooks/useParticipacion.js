import { useEffect, useRef, useState } from 'react'
import { mercadeoService } from '../services/mercadeoService'


export function useParticipacion({ onParticipacionExitosa } = {}) {
    const [idsParticipando, setIdsParticipando] = useState([])
    const [idEnProceso, setIdEnProceso] = useState(null)
    const [error, setError] = useState(null)
    const montado = useRef(false)


    useEffect(() => {
        montado.current = true


        async function cargarParticipaciones() {
            try {
                const ids = await mercadeoService.listarParticipaciones()
                if (montado.current) setIdsParticipando(ids)
            } catch {
                if (montado.current) setError('No pudimos cargar tus participaciones.')
            }
        }


        cargarParticipaciones()


        return () => {
            montado.current = false
        }
    }, [])


    async function participar(idCampana) {
        if (idEnProceso !== null || idsParticipando.includes(idCampana)) return


        setIdEnProceso(idCampana)
        setError(null)


        try {
            const resultado = await mercadeoService.participarCampana(idCampana)
            if (montado.current) {
                setIdsParticipando((actuales) =>
                    actuales.includes(idCampana) ? actuales : [...actuales, idCampana],
                )
            }
            onParticipacionExitosa?.(resultado)
        } catch {
            if (montado.current) setError('No pudimos registrar tu participación. Intenta de nuevo.')
        } finally {
            if (montado.current) setIdEnProceso(null)
        }
    }


    return { idsParticipando, idEnProceso, error, participar }
}