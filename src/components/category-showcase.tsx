const categoryCards = [
  {
    title: "Wild Animals",
    description: "Lions, foxes, pandas, capybaras, and other crowd favorites.",
  },
  {
    title: "Sea Animals",
    description: "Penguins, sharks, octopuses, whales, and tide-pool creatures.",
  },
  {
    title: "Farm Animals",
    description: "Chickens, cows, goats, horses, and easy classroom picks.",
  },
  {
    title: "Pets",
    description: "Cats, dogs, hamsters, parrots, and small companion animals.",
  },
] as const;

export function CategoryShowcase() {
  return (
    <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="rounded-[28px] border-[3px] border-border bg-white p-6 shadow-soft md:p-8">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">Popular Categories</p>
        <h2 className="mt-3 font-[var(--font-fredoka)] text-3xl text-primary-dark">Quick paths for the kinds of animals people search most</h2>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted">
          These category groups make the homepage easier to scan today and can evolve into dedicated landing pages later without changing the core generator flow.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {categoryCards.map((card) => (
          <article key={card.title} className="rounded-[24px] border-[3px] border-border bg-surface-alt p-5 shadow-soft">
            <h3 className="font-[var(--font-fredoka)] text-xl text-primary-dark">{card.title}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
