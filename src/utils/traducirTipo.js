// src/utils/traducirTipo.js → Mapa de traducción a español para los tipos de Pokémon
// Esto evita mostrar los nombres en inglés directamente en la interfaz

const tiposES = {
  all: "<filtro tipo>", // opción especial para el filtro general
  bug: "Bicho",
  dark: "Siniestro",
  dragon: "Dragón",
  electric: "Eléctrico",
  fairy: "Hada",
  fighting: "Lucha",
  fire: "Fuego",
  flying: "Volador",
  ghost: "Fantasma",
  grass: "Planta",
  ground: "Tierra",
  ice: "Hielo",
  normal: "Normal",
  poison: "Veneno",
  psychic: "Psíquico",
  rock: "Roca",
  steel: "Acero",
  water: "Agua"
};

// Función utilitaria para traducir tipos. Si no existe en el diccionario, devuelve el valor original (fallback seguro).
export const traducirTipo = (tipo) => tiposES[tipo] || tipo;
