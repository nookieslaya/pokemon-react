import {create} from 'zustand'

const LIMIT = 24;

type Pokemon = {
    types: string[];
    id: number,
    name: string,
    image:string | null,
    

}

type PokemonState = {
    pokemons: any[],
    loading: boolean,
    error: string | null,
    offset: number,
    hasMore: boolean,
    fetchPokemons: (initial?: boolean) => Promise<void>
}


export const usePokemonStore = create<PokemonState>((set,get)=>({
    pokemons: [],
    loading: false,
    error: null,
    offset: 0,
    hasMore:true,

    async fetchPokemons(initial = false){
        if (get().loading) return;

    set({ loading: true, error: null });


    try {
      const currentOffset = initial ? 0 : get().offset;
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${currentOffset}`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch pokemons");
      }

      const data = await res.json();
        const detailed = await Promise.all(
        data.results.map(async (pokemon: { name: string; url: string }) => {
          const detailRes = await fetch(pokemon.url);
          const detail = await detailRes.json();

          const image =
            detail.sprites.other?.["official-artwork"]?.front_default ||
            detail.sprites.front_default ||
            null;

          return {
            id: detail.id,
            name: detail.name,
            image,
            types: detail.types.map(
              (t: { type: { name: string } }) => t.type.name
            ),
          } as Pokemon;
        })
      );

      set((state) => ({
        pokemons: initial ? detailed : [...state.pokemons, ...detailed],
        offset: currentOffset + LIMIT,
        hasMore: Boolean(data.next),
        loading: false,
      }));
    } catch (err: any) {
      set({
        error: err?.message || "Unknown error",
        loading: false,
      });
    }
  },
}));