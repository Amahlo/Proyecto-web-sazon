import { useEffect, useRef, useState } from 'react';
import Dialogo from '@/features/comunidad/components/Dialogo';
import ImagenReceta from '@/features/comunidad/components/ImagenReceta';
import { buscarRecetas } from '@/features/planificacion/utils/buscarRecetas';

export default function SelectorRecetaModal({ recetas, destino, onElegir, onCerrar }) {
  const [busqueda, setBusqueda] = useState('');
  const campoRef = useRef(null);
  const visibles = buscarRecetas(recetas, busqueda);

  useEffect(() => {
    const id = requestAnimationFrame(() => campoRef.current?.focus());
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <Dialogo
      sobretitulo="Agregar al plan"
      titulo="Elige una receta"
      descripcion={`Se agregará a: ${destino.etiqueta}.`}
      onCerrar={onCerrar}
    >
      <div className="planificador-selector">
        <label htmlFor="buscar-receta-plan" className="planificador-selector__etiqueta">
          Buscar receta
        </label>
        <input
          ref={campoRef}
          id="buscar-receta-plan"
          type="search"
          className="planificador-campo"
          placeholder="Ej. pasta, arepa, Zenú"
          value={busqueda}
          onChange={(evento) => setBusqueda(evento.target.value)}
        />
        <p className="planificador-selector__conteo" role="status">
          {visibles.length} {visibles.length === 1 ? 'receta' : 'recetas'}
        </p>

        {visibles.length === 0 ? (
          <p className="planificador-estado">No encontramos recetas con «{busqueda}».</p>
        ) : (
          <ul className="planificador-selector__lista" aria-label="Recetas disponibles">
            {visibles.map((receta) => (
              <li key={receta.id}>
                <button
                  type="button"
                  className="planificador-selector__opcion"
                  onClick={() => onElegir(receta.id)}
                  aria-label={`Agregar ${receta.nombre} a ${destino.etiqueta}`}
                >
                  <span className="planificador-selector__foto" aria-hidden="true">
                    <ImagenReceta src={receta.imagen} alt="" sizes="4rem" />
                  </span>
                  <span className="planificador-selector__textos">
                    <strong>{receta.nombre}</strong>
                    <small>
                      {[receta.marca, `${receta.tiempo} min`, `${receta.kcal} kcal`].filter(Boolean).join(' · ')}
                    </small>
                  </span>
                  <span className="planificador-selector__mas" aria-hidden="true">+</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Dialogo>
  );
}
