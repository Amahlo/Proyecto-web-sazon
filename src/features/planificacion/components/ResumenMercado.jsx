const formatearNumero = (valor) => new Intl.NumberFormat('es-CO').format(Number(valor) || 0);

export default function ResumenMercado({ resumen }) {
  const { recetas = 0, enDespensa = 0, porComprar = 0, comprados = 0 } = resumen ?? {};

  const tarjetas = [
    { etiqueta: 'Recetas del plan', valor: formatearNumero(recetas) },
    { etiqueta: 'Ya en despensa', valor: `${formatearNumero(enDespensa)} ítems` },
    { etiqueta: 'Por comprar', valor: `${formatearNumero(porComprar)} ítems` },
    { etiqueta: 'Comprados', valor: `${formatearNumero(comprados)} ítems` },
  ];

  return (
    <dl className="planificador-stats" aria-label="Resumen de la lista de mercado">
      {tarjetas.map((tarjeta) => (
        <div key={tarjeta.etiqueta} className="planificador-tarjeta planificador-resumen-card">
          <dt>{tarjeta.etiqueta}</dt>
          <dd>{tarjeta.valor}</dd>
        </div>
      ))}
    </dl>
  );
}