import { useListaMercado } from '../hooks/useListaMercado';
import { agruparPorPasillo } from '../utils/fotosMercado';
import FotoIngrediente from './FotoIngrediente';
import ListaMercadoItem from './ListaMercadoItem';
import ResumenMercado from './ResumenMercado';
import styles from './ListaMercado.module.css';

export default function ListaMercado({ idPlan }) {
  const { lista, cargando, error, generar, recargar, cambiarEstadoItem } = useListaMercado(idPlan);
  const { items = [], resumen } = lista;
  const porComprar = items.filter((item) => !item.enDespensa);
  const yaLosTienes = items.filter((item) => item.enDespensa);
  const comprados = porComprar.filter((item) => item.comprado).length;
  const grupos = agruparPorPasillo(porComprar);

  const manejarCambioItem = async (idItem, comprado) => {
    if (typeof cambiarEstadoItem === 'function') {
      await cambiarEstadoItem(idItem, comprado);
      return;
    }
    if (typeof recargar === 'function') {
      await recargar();
    }
  };

  return (
    <section
      className="planificador-tarjeta planificador-bloque"
      aria-labelledby="planificador-lista-mercado-titulo"
    >
      <header className="planificador-encabezado">
        <div>
          <p className="planificador-sobretitulo">Mercado</p>
          <h2 id="planificador-lista-mercado-titulo">Lista de mercado del plan</h2>
        </div>
        <button type="button" className="planificador-btn" onClick={generar} disabled={cargando}>
          {cargando ? 'Generando...' : 'Generar lista'}
        </button>
      </header>

      {error && (
        <p className="planificador-estado planificador-estado--error" role="alert">
          {error}
        </p>
      )}

      {cargando && items.length === 0 ? (
        <p className="planificador-estado" role="status">
          Cargando lista de mercado...
        </p>
      ) : items.length === 0 ? (
        <p className="planificador-estado" role="status">
          No hay ingredientes por listar. Agrega recetas al calendario y presiona «Generar lista».
        </p>
      ) : (
        <>
          <ResumenMercado
            total={porComprar.length}
            comprados={comprados}
            recetas={resumen?.recetas}
            enDespensa={yaLosTienes.length}
          />

          {grupos.map((grupo) => (
            <section key={grupo.pasillo} className={styles.pasillo} aria-label={grupo.pasillo}>
              <header className={styles.pasilloCabecera}>
                <h3>{grupo.pasillo}</h3>
                <span className={styles.pasilloConteo}>
                  {grupo.pendientes === 0 ? 'Listo' : `${grupo.pendientes} por comprar`}
                </span>
              </header>
              <ul className={styles.grilla}>
                {grupo.items.map((item) => (
                  <ListaMercadoItem key={item.id} item={item} onCambiar={manejarCambioItem} />
                ))}
              </ul>
            </section>
          ))}

          {yaLosTienes.length > 0 && (
            <section className={styles.despensa} aria-label="Ya lo tienes en tu despensa">
              <h3>Ya lo tienes en tu despensa</h3>
              <ul className={styles.despensaLista}>
                {yaLosTienes.map((item) => (
                  <li key={item.id} className={styles.despensaChip}>
                    <FotoIngrediente nombre={item.nombre} pequena />
                    {item.nombre}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </section>
  );
}
