import EncabezadoComunidad, { PanelDato } from '@/features/comunidad/components/EncabezadoComunidad';
import { IconoReloj } from '@/features/comunidad/components/Iconos';
import PlanSemanalPage from '@/features/planificacion/pages/PlanSemanalPage';
import styles from '@/features/planificacion/pages/PlanificacionPage.module.css';

function PlanificacionPage() {
  return (
    <section className={styles.module}>
      <EncabezadoComunidad
        etiqueta="Sa·zón · Planificador"
        icono={<IconoReloj tamano={14} />}
        titulo="Planificador y Lista"
        descripcion="Construye menús semanales y sincroniza listas inteligentes de compra."
        aside={<PanelDato valor={7} titulo="días" detalle="desayuno, almuerzo, merienda y cena" />}
      />
      <PlanSemanalPage />
    </section>
  );
}

export default PlanificacionPage;
