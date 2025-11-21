import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { usePokemonStore } from "./store/pokemonStore";
import { PokemonCard } from "./components/PokemonCard";
import pokeball from "./assets/poke-ball.png";
import { TypeFilterBar } from "./components/TypeFilter";
import { PokemonDetailsModal } from "./components/PokemonModal";

function App() {
  const [search, setSearch] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const [pokemonId, setPokemonId] = useState<number | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { pokemons, loading, error, fetchPokemons, hasMore } =
    usePokemonStore();

  useEffect(() => {
    fetchPokemons(true);
  }, [fetchPokemons]);

  const handleToggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleResetTypes = () => setSelectedTypes([]);

  const filtered = pokemons.filter((p) => {
    const term = search.toLowerCase().trim();

    if (term) {
      const matchesName = p.name.toLowerCase().includes(term);
      const matchesId = p.id.toString().includes(term);
      if (!matchesName && !matchesId) return false;
    }

    if (selectedTypes.length > 0) {
      const hasAnySelectedType = p.types.some((t: string) =>
        selectedTypes.includes(t)
      );
      if (!hasAnySelectedType) return false;
    }

    return true;
  });

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-black h-25"></div>

      <div className="bg-[#121212] flex-1 overflow-y-auto">
        <header className="flex justify-center items-center pt-10">
          <img src={pokeball} alt="Poke-ball" className="h-10 w-10 mr-2" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-orange-400 bg-clip-text text-transparent">
            Pokémon Explorer
          </h1>
        </header>

        <div className="flex justify-center w-full">
          <Input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-[600px] border-none bg-[#1f1f1f] text-white/90 rounded-full px-4 mt-10"
          />
        </div>

        <TypeFilterBar
          selectedTypes={selectedTypes}
          onToggleType={handleToggleType}
          onReset={handleResetTypes}
        />

        <main className="max-w-7xl mx-auto px-4 mt-10 pb-16">
          {error && <p className="text-red-400 text-center mb-4">{error}</p>}

          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <PokemonCard
                key={p.id}
                id={p.id}
                name={p.name}
                image={p.image}
                types={p.types}
                onClick={() => {
                  setPokemonId(p.id);
                  setModalOpen(true);
                }}
              />
            ))}
          </div>
          <PokemonDetailsModal
            pokemonId={pokemonId}
            open={modalOpen}
            onClose={() => setModalOpen(false)}
          />

          {hasMore && (
            <div className="flex justify-center mt-8">
              <button
                onClick={() => fetchPokemons(false)}
                disabled={loading}
                className="px-6 py-2 rounded-full bg-orange-500 hover:bg-orange-400 text-sm font-semibold text-black disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Loading..." : "Load more"}
              </button>
            </div>
          )}

          {loading && !pokemons.length && (
            <p className="text-center text-gray-400 mt-6">Ładuję Pokédex...</p>
          )}
        </main>
      </div>

      <div className="bg-black h-25"></div>
    </div>
  );
}

export default App;
