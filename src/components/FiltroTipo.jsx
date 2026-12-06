// src/components/FiltroTipo.jsx → Selector de tipo de Pokémon
// Permite filtrar los Pokémon por tipo (agua, fuego, etc.)
// @param {Function} setTipo - Función para actualizar el tipo seleccionado
// @param {Array} tipos - Lista de tipos disponibles
// @param {String} selected - Tipo actualmente seleccionado

import { traducirTipo } from "../utils/traducirTipo";

function FiltroTipo({ setTipo, tipos, selected }) {
  return (
    <select
      value={selected}
      onChange={(e) => setTipo(e.target.value)}
    >
      {tipos.map((t) => (
        <option key={t} value={t}>
          {traducirTipo(t)}
        </option>
      ))}
    </select>
  );
}

export default FiltroTipo;
