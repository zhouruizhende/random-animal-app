"use client";

import { useEffect, useRef, useState } from "react";

import { animalCategories } from "@/data/animals";
import { AnimalGrid } from "@/components/animal-grid";
import { filterAnimalsByCategory, getRandomAnimal, getRandomAnimals } from "@/lib/random";
import type { Animal, AnimalFilterCategory } from "@/types/animal";

const generationCounts = [1, 5, 10] as const;

type AnimalGeneratorProps = {
  animals: Animal[];
};

export function AnimalGenerator({ animals }: AnimalGeneratorProps) {
  const [selectedCategory, setSelectedCategory] = useState<AnimalFilterCategory>("All");
  const [selectedCount, setSelectedCount] = useState<(typeof generationCounts)[number]>(1);
  const [generatedAnimals, setGeneratedAnimals] = useState<Animal[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const clearPendingGeneration = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  useEffect(() => {
    const filteredAnimals = filterAnimalsByCategory(animals, "All");
    timeoutRef.current = window.setTimeout(() => {
      setGeneratedAnimals(filteredAnimals.length > 0 ? [getRandomAnimal(filteredAnimals)] : []);
      setHasInitialized(true);
      timeoutRef.current = null;
    }, 0);

    return () => {
      clearPendingGeneration();
    };
  }, [animals]);

  const generateAnimals = (category: AnimalFilterCategory, count: number) => {
    const filteredAnimals = filterAnimalsByCategory(animals, category);

    clearPendingGeneration();
    setIsLoading(true);
    setCopiedName(null);
    timeoutRef.current = window.setTimeout(() => {
      if (filteredAnimals.length === 0) {
        setGeneratedAnimals([]);
        setIsLoading(false);
        timeoutRef.current = null;
        return;
      }

      const nextAnimals =
        count === 1 ? [getRandomAnimal(filteredAnimals)] : getRandomAnimals(filteredAnimals, count);

      setGeneratedAnimals(nextAnimals);
      setIsLoading(false);
      timeoutRef.current = null;
    }, 320);
  };

  const handleCategoryChange = (category: AnimalFilterCategory) => {
    setSelectedCategory(category);
  };

  const handleCopyName = async (name: string) => {
    await navigator.clipboard.writeText(name);
    setCopiedName(name);
    window.setTimeout(() => setCopiedName((current) => (current === name ? null : current)), 1200);
  };

  const emptyState = (
    <div className="rounded-[28px] border-[3px] border-dashed border-border bg-white p-10 text-center shadow-soft">
      <p className="font-[var(--font-fredoka)] text-2xl text-primary-dark">No animals found in this category.</p>
      <p className="mt-3 text-base leading-7 text-muted">Try another category to keep exploring the generator.</p>
    </div>
  );

  return (
    <section
      id="generator"
      className="grid gap-8 rounded-[32px] border-[3px] border-border bg-white/90 p-5 shadow-card backdrop-blur md:p-7 xl:grid-cols-[0.9fr_1.1fr] xl:items-start"
    >
      <div className="min-w-0 space-y-6">
        <div className="space-y-4">
          <span className="inline-flex rounded-full bg-accent-soft px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-primary-dark">
            Tool-First Homepage
          </span>
          <div>
            <h1 className="max-w-2xl font-[var(--font-fredoka)] text-4xl leading-tight text-primary-dark md:text-5xl">
              Random Animal Generator
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              Generate random animals instantly with pictures, facts, and categories. Great for drawing ideas, classroom activities, games, and animal discovery.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-[var(--font-fredoka)] text-xl text-primary-dark">Choose an Animal Category</h2>
            <span className="text-sm font-semibold text-muted">{selectedCategory}</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {animalCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`cursor-pointer whitespace-nowrap rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                  selectedCategory === category
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface-alt text-primary-dark hover:border-primary hover:bg-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-5 rounded-[28px] border-[3px] border-border bg-surface-alt p-5">
          <div>
            <h2 className="font-[var(--font-fredoka)] text-xl text-primary-dark">How many animals?</h2>
            <div className="mt-4 flex gap-3">
              {generationCounts.map((count) => (
                <button
                  key={count}
                  type="button"
                  onClick={() => setSelectedCount(count)}
                  className={`cursor-pointer rounded-2xl border-2 px-5 py-3 text-base font-black transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                    selectedCount === count
                      ? "border-primary bg-white text-primary-dark"
                      : "border-transparent bg-white/80 text-muted hover:border-primary/50"
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => generateAnimals(selectedCategory, selectedCount)}
              className="cursor-pointer rounded-2xl border-2 border-primary bg-primary px-6 py-4 text-base font-black text-white transition-colors duration-200 hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {selectedCount === 1 ? "Generate Random Animal" : `Generate ${selectedCount} Animals`}
            </button>
            <button
              type="button"
              onClick={() => generateAnimals(selectedCategory, selectedCount)}
              className="cursor-pointer rounded-2xl border-2 border-border bg-white px-6 py-4 text-base font-black text-primary-dark transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Generate Again
            </button>
            <button
              type="button"
              onClick={() => {
                clearPendingGeneration();
                setGeneratedAnimals([]);
                setIsLoading(false);
                setHasInitialized(true);
                setCopiedName(null);
              }}
              className="cursor-pointer rounded-2xl border-2 border-border bg-white px-6 py-4 text-base font-black text-muted transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Clear Results
            </button>
          </div>
        </div>

        <div className="rounded-[24px] border-[3px] border-border bg-accent-soft px-5 py-4">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary-dark">Why this layout works</p>
          <p className="mt-2 text-sm leading-6 text-foreground">
            The generator owns the first screen, while the rest of the page quietly introduces the site as a growing collection of random tools.
          </p>
        </div>
      </div>

      <div className="min-w-0 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-primary">Generated Results</p>
            <h2 className="mt-2 font-[var(--font-fredoka)] text-2xl text-primary-dark">
              {generatedAnimals.length > 1 ? "Your Random Animals" : "Your Random Animal"}
            </h2>
          </div>
          {isLoading ? (
            <span className="rounded-full bg-surface-alt px-4 py-2 text-sm font-bold text-primary-dark">
              Finding a random animal...
            </span>
          ) : null}
        </div>

        {!hasInitialized ? (
          <div className="rounded-[28px] border-[3px] border-border bg-white p-10 text-center shadow-soft">
            <p className="font-[var(--font-fredoka)] text-2xl text-primary-dark">Generating your first animal...</p>
          </div>
        ) : null}
        {hasInitialized && generatedAnimals.length === 0 && !isLoading ? emptyState : null}
        {generatedAnimals.length > 0 ? (
          generatedAnimals.length > 1 ? (
            <div className="max-h-[42rem] overflow-y-auto pr-2">
              <AnimalGrid animals={generatedAnimals} copiedName={copiedName} onCopyName={handleCopyName} />
            </div>
          ) : (
            <AnimalGrid animals={generatedAnimals} copiedName={copiedName} onCopyName={handleCopyName} />
          )
        ) : null}
      </div>
    </section>
  );
}
