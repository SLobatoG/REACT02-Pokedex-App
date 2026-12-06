// src/components/Evoluciones.jsx → Detalle de las evoluciones del pokemon
// Muestra la cadena de evoluciones del Pokémon actual.
// Props:
// - pokemon: object → Pokémon seleccionado
// - onSelect: function → callback para seleccionar una evolución

import { useEffect, useState } from "react";
import { getPokemonDetail } from "../services/pokeapi";
import { traducirTipo } from "../utils/traducirTipo";

export default function Evoluciones({ pokemon, onSelect }) {
  const [evoluciones, setEvoluciones] = useState([]);
  useEffect(() => {
    if (!pokemon.species?.url) return;
    const fetchEvoluciones = async () => {
      try {
        // 1. Obtener especie
        const resEspecie = await fetch(pokemon.species.url);
        const especieData = await resEspecie.json();
        // 2. Obtener cadena evolutiva
        const resChain = await fetch(especieData.evolution_chain.url);
        const chainData = await resChain.json();
        // 3. Recorrer la cadena (forma simple)
        const nombres = [];
        let current = chainData.chain;
        while (current) {
          nombres.push(current.species.name);
          current = current.evolves_to[0]; // solo primera evolución
        }
        // 4. Obtener detalles completos
        const detalles = await Promise.all(
          nombres.map((n) =>
            getPokemonDetail(`https://pokeapi.co/api/v2/pokemon/${n}`)
          )
        );
        // 5. Excluir la evolución actual
        const evolucionesPosteriores = detalles.filter(
          (p) => p.id !== pokemon.id
        );
        setEvoluciones(evolucionesPosteriores);
      } catch (err) {
        console.error(err);
      }
    };
    fetchEvoluciones();
  }, [pokemon]);

  if (!evoluciones || evoluciones.length === 0) return null; // No renderiza si no hay evoluciones
  return (
    <div className="detalle-evoluciones">
      <h3>Evoluciones:</h3>

      <div className="evoluciones-lista">
        {evoluciones.map((p) => (
          <div
            key={p.id}
            className={`evolucion-item`}
            onClick={() => onSelect && onSelect(p)}
          >
            <p>{p.name}</p>
            <img
              src={
                p.sprites.other["official-artwork"].front_default ||
                p.sprites.front_default
              }
              alt={p.name}
            />
            <div>
              {p.types.map((t) => (
                <span
                  key={t.type.name}
                  className={`tipo ${t.type.name}`}
                >
                  {traducirTipo(t.type.name)}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
