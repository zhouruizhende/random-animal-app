const tools = [
  {
    name: "Random Animal Wheel",
    description: "Spin for classroom games, party picks, and quick group prompts.",
    status: "Next up",
  },
  {
    name: "Drawing Prompt Generator",
    description: "Turn animals into sketch prompts with poses, scenes, and styles.",
    status: "Planned",
  },
  {
    name: "Random Pet Generator",
    description: "Limit results to pet-friendly animals for games and activities.",
    status: "Planned",
  },
  {
    name: "Sea Animal Generator",
    description: "Explore ocean-only animals for lessons, quizzes, and inspiration.",
    status: "Growing",
  },
] as const;

export function ToolStrip() {
  return (
    <section id="tool-strip" className="space-y-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">More Random Tools</p>
          <h2 className="mt-2 font-[var(--font-fredoka)] text-3xl text-primary-dark">A homepage built to grow beyond one generator</h2>
        </div>
        <p className="max-w-2xl text-base leading-7 text-muted">
          The main tool stays front and center, but the product shell already makes room for more niche generators as the site expands.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-4">
        {tools.map((tool) => (
          <article key={tool.name} className="rounded-[24px] border-[3px] border-border bg-white p-5 shadow-soft">
            <span className="inline-flex rounded-full bg-accent-soft px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em] text-primary-dark">
              {tool.status}
            </span>
            <h3 className="mt-4 font-[var(--font-fredoka)] text-xl text-primary-dark">{tool.name}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{tool.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
