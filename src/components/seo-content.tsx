export function SeoContent() {
  return (
    <section id="use-cases" className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="rounded-[28px] border-[3px] border-border bg-white p-6 shadow-soft md:p-8">
        <h2 className="font-[var(--font-fredoka)] text-3xl text-primary-dark">What Is a Random Animal Generator?</h2>
        <p className="mt-4 text-base leading-8 text-muted">
          A random animal generator is a simple tool that picks animals at random from a larger list. Instead of manually choosing from hundreds of possibilities, you click once and get a fresh animal idea with a picture, category, and fact. That makes it useful for quick discovery, drawing exercises, writing prompts, classroom warmups, guessing games, and just plain curiosity.
        </p>
        <p className="mt-4 text-base leading-8 text-muted">
          This homepage is built to feel like a real tool first. The generator appears immediately, the controls stay simple, and the results are detailed enough to be useful without pushing the user into a separate page. That balance matters for SEO too: people searching for a random animal generator usually want an instant result, not a long article before they can interact.
        </p>
        <h2 className="mt-8 font-[var(--font-fredoka)] text-3xl text-primary-dark">How to Use This Random Animal Generator</h2>
        <ol className="mt-4 grid gap-3 text-base leading-8 text-muted">
          <li>1. Choose a category or keep it set to all animals.</li>
          <li>2. Pick whether you want 1, 5, or 10 animals.</li>
          <li>3. Click the generate button.</li>
          <li>4. Read the name, picture, category, habitat, diet, and fun fact.</li>
          <li>5. Click again when you want a fresh result.</li>
        </ol>
      </div>
      <div className="rounded-[28px] border-[3px] border-border bg-surface-alt p-6 shadow-soft md:p-8">
        <h2 className="font-[var(--font-fredoka)] text-3xl text-primary-dark">Fun Ways to Use Random Animals</h2>
        <div className="mt-5 grid gap-4">
          <div className="rounded-[22px] bg-white px-5 py-4">
            <h3 className="font-[var(--font-fredoka)] text-xl text-primary-dark">Drawing Prompts</h3>
            <p className="mt-2 text-sm leading-6 text-muted">Use the result as a fast sketch prompt when you do not know what to draw next.</p>
          </div>
          <div className="rounded-[22px] bg-white px-5 py-4">
            <h3 className="font-[var(--font-fredoka)] text-xl text-primary-dark">Classroom Activities</h3>
            <p className="mt-2 text-sm leading-6 text-muted">Teachers can generate animals for quizzes, speaking exercises, or science introductions.</p>
          </div>
          <div className="rounded-[22px] bg-white px-5 py-4">
            <h3 className="font-[var(--font-fredoka)] text-xl text-primary-dark">Games and Challenges</h3>
            <p className="mt-2 text-sm leading-6 text-muted">Use random animals for charades, guessing games, memory rounds, and team picks.</p>
          </div>
          <div className="rounded-[22px] bg-white px-5 py-4">
            <h3 className="font-[var(--font-fredoka)] text-xl text-primary-dark">Learning and Discovery</h3>
            <p className="mt-2 text-sm leading-6 text-muted">Kids can explore new species, habitats, and diets in a playful format.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
