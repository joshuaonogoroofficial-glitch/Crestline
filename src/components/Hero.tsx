import QuoteCard from './QuoteCard';

const metrics = ['4.9 ★ Google Rating', '25-Year Workmanship Warranty', '$0 Deposit to Start'];

export default function Hero() {
  return (
    <section id="top" className="relative bg-slate-800 text-white overflow-hidden">
      {/* Backdrop photo, dimmed */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=2000&q=80"
          alt="Texas home exterior with a well-maintained roof at dusk"
          className="h-full w-full object-cover opacity-20"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-800/85 via-slate-800/70 to-slate-800/95" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="animate-fade-up">
            <p className="text-copper-400 text-xs font-semibold uppercase tracking-[0.22em]">
              Dallas – Fort Worth, Texas
            </p>
            <h1 className="mt-5 font-serif text-4xl leading-[1.12] sm:text-5xl lg:text-[3.6rem] font-semibold text-alabaster">
              Roofs and Exterior Coatings Built to Outlast Texas Weather.
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-alabaster/80">
              Re-roofs, hail restoration, and elastomeric exterior finishes. Written itemized quote within
              48 hours and $0 deposit until work begins.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-nowrap">
              <a
                href="#materials"
                className="whitespace-nowrap rounded-md bg-copper-500 px-7 py-4 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-copper-600"
              >
                Get Instant Roof Quote
              </a>
              <a
                href="#work"
                className="whitespace-nowrap rounded-md border border-alabaster/40 px-7 py-4 text-center text-sm font-semibold text-alabaster transition-colors duration-200 hover:border-copper-400 hover:text-copper-400"
              >
                Explore Our Work
              </a>
            </div>
          </div>

          <div className="flex lg:justify-end animate-fade-up">
            <QuoteCard />
          </div>
        </div>

        {/* Trust strip */}
        <div className="mt-14 sm:mt-20 border-t border-white/10 pt-7">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
            {metrics.map((m) => (
              <li
                key={m}
                className="flex items-center justify-center gap-2 text-center text-sm sm:text-base font-semibold tracking-wide text-alabaster/90"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-copper-400 shrink-0" />
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
