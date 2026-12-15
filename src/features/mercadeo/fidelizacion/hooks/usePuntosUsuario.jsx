import { useContext } from 'react';
import { FidelizacionContext } from '../context/FidelizacionContext';

export function usePuntosUsuario() {
  const context = useContext(FidelizacionContext);
  if (!context) {
    throw new Error('usePuntosUsuario debe usarse dentro de un FidelizacionProvider');
  }
  return context;
}