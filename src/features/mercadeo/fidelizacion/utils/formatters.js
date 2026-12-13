export const formatearPuntos = (numero) => {
    if (numero === undefined || numero === null) return "0";
    return new Intl.NumberFormat('es-CO').format(numero);
};