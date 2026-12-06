// src/components/Detalle.jsx → Detalle del pokemon seleccionado
// Muestra el detalle del Pokémon seleccionado.
// Props:
// - pokemon: object → Pokémon seleccionado
// - onSelect: function → seleccionar otro Pokémon (evoluciones)
// - onTipoClick: function → filtrar por tipo al hacer click
// - favoritos: array → lista de favoritos del usuario actual
// - toggleFavorito: function → añade/quita de favoritos
// - puedeEditarFavoritos: boolean → controla si se muestra el botón ☆

import { formatearNombre } from "../utils/formatearNombre";
import { traducirStat } from "../utils/traducirStat";
import { traducirTipo } from "../utils/traducirTipo";
import Evoluciones from "./Evoluciones";

export default function Detalle({ pokemon, onSelect, onTipoClick, favoritos = [], toggleFavorito, puedeEditarFavoritos = false }) {
  // Comprueba si el Pokémon actual está en favoritos
  const esFavorito = favoritos?.some((f) => f.id === pokemon.id);

  return (
    <div className="app-detalle">
      <div className="detalle-header">
        <h2>{formatearNombre(pokemon.name)}</h2>
        {/* Botón de favoritos solo si el usuario puede editar */}
        {puedeEditarFavoritos && (
          <button
            onClick={(e) => {
              e.stopPropagation(); // evita interferencias con otros clicks
              toggleFavorito?.(pokemon);
            }}
          >
            {esFavorito ? "★" : "☆"}
          </button>
        )}
      </div>
      {/* Imagen oficial del Pokémon */}
      <img
        className="detalle-img"
        src={
          pokemon.sprites?.other?.["official-artwork"]
            ?.front_default
        }
        alt={pokemon.name}
      />
      {/* Tipos del Pokémon (clicables para filtrar) */}
      <div className="detalle-tipos">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className={`tipo ${t.type.name}`}
            onClick={() => onTipoClick?.(t.type.name)}
          >
            {traducirTipo(t.type.name)}
          </span>
        ))}
      </div>
      {/* Stats y características */}
      <div className="detalle-seccion">
        <h3>Características:</h3>
        <ul>
          <li>Altura: {pokemon.height}</li>
          <li>Peso: {pokemon.weight}</li>
          {pokemon.stats.map((s) => (
            <li key={s.stat.name}>
              {traducirStat(s.stat.name)}: {s.base_stat}
            </li>
          ))}
        </ul>
      </div>
      {/* Evoluciones del Pokémon */}
      <Evoluciones pokemon={pokemon} onSelect={onSelect} />
    </div>
  );
}
