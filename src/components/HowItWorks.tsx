const STEPS = [
  { title: 'Search here', text: 'Pick your Canadian departure city, destination and dates.' },
  { title: 'Compare with our partner', text: 'We open the search on a travel partner’s site, where you see current prices and rules.' },
  { title: 'Book with the provider', text: 'You book and pay with the airline or travel company. QuickyFlight does not sell tickets or take payments.' },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 pt-12" aria-labelledby="how-title">
      <h2 id="how-title" className="font-display text-3xl font-semibold text-brand mb-5">
        How QuickyFlight works
      </h2>
      <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="rounded-xl border border-slate-200 bg-mist p-5">
            <span className="block text-sm font-semibold text-brand mb-1">
              {i + 1}. {step.title}
            </span>
            <span className="block text-sm text-slate-600">{step.text}</span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-slate-600 mt-3">
        Some links earn us a commission, at no extra cost to you.
      </p>
    </section>
  );
}
