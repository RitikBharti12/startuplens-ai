const steps = [
  ['Submit Your Idea', 'Fill the guided form with product, audience, financial, and stage context.'],
  ['AI Analyzes Everything', 'Gemini evaluates eight validation dimensions and generates structured intelligence.'],
  ['Get Your Report', 'Review insights, save history, download PDF, and act on the next best move.'],
];

export function HowItWorks() {
  return (
    <section id="how" className="border-y border-[var(--border-subtle)] bg-[var(--surface)]/55 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-blue)]">How it works</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">From raw idea to investor-ready signal</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map(([title, text], index) => (
            <div key={title} className="relative rounded-xl border border-[var(--card-border)] bg-[var(--card-bg)] p-6">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-[linear-gradient(135deg,#4f8ef7_0%,#7c5ef4_100%)] font-semibold">
                {index + 1}
              </div>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
