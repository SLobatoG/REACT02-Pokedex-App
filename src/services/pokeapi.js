// src/services/pokeapi.js → Servicio centralizado para llamadas a la PokeAPI
// Evita repetir fetchs en los componentes y mantiene la lógica separada

const BASE_URL = "https://pokeapi.co/api/v2";

// Obtiene una lista básica de Pokémon
// @param {number} limit - cantidad de Pokémon a traer
// @param {number} offset - desplazamiento (paginación)
// @returns {Promise<Array>} lista de { name, url }

export const getPokemons = async (limit = 20, offset = 0) => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  const data = await res.json();
  // Solo devuelve results porque el resto del payload no se usa aquí
  return data.results;
};

// Obtiene el detalle completo de un Pokémon
// @param {string} url - URL directa del Pokémon (viene del endpoint anterior)
// @returns {Promise<Object>} datos completos del Pokémon

export const getPokemonDetail = async (url) => {
  const res = await fetch(url);
  // Devuelve el JSON completo con stats, sprites, types, etc.
  return await res.json();
};

// Obtiene información de especie (evoluciones, nombre base, etc.)
// @param {number|string} id - ID del Pokémon
// @returns {Promise<Object>} datos de especie

export const getPokemonSpecies = async (id) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}/`);
  return await res.json();
};

// Obtiene la cadena de evolución completa
// @param {string} url - URL de evolution_chain desde species
// @returns {Promise<Object>} árbol de evolución

export const getEvolutionChain = async (url) => {
  const res = await fetch(url);
  return await res.json();
};
