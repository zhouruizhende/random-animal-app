const faqs = [
  {
    question: "What is a random animal generator?",
    answer:
      "A random animal generator is a tool that randomly selects animals from a list and shows their names, pictures, categories, and facts.",
  },
  {
    question: "Can I generate multiple random animals?",
    answer:
      "Yes. You can generate one animal or several animals at once, such as 5 or 10 animals.",
  },
  {
    question: "Can I choose a specific animal category?",
    answer:
      "Yes. You can filter by mammals, birds, fish, reptiles, amphibians, insects, sea animals, farm animals, wild animals, and pets.",
  },
  {
    question: "Is this random animal generator free?",
    answer: "Yes. The tool is free to use and does not require sign-up.",
  },
  {
    question: "Can I use this for drawing ideas?",
    answer:
      "Yes. This tool is useful for artists, students, and kids who need random animal drawing prompts.",
  },
  {
    question: "Can teachers use this in class?",
    answer:
      "Yes. Teachers can use it for classroom activities, animal lessons, guessing games, and creative writing prompts.",
  },
] as const;

export function FAQSection() {
  return (
    <section id="faq" className="space-y-6">
      <div className="max-w-3xl">
        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-primary">FAQ</p>
        <h2 className="mt-3 font-[var(--font-fredoka)] text-3xl text-primary-dark">Random Animal Generator FAQ</h2>
      </div>
      <div className="grid gap-4">
        {faqs.map((faq) => (
          <article key={faq.question} className="rounded-[24px] border-[3px] border-border bg-white p-6 shadow-soft">
            <h3 className="font-[var(--font-fredoka)] text-xl text-primary-dark">{faq.question}</h3>
            <p className="mt-3 max-w-4xl text-base leading-7 text-muted">{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export const faqSchemaData = faqs.map((faq) => ({
  "@type": "Question",
  name: faq.question,
  acceptedAnswer: {
    "@type": "Answer",
    text: faq.answer,
  },
}));
