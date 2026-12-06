// src/App.jsx → Componente principal orquestador de la aplicación Pokedex.
// Responsabilidades:
// - Cargar y gestionar la lista de Pokémon desde la API
// - Controlar filtros (nombre y tipo)
// - Manejar selección de Pokémon para vista detalle
// - Gestionar favoritos por usuario (localStorage)
// - Controlar la vista global de usuarios y favoritos
// - Coordinar componentes principales (Carrusel, Detalle, Filtros)

import { useEffect, useState, useRef, useCallback } from "react";
import { getPokemons, getPokemonDetail, getPokemonSpecies, getEvolutionChain } from "./services/pokeapi";
import Spinner from "./components/Spinner";
import Carrusel from "./components/Carrusel";
import Buscador from "./components/Buscador";
import FiltroTipo from "./components/FiltroTipo";
import Detalle from "./components/Detalle";
import FavoritosPanel from "./components/FavoritosPanel";
import useFavoritos from "./hooks/useFavoritos";

function App() {
  // Estado inicial
  const [pokemons, setPokemons] = useState([]); // lista de pokemons cargados
  const [loading, setLoading] = useState(true); // estado de carga
  const [search, setSearch] = useState(""); // filtro por nombre
  const [tipo, setTipo] = useState("all"); // filtro por tipo
  const [selectedPokemon, setSelectedPokemon] = useState(null); // pokemon seleccionado en detalle
  const [numCargar, setNumCargar] = useState(8); // cantidad de pokemons cargados
  const [offset, setOffset] = useState(0); // paginación API
  const [activeUserView, setActiveUserView] = useState("all"); // usuario activo o vista global
  const [favoritosData, setFavoritosData] = useState({}); // favoritos por usuario (estructura completa del localStorage)

  const carruselRef = useRef(null); // referencia directa al carrusel para poder acceder al DOM
  const usuarioEditable = activeUserView === "all" ? null : activeUserView; // usuario editable (null si estamos en vista global)
  const { favoritos, toggleFavorito } = useFavoritos(usuarioEditable); // hook que gestiona favoritos del usuario activo

  // Sincronización de LocalStorage → estado React
  const syncFavoritos = useCallback(() => { // lee favoritos globales desde localStorage y los mete en estado React
    const data = JSON.parse(
      localStorage.getItem("favoritosPorUsuario") || "{}"
    );
    delete data.all; // elimina usuario global si existe
    setFavoritosData(data);
  }, []);

  // Wrapper para asegurar actualización inmediata al hacer toggle
  const handleToggleFavorito = useCallback( 
    (pokemon) => {
      toggleFavorito(pokemon);
      setTimeout(() => syncFavoritos(), 0); // pequeño delay para asegurar que localStorage ya se actualizó
    },
    [toggleFavorito, syncFavoritos]
  );

  // Control de usuarios
  const getUsuarios = () => { // obtiene lista de usuarios con favoritos
    const data = JSON.parse(
      localStorage.getItem("favoritosPorUsuario") || "{}"
    );
    return Object.keys(data).filter((u) => u !== "all");
  };

  // Cambia entre usuarios o vista global
  const handleToggleFavoritosView = () => {
    const usuarios = getUsuarios();
    if (usuarios.length === 0) {
      setActiveUserView("all");
      return;
    }
    if (activeUserView === "all") {
      setActiveUserView(usuarios[0]);
      return;
    }
    const index = usuarios.indexOf(activeUserView);
    const next = usuarios[index + 1];
    setActiveUserView(next ?? "all");
  };

  // Usuario inicial
  useEffect(() => { // define usuario al iniciar app
    let nombre = localStorage.getItem("usuario");
    if (!nombre) {
      nombre = prompt("Introduce tus iniciales:");
      if (nombre) {
        nombre = nombre.trim().toUpperCase();
        localStorage.setItem("usuario", nombre)};
    }
    setActiveUserView(nombre || "all");
  }, []);
  useEffect(() => { // carga inicial de favoritos desde localStorage
    syncFavoritos();
  }, [syncFavoritos]);

  // Favoritos visibles
  const favoritosVisibles = // favoritos visibles según vista actual
    activeUserView === "all"
      ? Object.values(favoritosData).flat()
      : favoritosData[activeUserView] || [];

  // Lógica selección de Pokemons
  const esPrimeraForma = async (pokemon) => { // comprueba si es primera evolución
    try {
      const species = await getPokemonSpecies(pokemon.id);
      const chain = await getEvolutionChain(species.evolution_chain.url);
      return pokemon.name === chain.chain.species.name;
    } catch {
      return false;
    }
  };

  // Carga pokémon asegurando primeras formas
  const fetchPrimerasFormas = async (cantidad, startOffset = 0) => {
    let resultado = [];
    let offsetLocal = startOffset;
    while (resultado.length < cantidad) {
      const data = await getPokemons(20, offsetLocal);
      const detalles = await Promise.all(
        data.map((p) => getPokemonDetail(p.url))
      );
      const primeras = (
        await Promise.all(
          detalles.map(async (p) =>
            (await esPrimeraForma(p)) ? p : null
          )
        )
      ).filter(Boolean);
      resultado = [...resultado, ...primeras];
      offsetLocal += 20;
      if (offsetLocal > 1152) break;
    }
    return {
      pokemons: resultado.slice(0, cantidad),
      newOffset: offsetLocal,
    };
  };

  // Carga inicial pokémon
  useEffect(() => {
    const cargar = async () => {
      setLoading(true);
      const res = await fetchPrimerasFormas(numCargar, 0);
      setPokemons(res.pokemons);
      setOffset(res.newOffset);
      setLoading(false);
    };
    cargar();
  }, []);

  // Interacciones UI
  const handleSliderChange = async (value) => { // slider de cantidad de pokémon visibles
    setNumCargar(value);
    setSelectedPokemon(null);
    if (value > pokemons.length) {
      setLoading(true);
      const faltantes = value - pokemons.length;
      try {
        const res = await fetchPrimerasFormas(faltantes, offset);
        setPokemons((prev) => {
          const nuevos = res.pokemons.filter(
            (p) => !prev.some((prevP) => prevP.id === p.id)
          );
          return [...prev, ...nuevos];
        });
        setOffset(res.newOffset);
      } finally {
        setLoading(false);
      }
    }
  };
  const handleRecargar = async () => { // recarga parcial de pokémon
    setLoading(true);
    setTipo("all");
    setSelectedPokemon(null);
    setSearch("");
    const visibles = pokemons.slice(0, numCargar);
    const mitad = Math.floor(visibles.length / 2);
    try {
      const res = await fetchPrimerasFormas(mitad, offset);
      setPokemons((prev) => {
        const base = [
          ...prev.slice(mitad, numCargar),
          ...prev.slice(numCargar),
        ];
        const nuevos = res.pokemons.filter(
          (p) => !base.some((prevP) => prevP.id === p.id)
        );
        return [...base.slice(0, mitad), ...nuevos, ...base.slice(mitad)];
      });

      setOffset(res.newOffset);
    } finally {
      setLoading(false);
    }
  };

  // Filtros UI
  const visiblePokemons = pokemons.slice(0, numCargar);
  const filtrados = visiblePokemons.filter((p) => {
    const matchNombre = p.name.toLowerCase().includes(search.toLowerCase());
    const matchTipo =
      tipo === "all"
        ? true
        : p.types.some((t) => t.type.name === tipo);
    return matchNombre && matchTipo;
  });
  const tiposDisponibles = [
    "all",
    ...new Set(
      visiblePokemons.flatMap((p) => p.types.map((t) => t.type.name))
    ),
  ];

  // Selector de pokémon
  const handleTipoChange = (nuevoTipo) => setTipo(nuevoTipo);
  const handleSelectPokemon = (pokemon) => {
    setSelectedPokemon(
      selectedPokemon?.id === pokemon.id ? null : pokemon
    );
  };
  if (loading && pokemons.length === 0) return <Spinner />; // loading inicial

  // Render UI
  return (
    <div className="app-container">
      {/* Carrusel header */}
      <div className="app-header">
        <h1>Pokedex</h1>
        <div>
          <button
            onClick={() => {
              let nuevo = prompt("Iniciales:");
              if (nuevo) {
                nuevo = nuevo.trim().toUpperCase();
                localStorage.setItem("usuario", nuevo);
                setActiveUserView(nuevo);
              }
            }}
          >
            Inicio
          </button>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
          >
            Reset
          </button>
          <button onClick={handleToggleFavoritosView}>
            {activeUserView === "all"
              ? "Favoritos 👥 todos"
              : `Favoritos 👤 ${activeUserView}`}
          </button>
        </div>
      </div>
      {/* Carrusel pokemons */}
      <Carrusel
        ref={carruselRef}
        pokemons={filtrados}
        onSelect={handleSelectPokemon}
        selectedPokemon={selectedPokemon}
      />
      {/* Herramientas */}
      <div className="app-herramientas">
        <label>
          {`Pokémons: ${numCargar} `}
          <input
            type="range"
            min={8}
            max={24}
            step={4}
            value={numCargar}
            onChange={(e) =>
              handleSliderChange(Number(e.target.value))
            }
          />
        </label>
        <button onClick={handleRecargar} disabled={loading}>
          {loading ? "Cargando..." : "Recargar"}
        </button>
        <Buscador setSearch={setSearch} value={search} />
        <FiltroTipo
          setTipo={handleTipoChange}
          tipos={tiposDisponibles}
          selected={tipo}
        />
      </div>
      {/* Panel detalle pokemon */}
      {selectedPokemon && (
        <Detalle
          pokemon={selectedPokemon}
          onSelect={handleSelectPokemon}
          onTipoClick={handleTipoChange}
          favoritos={favoritos}
          toggleFavorito={handleToggleFavorito}
          puedeEditarFavoritos={activeUserView !== "all"}
        />
      )}
      {/* Panel emergente favoritos */}
      <FavoritosPanel
        activeUserView={activeUserView}
        favoritosData={favoritosData}
        favoritosVisibles={favoritosVisibles}
        setSelectedPokemon={setSelectedPokemon}
      />
    </div>
  );
}

export default App;
