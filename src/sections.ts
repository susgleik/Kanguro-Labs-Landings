import { SHOW_CONTACT } from './config'

/** Paradas del recorrido: las usan la línea de progreso lateral y el mapa de ruta del footer. */
export const SECTION_STOPS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'problema', label: 'El problema' },
  { id: 'aportes', label: 'Tres aportes' },
  { id: 'solucion', label: 'La solución' },
  { id: 'propuesta', label: 'La propuesta' },
  ...(SHOW_CONTACT ? [{ id: 'contacto', label: 'Contacto' }] : []),
]
