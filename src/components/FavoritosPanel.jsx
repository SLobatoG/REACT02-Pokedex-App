// src/components/FavoritosPanel.jsx → Componente encargado de mostrar el panel de favoritos por usuario
// Puede mostrar:
// - Todos los usuarios (vista global)
// - Un solo usuario (vista individual)
// Además se oculta automáticamente si no hay favoritos

export default function FavoritosPanel({
  activeUserView,        // usuario actual seleccionado ("all" o nombre usuario)
  favoritosData,         // objeto completo: { usuario: [pokemons] }
  favoritosVisibles,     // favoritos filtrados del usuario actual
  setSelectedPokemon,    // función para seleccionar un Pokémon en el detalle
}) {
  // Si no hay datos aún, no se renderiza nada
  if (!favoritosData) return null;
  // Comprueba si existe al menos un favorito en cualquier usuario
  const hayFavoritosGlobales = Object.values(favoritosData).some(
    (arr) => arr && arr.length > 0
  );
  // Decide si se muestra el panel o no:
  // - Si estamos en "all": debe haber algún favorito global
  // - Si estamos en usuario concreto: ese usuario debe tener favoritos
  const mostrarPanel =
    activeUserView === "all"
      ? hayFavoritosGlobales
      : (favoritosData[activeUserView]?.length ?? 0) > 0;
  // Si no hay nada que mostrar, no renderiza el componente
  if (!mostrarPanel) return null;

  return (
    <div className="app-favoritos">
      {/* 🔹 Vista global de todos los usuarios */}
      {activeUserView === "all" ? (
        <>
          <h3>Favoritos por usuario:</h3>
          {Object.entries(favoritosData).map(([user, favs]) => (
            <div key={user}>
              <h4>Favoritos {user}:</h4>
              <div className="favoritos-lista">
                {favs.map((p) => (
                  <div
                    key={p.id}
                    className="favoritos-item"
                    onClick={() => setSelectedPokemon(p)}
                  >
                    <p>{p.name}</p>
                    <img
                      src={p.sprites?.other?.["official-artwork"]?.front_default}
                      alt={p.name}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </>
      ) : (
        {/* 🔹 Vista individual para cada uno de los usuarios */},
        <>
          <h3>Favoritos {activeUserView}:</h3>
          <div className="favoritos-lista">
            {favoritosVisibles.map((p) => (
              <div
                key={p.id}
                className="favoritos-item"
                onClick={() => setSelectedPokemon(p)}
              >
                <p>{p.name}</p>
                <img
                  src={p.sprites?.other?.["official-artwork"]?.front_default}
                  alt={p.name}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
