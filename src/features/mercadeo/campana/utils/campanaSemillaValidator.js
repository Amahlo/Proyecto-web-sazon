export function idsSonConsecutivos(campanas) {
    return campanas.every((campana, indice) => campana.id === indice + 1)
}

export function filtrarParticipacionesValidas(campanas, idsParticipando) {
    const idsExistentes = new Set(campanas.map((campana) => campana.id))
    return idsParticipando.filter((id) => idsExistentes.has(id))
}

export function validarSemillaCampanas(campanas, idsParticipando = []) {
    if (!Array.isArray(campanas) || campanas.length === 0) {
        return { valido: false, errores: ['La semilla debe ser un arreglo con al menos una campaña.'] }
    }

    const errores = []

    if (!idsSonConsecutivos(campanas)) {
        errores.push('Los IDs de las campañas deben ser consecutivos y empezar en 1.')
    }

    const validas = filtrarParticipacionesValidas(campanas, idsParticipando)
    if (validas.length !== idsParticipando.length) {
        const huerfanas = idsParticipando.filter((id) => !validas.includes(id))
        errores.push(`Las participaciones apuntan a campañas inexistentes: ${huerfanas.join(', ')}`)
    }

    return { valido: errores.length === 0, errores }
}