import styles from './botonParticipar.module.css'

function obtenerEtiqueta(participando, cargando) {
    if (cargando) return 'Registrando...'
    if (participando) return '✓ Participando'
    return 'Participar'
}

function BotonParticipar({ idCampana, participando = false, cargando = false, onParticipar }) {
    const clases = [
        'mercadeo-btn-participar',
        styles.boton,
        participando ? styles.participando : '',
        cargando ? styles.cargando : '',
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <button
            type="button"
            className={clases}
            onClick={() => onParticipar(idCampana)}
            disabled={cargando || participando}
            aria-busy={cargando}
        >
            {obtenerEtiqueta(participando, cargando)}
        </button>
    )
}

export default BotonParticipar