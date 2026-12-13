import { usePuntosUsuario } from '../hooks/UsePuntosUsuario.jsx';
import { formatearPuntos } from '../utils/formatters.js';
import BarraProgreso from './BarraProgreso.jsx';

export default function PuntosCard() {
  const { puntos, nivel, puntosSiguienteNivel, cargando, error } = usePuntosUsuario();

  if (cargando) {
    return (
      <aside
        style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          width: '100%',
          maxWidth: '320px',
          fontFamily: 'Inter, sans-serif',
          border: '1px solid #E0E0D5',
        }}
      >
        <p style={{ margin: 0, fontSize: '14px', color: '#3F4040' }}>
          Cargando puntos...
        </p>
      </aside>
    );
  }

  if (error) {
    return (
      <aside
        style={{
          backgroundColor: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
          width: '100%',
          maxWidth: '320px',
          fontFamily: 'Inter, sans-serif',
          border: '1px solid #E0E0D5',
        }}
      >
        <p style={{ margin: 0, fontSize: '14px', color: '#b91c1c' }}>
          {error}
        </p>
      </aside>
    );
  }

  const puntosFaltantes = Math.max(puntosSiguienteNivel - puntos, 0);

  return (
    <aside
      style={{
        backgroundColor: '#ffffff',
        padding: '20px',
        borderRadius: '12px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
        width: '100%',
        maxWidth: '320px',
        fontFamily: 'Inter, sans-serif',
        border: '1px solid #E0E0D5',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '12px',
        }}
      >
        <span style={{ color: '#3F4040', fontSize: '14px', fontWeight: '500' }}>
          Mis puntos
        </span>
        <span
          style={{
            backgroundColor: '#215E33',
            color: '#ffffff',
            padding: '4px 12px',
            borderRadius: '20px',
            fontWeight: 'bold',
            fontSize: '12px',
          }}
        >
          Nivel {nivel}
        </span>
      </div>

      <h2
        style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#2A1665',
          margin: '0 0 16px 0',
        }}
      >
        {formatearPuntos(puntos)}
      </h2>

      <BarraProgreso actual={puntos} meta={puntosSiguienteNivel} />

      <p style={{ fontSize: '12px', color: '#3F4040', marginTop: '8px', marginBottom: 0 }}>
        {formatearPuntos(puntosFaltantes)} puntos para el siguiente nivel
      </p>
    </aside>
  );
}