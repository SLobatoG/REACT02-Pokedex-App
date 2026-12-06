// src/utils/formatearNombre.js → Formatea nombres para mostrar en UI
// Convierte "pikachu" → "Pikachu"

export const formatearNombre = (nombre) => {
  return nombre.charAt(0).toUpperCase() + nombre.slice(1);
};
