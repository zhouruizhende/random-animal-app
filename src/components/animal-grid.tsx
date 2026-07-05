import type { Animal } from "@/types/animal";

import { AnimalCard } from "@/components/animal-card";

type AnimalGridProps = {
  animals: Animal[];
  copiedName: string | null;
  onCopyName: (name: string) => void;
};

export function AnimalGrid({ animals, copiedName, onCopyName }: AnimalGridProps) {
  const isCompactList = animals.length > 1;

  return (
    <div className={isCompactList ? "grid gap-4" : "grid"}>
      {animals.map((animal) => (
        <AnimalCard
          key={animal.id}
          animal={animal}
          onCopyName={onCopyName}
          copied={copiedName === animal.name}
          compact={isCompactList}
        />
      ))}
    </div>
  );
}
