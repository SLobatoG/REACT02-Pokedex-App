// src/utils/traducirStat.js → Traduce las estadísticas internas de la PokeAPI a español para la UI
// Traduce una stat de la PokeAPI a su nombre en español
// @param {string} stat - nombre original de la stat (API)
// @returns {string} nombre traducido o el original si no existe traducción

const statsES = {
  hp: "Puntos de salud",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "Ataque especial",
  "special-defense": "Defensa especial",
  speed: "Velocidad"
};

export const traducirStat = (stat) => {
  if (!stat) return ""; // seguridad básica
  return statsES[stat] || stat;
};
