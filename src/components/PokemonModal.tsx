import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePokemonStore } from "@/store/pokemonStore";
import { typeColors } from "@/constants/constants";

type Props = {
  pokemonId: number | null;
  open: boolean;
  onClose: () => void;
};

export function PokemonDetailsModal({ pokemonId, open, onClose }: Props) {
  const pokemon = usePokemonStore(
    (state) => state.pokemons.find((p) => p.id === pokemonId) || null
  );

  const [sprites, setSprites] = useState<string[]>([]);
  const [evolutions, setEvolutions] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!pokemonId || !open) return;

    let cancel = false;

    async function load() {
      setLoading(true);
      setSprites([]);
      setEvolutions([]);
      setLocations([]);

      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
      const data = await res.json();

      if (!cancel) {
        const spriteSet = new Set<string>();
        const add = (url?: string | null) => url && spriteSet.add(url);

        add(data.sprites.front_default);
        add(data.sprites.back_default);
        add(data.sprites.front_shiny);
        add(data.sprites.back_shiny);
        add(data.sprites.other?.["official-artwork"]?.front_default);
        add(data.sprites.other?.home?.front_default);

        setSprites(Array.from(spriteSet));
      }

      const speciesRes = await fetch(data.species.url);
      const species = await speciesRes.json();

      const evoRes = await fetch(species.evolution_chain.url);
      const evoData = await evoRes.json();

      const evoNames: string[] = [];
      function walk(node: any) {
        if (!node) return;
        evoNames.push(node.species.name);
        if (Array.isArray(node.evolves_to)) node.evolves_to.forEach(walk);
      }
      walk(evoData.chain);

      if (!cancel) setEvolutions(evoNames);

      await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}/encounters`);

      if (!cancel) setLoading(false);
    }

    load();

    return () => {
      cancel = true;
    };
  }, [pokemonId, open]);

  if (!pokemon) return null;

  const bgColor =
    pokemon.types.length > 1
      ? `linear-gradient(135deg, ${
          typeColors[pokemon.types[0] as keyof typeof typeColors]
        }, ${typeColors[pokemon.types[1] as keyof typeof typeColors]})`
      : typeColors[pokemon.types[0] as keyof typeof typeColors];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto bg-[#181818] text-white border border-white/10">
        <DialogHeader
          className="-mx-6 -mt-6 px-6 pt-10 pb-4"
          style={{ background: bgColor }}
        >
          <DialogTitle className="flex justify-between items-center">
            <span className="capitalize text-2xl font-bold">
              {pokemon.name}
            </span>
            <span className="opacity-80">
              #{pokemon.id.toString().padStart(3, "0")}
            </span>
          </DialogTitle>

          <p className="mt-1 text-sm font-medium capitalize">
            Tye: {pokemon.types.join(", ")}
          </p>
        </DialogHeader>

        <div className="flex justify-center mt-4">
          <img
            src={pokemon.image || sprites[0]}
            alt={pokemon.name}
            className="w-40 h-40 object-contain drop-shadow-xl"
          />
        </div>

        {loading && <p className="text-center text-gray-400 mt-4">Loading…</p>}
        <section className="mt-6">
          <h3 className="font-semibold mb-2">Sprites</h3>
          {sprites.length === 0 ? (
            <p className="text-sm text-gray-400">No sprites.</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {sprites.map((src) => (
                <div
                  key={src}
                  className="w-20 h-20 rounded bg-black/20 border border-white/10 flex items-center justify-center"
                >
                  <img
                    src={src}
                    className="max-w-full max-h-full object-contain"
                    alt=""
                  />
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="mt-6">
          <h3 className="font-semibold mb-1">Evolutions</h3>
          {evolutions.length === 0 ? (
            <p className="text-sm text-gray-400">No data.</p>
          ) : (
            <ul className="text-sm space-y-1 capitalize">
              {evolutions.map((evo, i) => (
                <li key={evo}>
                  {i + 1}. {evo.replace("-", " ")}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-6 mb-4">
          <h3 className="font-semibold mb-1">Locations</h3>
          {locations.length === 0 ? (
            <p className="text-sm text-gray-400">No data.</p>
          ) : (
            <ul className="text-sm space-y-1">
              {locations.map((loc) => (
                <li key={loc}>{loc}</li>
              ))}
            </ul>
          )}
        </section>
      </DialogContent>
    </Dialog>
  );
}
