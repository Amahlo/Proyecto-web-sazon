import styles from './PersonajePensativo.module.css'

function PersonajePensativo({ pensamiento, automatico, en3D }) {
  const clases = `${styles['inicio-personaje']} ${automatico ? styles['inicio-personaje-automatico'] : ''}`

  return (
    <div className={clases}>
      <p className={styles['inicio-burbuja']} aria-hidden="true">
        <span key={pensamiento} className={styles['inicio-burbuja-texto']}>
          {pensamiento}
        </span>
      </p>
      <span className={`${styles['inicio-nube']} ${styles['inicio-nube-media']}`} aria-hidden="true" />
      <span className={`${styles['inicio-nube']} ${styles['inicio-nube-pequena']}`} aria-hidden="true" />

      <svg
        className={`${styles['inicio-figura']} ${en3D ? styles['inicio-figura-3d'] : ''}`}
        viewBox="0 0 300 280"
        aria-hidden="true"
        focusable="false"
      >
        <ellipse className={styles['inicio-sombra']} cx="150" cy="276" rx="128" ry="8" />
        <path className={styles['inicio-camisa']} d="M30 280 C34 214 74 192 150 188 C226 192 266 214 270 280 Z" />
        <path className={styles['inicio-cuello-piel']} d="M132 150 L168 150 L170 194 C160 202 140 202 130 194 Z" />
        <path className={styles['inicio-solapa']} d="M150 210 L126 190 C112 214 112 250 118 280 L182 280 C190 250 190 214 174 190 Z" />
        <path className={styles['inicio-cruce']} d="M126 192 C150 214 168 240 176 280" />
        <g className={styles['inicio-botones']}>
          <circle cx="132" cy="232" r="4" />
          <circle cx="132" cy="258" r="4" />
          <circle cx="170" cy="222" r="4" />
          <circle cx="174" cy="248" r="4" />
        </g>
        <path className={styles['inicio-panuelo']} d="M128 186 L150 206 L172 186 L162 196 L150 222 L138 196 Z" />

        <g className={styles['inicio-cabeza']}>
          <ellipse className={styles['inicio-piel']} cx="104" cy="116" rx="9" ry="14" />
          <ellipse className={styles['inicio-piel']} cx="196" cy="116" rx="9" ry="14" />
          <ellipse className={styles['inicio-piel']} cx="150" cy="110" rx="46" ry="54" />
          <path
            className={styles['inicio-pelo']}
            d="M103 106 C96 58 128 42 154 44 C184 46 206 66 198 106 C192 86 178 76 160 80 C146 68 120 76 112 96 Z"
          />
          <path className={styles['inicio-ceja']} d="M120 99 Q130 94 140 98" />
          <path className={styles['inicio-ceja']} d="M160 92 Q171 84 182 90" />
          <ellipse className={styles['inicio-ojo']} cx="131" cy="114" rx="8" ry="9" />
          <ellipse className={styles['inicio-ojo']} cx="170" cy="111" rx="8" ry="9" />
          <g className={styles['inicio-pupilas']}>
            <circle cx="131" cy="115" r="4.5" />
            <circle cx="170" cy="112" r="4.5" />
          </g>
          <path className={styles['inicio-nariz']} d="M150 116 Q143 132 152 134" />
          <circle className={styles['inicio-mejilla']} cx="122" cy="134" r="8" />
          <circle className={styles['inicio-mejilla']} cx="180" cy="130" r="8" />
          <path className={styles['inicio-boca']} d="M140 148 Q150 144 162 149" />
          <g className={styles['inicio-gorro']}>
            <circle cx="120" cy="50" r="24" />
            <circle cx="150" cy="38" r="30" />
            <circle cx="180" cy="50" r="24" />
            <path d="M104 52 L196 52 L194 80 C166 74 134 74 106 80 Z" />
          </g>
          <path className={styles['inicio-gorro-banda']} d="M106 80 C134 74 166 74 194 80 L192 90 C166 84 134 84 108 90 Z" />
        </g>

        <path className={styles['inicio-brazo']} d="M226 280 C224 246 214 214 168 176" />
        <ellipse className={styles['inicio-piel']} cx="160" cy="168" rx="16" ry="12" />
        <path className={styles['inicio-dedo']} d="M170 164 Q180 150 176 138" />
      </svg>
    </div>
  )
}

export default PersonajePensativo
