import { useListaMercado } from '../hooks/useListaMercado';
import ListaMercadoItem from './ListaMercadoItem';
import ResumenMercado from './ResumenMercado';
import '../styles/Mercado.css';

export default function ListaMercado({ idPlan }) {
  const {
    lista,
    cargando,
    error,
    exito,
    generar,
    recargar,
    cambiarEstadoItem,
  } = useListaMercado(idPlan);
  const { items = [], resumen } = lista;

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
          <h2 id="planificador-lista-mercado-titulo">
            Lista de mercado generada del plan
          </h2>
        </div>
        <button
          type="button"
          className="planificador-btn planificador-btn-generar"
          onClick={generar}
          disabled={cargando}
        >
          {cargando ? 'Generando...' : 'Generar lista'}
        </button>
      </header>

      {error && (
        <p className="planificador-estado planificador-estado--error" role="alert">
          {error}
        </p>
      )}

      {exito && (
        <p className="planificador-estado planificador-estado--exito" role="alert">
          {exito}
        </p>
      )}

      <ResumenMercado resumen={resumen} />

      {cargando && items.length === 0 ? (
        <p className="planificador-estado" role="status">
          Cargando lista de mercado...
        </p>
      ) : items.length === 0 ? (
        <p className="planificador-estado" role="status">
          No hay ingredientes por listar. Agrega recetas al calendario y presiona
          «Generar lista».
        </p>
      ) : (
        <ul className="planificador-lista planificador-mercado__lista">
          {items.map((item) => (
            <ListaMercadoItem
              key={item.id}
              item={item}
              onCambiar={manejarCambioItem}
            />
          ))}
        </ul>
      )}
    </section>
  );
}