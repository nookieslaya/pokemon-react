import { Button } from "@/components/ui/button";
import { typeColors } from "@/constants/constants";

const ALL_TYPES = Object.keys(typeColors) as (keyof typeof typeColors)[];

type TypeFilterBarProps = {
  selectedTypes: string[];
  onToggleType: (type: string) => void;
  onReset?: () => void;
};

export function TypeFilterBar({
  selectedTypes,
  onToggleType,
}: TypeFilterBarProps) {
  return (
    <div className="mt-6 flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {ALL_TYPES.map((type) => {
          const isSelected = selectedTypes.includes(type as any);
          const baseColor = typeColors[type];

          return (
            <Button
              key={type}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => onToggleType(type as any)}
              className={`
                h-8 rounded-full px-3 text-xs capitalize shadow-sm
                transition-transform
                ${isSelected ? "scale-105" : "opacity-85 hover:opacity-100"}
              `}
              style={{
                backgroundColor: baseColor,
                color: "#ffffff",

                border: isSelected
                  ? "2px solid #ffffff"
                  : "1px solid transparent",
              }}
            >
              {type as any}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
