import { Link, useNavigate, useParams } from 'react-router-dom'
import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad'
import { IconoCarpeta } from '@/features/comunidad/components/Iconos'
import EditorReceta from '@/features/recetario/components/EditorReceta/EditorReceta'
import styles from './RecetaEditorPage.module.css'

function RecetaEditorPage() {
  const { id } = useParams()
  const isEditing = Boolean(id)
  const navigate = useNavigate()

  return (
    <section className={styles.editor}>
      <div className={styles.fondo} aria-hidden="true" />
      <Link className={styles.backLink} to="/recetario">← Volver al recetario</Link>
      <EditorReceta
        id={id}
        onGuardado={() => {
          if (isEditing) navigate(`/recetas/${id}`)
        }}
        cabecera={(totalIngredientes) => (
          <EncabezadoComunidad
            etiqueta="Sa·zón · Recetario"
            icono={<IconoCarpeta tamano={14} />}
            titulo={isEditing ? 'Editar receta' : 'Nueva receta'}
            descripcion={`Completa la información para ${isEditing ? 'actualizar' : 'crear'} tu receta.`}
            aside={
              <PanelDato
                valor={totalIngredientes}
                titulo={totalIngredientes === 1 ? 'ingrediente' : 'ingredientes'}
                detalle="agregados a esta receta"
              />
            }
          />
        )}
      />
    </section>
  )
}

export default RecetaEditorPage
