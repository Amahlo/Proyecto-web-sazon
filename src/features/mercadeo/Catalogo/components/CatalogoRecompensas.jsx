import { useState } from 'react';
import { useRecompensas } from '../hooks/useRecompensas';
import { useCanje } from '../hooks/useCanje';
import RecompensaCard from './RecompensaCard';
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo';
import styles from './CatalogoRecompensas.module.css';

const SALDO_INICIAL = 500;

function CatalogoRecompensas() {
  const { recompensas, cargando, error } = useRecompensas();
  const [saldo, setSaldo] = useState(SALDO_INICIAL);

  const { canjear, procesandoId, mensaje } = useCanje({
    onCanjeExitoso: (puntos) => setSaldo((saldoActual) => saldoActual - puntos),
  });

  if (cargando) {
    return (
      <p role="status" className={styles['mercadeo-catalogo-estado']}>
        Cargando recompensas…
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className={styles['mercadeo-catalogo-estado']}>
        {error}
      </p>
    );
  }

  return (
    <section className={styles['mercadeo-catalogo']} aria-labelledby="titulo-catalogo">
      <SeccionTitulo
        id="titulo-catalogo"
        sobretitulo="Recompensas"
        titulo="Catálogo de recompensas"
        complemento={`Tu saldo: ${saldo.toLocaleString('es-CO')} puntos`}
      />

      {mensaje && (
        <p role="alert" className={styles[`mercadeo-mensaje-${mensaje.tipo}`]}>
          {mensaje.texto}
        </p>
      )}

      <div className={styles['mercadeo-catalogo-grid']}>
        {recompensas.map((recompensa) => (
          <RecompensaCard
            key={recompensa.id}
            recompensa={recompensa}
            saldo={saldo}
            onCanjear={canjear}
            procesandoId={procesandoId}
          />
        ))}
      </div>
    </section>
  );
}

export default CatalogoRecompensas;