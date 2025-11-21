import { Button } from "./ui/button";
import { typeColors } from "@/constants/constants";

type PokemonCardProps = {
  id: number;
  name: string;
  image: string | null;
  types: string[];
  onClick: () => void;
};

const DEFAULT_COLOR = "#444444";

function getTypeBaseColor(type: string): string {
  return typeColors[type as keyof typeof typeColors] ?? DEFAULT_COLOR;
}

function getTypeBackground(types: string[]): string {
  if (!types.length) return DEFAULT_COLOR;

  if (types.length === 1) {
    return getTypeBaseColor(types[0]);
  }

  const [t1, t2] = types;
  const c1 = getTypeBaseColor(t1);
  const c2 = getTypeBaseColor(t2);

  return `linear-gradient(135deg, ${c1}, ${c2})`;
}

export function PokemonCard({
  id,
  name,
  image,
  types,
  onClick,
}: PokemonCardProps) {
  const bg = getTypeBackground(types);

  return (
    <div
      className="rounded-2xl p-4 shadow-lg text-white items-center flex flex-col gap-3 cursor-pointer transition-transform hover:-translate-y-1 hover:shadow-2xl border border-white/5"
      style={{ background: bg }}
      onClick={onClick}
    >
      {image && (
        <img
          src={image}
          alt={name}
          className="w-20 h-20 object-contain drop-shadow-md"
        />
      )}
      <div className="flex justify-between items-center gap-3 mt-1">
        <div className="flex-1">
          <h2 className="text-xl font-semibold capitalize drop-shadow-md">
            {name}
          </h2>
        </div>
      </div>
      <div className="flex flex-col justify-between items-center gap-2">
        <span className="text-xs uppercase tracking-widest opacity-80 justify-center">
          #{id.toString().padStart(3, "0")}
        </span>

        <div className="flex gap-1 flex-wrap justify-end">
          {types.map((type) => {
            return (
              <Button
                key={type}
                variant="outline"
                size="sm"
                className="h-7 rounded-full border-none text-[11px] px-3 py-0 capitalize shadow-sm bg-white/20 hover:bg-transparent"
                style={{
                  color: "#ffffff",
                }}
              >
                {type}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
