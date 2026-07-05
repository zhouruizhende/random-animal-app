const navItems = [
  { label: "Random Animals", href: "#generator", status: "Live" },
  { label: "Drawing Prompts", href: "#tool-strip", status: "Coming Soon" },
  { label: "Animal Wheel", href: "#tool-strip", status: "Coming Soon" },
  { label: "More Tools", href: "#tool-strip", status: "Growing" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 px-4 py-4 md:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-border/80 bg-white/90 px-4 py-3 shadow-soft backdrop-blur md:px-6">
        <a href="#" className="flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary bg-accent-soft text-lg font-black text-primary">
            RA
          </span>
          <div>
            <p className="font-[var(--font-fredoka)] text-lg leading-none text-primary-dark">Random Animal Generator</p>
            <p className="text-sm text-muted">Tool-first animal discovery</p>
          </div>
        </a>
        <nav className="hidden items-center gap-3 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span>{item.label}</span>
              <span className="rounded-full bg-surface-alt px-2 py-1 text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-200 group-hover:text-primary">
                {item.status}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
