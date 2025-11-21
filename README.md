# Pokemon Explorer

Jednostronicowa aplikacja React do przegladania Pokemonow z publicznego PokeAPI.
Pozwala wyszukiwac po nazwie lub numerze, filtrowac po typach i otwierac modal
ze szczegolami kazdego stworka.

## Funkcje

- Lista kart Pokemonow z gradientem dobranym do typu oraz przyciskiem "Load more" dogrywajacym kolejne porcje z API.
- Wyszukiwarka po nazwie/ID oraz pasek filtrow typow.
- Modal szczegolow (`src/components/PokemonModal.tsx`) z galeria sprite'ow, lancuchem ewolucji i lokacjami wystepowania (dane z PokeAPI).
- Pobieranie danych i paginacja obslugiwane w prostym store Zustand (`src/store/pokemonStore.ts`).
- UI oparte na Tailwind CSS 4 i komponentach shadcn/radix (np. dialog).

## Stos technologiczny

- React 19 + TypeScript + Vite.
- Zustand do zarzadzania stanem i wywolan do PokeAPI.
- Tailwind CSS 4, Shadcn .

## Jak uruchomic

```bash
npm install
npm run dev
```

## Zrodlo danych

- Lista: `https://pokeapi.co/api/v2/pokemon
- Szczegoly i sprite'y: `https://pokeapi.co/api/v2/pokemon/{id}`
- Lancuch ewolucji: przez `species.evolution_chain.url`
- Lokacje: `https://pokeapi.co/api/v2/pokemon/{id}/encounters`
