// src/components/Carrusel.jsx → carrusel de Pokémon seleccionables
// Props:
// - pokemons: array → lista de Pokémons a mostrar
// - onSelect: function → callback al seleccionar un Pokémon
// - selectedPokemon: object → Pokémon actualmente seleccionado

import { formatearNombre } from "../utils/formatearNombre";

export default function Carrusel({ pokemons, onSelect, selectedPokemon }) {
  if (!pokemons || pokemons.length === 0) return null; // Evita renders innecesarios si no hay datos
  return (
    <div className="app-carrusel">
      {pokemons.map((p) => (
        <div
          key={p.id} // clave única para React
          onClick={() => onSelect(p)} // selecciona el Pokémon
          className={`carrusel-item ${selectedPokemon?.id === p.id ? "selected" : ""}`} // marca visual
        >
          {/* Nombre formateado */}
          <p>{formatearNombre(p.name)}</p>
          {/* Imagen oficial del Pokémon */}
          <img src={p.sprites.other["official-artwork"].front_default} alt={p.name}/>
        </div>
      ))}
    </div>
  );
}
