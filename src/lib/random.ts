import type { Animal, AnimalFilterCategory } from "@/types/animal";

export function getRandomAnimal(pool: Animal[]): Animal {
  const index = Math.floor(Math.random() * pool.length);
  return pool[index];
}

export function getRandomAnimals(pool: Animal[], count: number): Animal[] {
  const copy = [...pool];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy.slice(0, Math.min(count, copy.length));
}

export function filterAnimalsByCategory(
  pool: Animal[],
  category: AnimalFilterCategory,
): Animal[] {
  if (category === "All") {
    return pool;
  }

  return pool.filter((animal) => animal.category.includes(category));
}
