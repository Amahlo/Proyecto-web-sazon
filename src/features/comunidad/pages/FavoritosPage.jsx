import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import EncabezadoComunidad from '@/features/comunidad/components/EncabezadoComunidad'
import EstadoVista from '@/features/comunidad/components/EstadoVista'
import { IconoCorazon } from '@/features/comunidad/components/Iconos'
import RejillaRecetas from '@/features/comunidad/components/RejillaRecetas'
import ResumenFavoritos from '@/features/comunidad/components/ResumenFavoritos'
import SeccionTitulo from '@/features/comunidad/components/SeccionTitulo'
import { useFavoritasRecetario } from '@/features/comunidad/hooks/useFavoritasRecetario'
import { useFavoritos } from '@/features/comunidad/hooks/useFavoritos'
import { useRankingRecetas } from '@/features/comunidad/hooks/useRankingRecetas'
import { RECETAS_COMUNIDAD } from '@/features/comunidad/services/comunidad'
import { resumirFavoritos } from '@/features/comunidad/utils/resumirFavoritos'
import styles from './PaginaComunidad.module.css'

function FavoritosPage() {
  const { ids, cargando, error } = useFavoritos()

  const favoritas = useMemo(
    () => RECETAS_COMUNIDAD.filter((receta) => ids.includes(String(receta.id))),
    [ids],
  )
  const delRecetario = useFavoritasRecetario()
  const total = favoritas.length + delRecetario.length
  const todas = useMemo(() => [...favoritas, ...delRecetario], [favoritas, delRecetario])
  const { ranking } = useRankingRecetas(favoritas)
  const resumenes = useMemo(
    () => Object.fromEntries(ranking.map((item) => [item.receta.id, item.resumen])),
    [ranking],
  )
  const resumen = useMemo(
    () => resumirFavoritos(todas.map((receta) => ({ receta, resumen: resumenes[receta.id] }))),
    [todas, resumenes],
  )

  return (
    <section className={styles.pagina}>
      <EncabezadoComunidad
        etiqueta="Mis favoritos · Despensa personal"
        icono={<IconoCorazon lleno tamano={14} />}
        titulo="Mis favoritos guardados"
        descripcion="Las recetas que guardas con el corazón quedan aquí, listas para cuando quieras cocinarlas."
        aside={<ResumenFavoritos {...resumen} />}
      />

      <section className={styles.seccion} aria-labelledby="favoritas-titulo">
        <SeccionTitulo
          id="favoritas-titulo"
          sobretitulo="Tu colección personal"
          titulo="Mis favoritos"
          complemento={
            delRecetario.length > 0
              ? `${favoritas.length} de Comunidad · ${delRecetario.length} del Recetario`
              : `${favoritas.length} de ${RECETAS_COMUNIDAD.length} recetas`
          }
        />
        {cargando && <EstadoVista tipo="cargando" mensaje="Cargando tus favoritos…" />}
        {error && <EstadoVista tipo="error" mensaje={error} />}
        {!cargando && !error && total === 0 && (
          <EstadoVista
            tipo="vacio"
            titulo="Tu colección empieza aquí"
            mensaje="Guarda una receta con el corazón para encontrarla fácilmente después."
            accion={<Link to="/comunidad/valoraciones">Explorar recetas</Link>}
          />
        )}
        {!cargando && !error && total > 0 && (
          <RejillaRecetas
            recetas={todas}
            resumenes={resumenes}
            etiqueta="Mis favoritos"
            relleno={{
              icono: <IconoCorazon tamano={22} />,
              titulo: 'Guarda más recetas',
              mensaje: 'Toca el corazón en cualquier receta para tenerla siempre a mano.',
              ruta: '/comunidad/valoraciones',
              accion: 'Ver recetas',
            }}
          />
        )}
      </section>
    </section>
  )
}

export default FavoritosPage
