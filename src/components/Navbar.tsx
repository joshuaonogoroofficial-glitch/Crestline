const phone = '(214) 555-0163';

const navLinks = [
  { label: 'Materials', href: '#materials' },
  { label: 'Our Method', href: '#method' },
  { label: 'Our Work', href: '#work' },
  { label: 'Reviews', href: '#reviews' },
];

export default function Navbar() {
  return (
    <header className="bg-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Wordmark */}
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <path d="M2 20 L13 5 L24 20" stroke="#C05621" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M7 20 L13 12.5 L19 20" stroke="#F5F3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] whitespace-nowrap">
              CRESTLINE ROOFING
            </span>
          </a>

          {/* Desktop links + phone */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-alabaster/80 hover:text-copper-400 transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="tel:+12145550163"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold tracking-wide border border-white/25 rounded-full px-5 py-2 hover:border-copper-400 hover:text-copper-400 transition-colors duration-200 whitespace-nowrap"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            {phone}
          </a>

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => {
              const panel = document.getElementById('mobile-menu');
              if (panel) panel.classList.toggle('hidden');
            }}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-md border border-white/25 text-alabaster hover:border-copper-400 hover:text-copper-400 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div id="mobile-menu" className="hidden lg:hidden border-t border-white/10">
        <nav className="mx-auto max-w-7xl px-5 py-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => document.getElementById('mobile-menu')?.classList.add('hidden')}
              className="py-3 text-base font-medium text-alabaster/90 border-b border-white/5 last:border-0"
            >
              {l.label}
            </a>
          ))}
          <a href="tel:+12145550163" className="mt-2 text-copper-400 font-semibold text-lg">
            {phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
