import { useState } from 'react';
import { Link } from 'react-router-dom';
import ImagenReceta from '@/features/comunidad/components/ImagenReceta';
import {
  IconoLuna,
  IconoPapelera,
  IconoPlato,
  IconoReloj,
  IconoSol,
  IconoTaza,
} from '@/features/comunidad/components/Iconos';
import SelectorRecetaModal from './SelectorRecetaModal';
import { idEnRecetario } from '../utils/recetaRecetario';
import styles from './CronogramaDiario.module.css';

const CLAVES_POR_INDICE = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'];

const HORARIOS = {
  desayuno: { hora: '7:00', Icono: IconoSol },
  almuerzo: { hora: '12:30', Icono: IconoPlato },
  merienda: { hora: '16:00', Icono: IconoTaza },
  cena: { hora: '19:30', Icono: IconoLuna },
};

const diaDeHoy = () => CLAVES_POR_INDICE[new Date().getDay()];

export default function CronogramaDiario({ dias, recetas, onAgregar, onQuitar }) {
  const [clave, setClave] = useState(diaDeHoy);
  const [destino, setDestino] = useState(null);
  const hoy = diaDeHoy();
  const dia = dias.find((d) => d.clave === clave) ?? dias[0];
  const recetasDelDia = dia?.comidas.flatMap((comida) => comida.recetas) ?? [];
  const llenas = dia?.comidas.filter((comida) => comida.recetas.length > 0).length ?? 0;
  const kcal = recetasDelDia.reduce((total, receta) => total + (Number(receta.kcal) || 0), 0);
  const minutos = recetasDelDia.reduce((total, receta) => total + (Number(receta.tiempo) || 0), 0);

  const elegirReceta = (idReceta) => {
    onAgregar?.({ dia: destino.dia, tiempoComida: destino.tiempoComida, idReceta });
    setDestino(null);
  };

  return (
    <section className="planificador-tarjeta planificador-bloque" aria-labelledby="cronograma-titulo">
      <header className={styles.cabecera}>
        <div>
          <p className="planificador-sobretitulo">Tu día</p>
          <h2 id="cronograma-titulo">{dia?.clave === hoy ? `Hoy, ${dia?.nombre.toLowerCase()}` : dia?.nombre}</h2>
        </div>
        <ul className={styles.resumen} aria-label="Resumen del día">
          <li><strong>{llenas}</strong> de {dia?.comidas.length ?? 0} comidas</li>
          <li><strong>{kcal}</strong> kcal</li>
          <li><strong>{minutos}</strong> min</li>
        </ul>
      </header>

      <nav className={styles.dias} aria-label="Elegir día del cronograma">
        {dias.map((d) => (
          <button
            key={d.clave}
            type="button"
            className={styles.dia}
            aria-pressed={d.clave === dia?.clave}
            onClick={() => setClave(d.clave)}
          >
            {d.corto}
            {d.clave === hoy && <span className={styles.hoy}>Hoy</span>}
          </button>
        ))}
      </nav>

      <ol className={styles.linea}>
        {dia?.comidas.map((comida) => {
          const { hora, Icono } = HORARIOS[comida.clave] ?? { hora: '', Icono: IconoReloj };
          const etiqueta = `${comida.nombre} del ${dia.nombre}`;
          return (
            <li key={comida.clave} className={styles.paso}>
              <div className={styles.hora}>
                <span className={styles.nodo}><Icono tamano={18} /></span>
                <span className={styles.horaTexto}>{hora}</span>
              </div>
              <div className={styles.contenido}>
                <p className={styles.comida}>{comida.nombre}</p>
                {comida.recetas.length > 0 ? (
                  comida.recetas.map((receta) => {
                    const idCocina = idEnRecetario(receta.nombre);
                    return (
                      <article key={receta.indice} className={styles.tarjeta}>
                        <ImagenReceta
                          src={receta.imagen}
                          alt={receta.nombre}
                          sizes="8rem"
                          className={styles.foto}
                        />
                        <div className={styles.datos}>
                          <h3>{receta.nombre}</h3>
                          <p>
                            <IconoReloj tamano={14} /> {receta.tiempo} min · {receta.kcal} kcal
                          </p>
                        </div>
                        <div className={styles.acciones}>
                          {idCocina && (
                            <Link to={`/recetas/${idCocina}/cocina`} className={styles.cocinar}>
                              Cocinar
                            </Link>
                          )}
                          <button
                            type="button"
                            className={styles.quitar}
                            onClick={() => onQuitar?.(receta.indice)}
                            aria-label={`Quitar ${receta.nombre} de ${etiqueta}`}
                          >
                            <IconoPapelera tamano={16} />
                          </button>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <button
                    type="button"
                    className={styles.vacio}
                    onClick={() => setDestino({ dia: dia.clave, tiempoComida: comida.clave, etiqueta })}
                  >
                    + Agregar receta
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {destino && (
        <SelectorRecetaModal
          recetas={recetas}
          destino={destino}
          onElegir={elegirReceta}
          onCerrar={() => setDestino(null)}
        />
      )}
    </section>
  );
}
