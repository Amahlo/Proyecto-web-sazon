export default function BarraProgreso({ actual = 0, meta = 0 }) {
  const actualSeguro = Number.isFinite(Number(actual)) ? Math.max(Number(actual), 0) : 0;
  const metaSegura = Number.isFinite(Number(meta)) && Number(meta) > 0 ? Number(meta) : 0;
  const porcentaje = metaSegura > 0 ? Math.min((actualSeguro / metaSegura) * 100, 100) : 0;

  return (
    <div
      style={{
        width: '100%',
        height: '8px',
        backgroundColor: '#f3f4f6',
        borderRadius: '999px',
        marginBottom: '12px',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${porcentaje}%`,
          height: '100%',
          backgroundColor: '#65a30d',
          borderRadius: '999px',
          transition: 'width 0.3s ease',
        }}
      />
    </div>
  );
}