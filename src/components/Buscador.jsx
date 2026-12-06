// src/components/Buscador.jsx → input controlado para buscar Pokémon por nombre
// Props:
// - value: string → valor actual del input
// - setSearch: function → actualiza el estado de búsqueda en el padre

export default function Buscador({ value, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Buscar Pokémon..."
      value={value} // controlado desde el estado del padre
      onChange={(e) => setSearch(e.target.value)} // actualiza búsqueda en tiempo real
    />
  );
}
