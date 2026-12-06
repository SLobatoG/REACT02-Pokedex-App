// src/hooks/useFavoritos.js → Hook personalizado para gestionar favoritos por usuario usando localStorage

import { useEffect, useState } from "react";

export default function useFavoritos(usuario) {
  // Estado local con los favoritos del usuario actual
  const [favoritos, setFavoritos] = useState([]);
  // Cargar favoritos cuando cambia el usuario
  useEffect(() => {
    if (!usuario) return; // si no hay usuario, no hacemos nada
    try {
      // obtenemos todos los favoritos guardados
      const data = JSON.parse(
        localStorage.getItem("favoritosPorUsuario") || "{}"
      );
      // cargamos solo los del usuario actual
      setFavoritos(data[usuario] || []);
    } catch {
      // si hay error, evitamos romper la app
      setFavoritos([]);
    }
  }, [usuario]);
  // Guardar favoritos en localStorage cada vez que cambian
  useEffect(() => {
    if (!usuario) return;
    try {
      const data = JSON.parse(
        localStorage.getItem("favoritosPorUsuario") || "{}"
      );
      // actualizamos solo los favoritos del usuario actual
      data[usuario] = favoritos;
      localStorage.setItem(
        "favoritosPorUsuario",
        JSON.stringify(data)
      );
    } catch (e) {
      console.error("Error guardando favoritos:", e);
    }
  }, [favoritos, usuario]);
  // Añadir o quitar un Pokémon de favoritos con límite 6
  const toggleFavorito = (pokemon) => {
    const existe = favoritos.find((p) => p.id === pokemon.id);
    let nuevos;
    if (existe) {
      // si ya existe → lo quitamos
      nuevos = favoritos.filter((p) => p.id !== pokemon.id);
    } else {
      // si no existe → lo añadimos
      nuevos = [...favoritos, pokemon];
      // límite de 6 favoritos → eliminamos el más antiguo
      if (nuevos.length > 6) {
        nuevos.shift();
      }
    }
    // actualizamos estado → dispara render + guardado
    setFavoritos(nuevos);
  };
  // Devolvemos datos y función para usar en componentes
  return { favoritos, toggleFavorito };
}
