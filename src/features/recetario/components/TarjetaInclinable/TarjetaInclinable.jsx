import { useInclinacion3D } from '@/features/comunidad/hooks/useInclinacion3D'
import styles from './TarjetaInclinable.module.css'

function TarjetaInclinable({ className = '', children }) {
  const inclinacion = useInclinacion3D(5)

  return (
    <li className={`${styles.tarjeta} ${className}`} {...inclinacion}>
      {children}
    </li>
  )
}

export default TarjetaInclinable
