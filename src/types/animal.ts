export type AnimalCategory =
  | "Mammal"
  | "Bird"
  | "Fish"
  | "Reptile"
  | "Amphibian"
  | "Insect"
  | "Sea Animal"
  | "Farm Animal"
  | "Wild Animal"
  | "Pet";

export type AnimalDifficulty = "Common" | "Uncommon" | "Rare";

export interface Animal {
  id: string;
  name: string;
  slug: string;
  category: AnimalCategory[];
  image: string;
  shortDescription: string;
  habitat: string;
  diet: string;
  funFact: string;
  difficulty?: AnimalDifficulty;
  isCute?: boolean;
  isScary?: boolean;
  isPopular?: boolean;
}

export type AnimalFilterCategory = AnimalCategory | "All";
