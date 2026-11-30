import { useRef, useState, useCallback } from 'react';
import RoofPhoto from '@/components/RoofPhoto';

const projects = [
  {
    title: 'Southlake Estate',
    detail: 'Standing-Seam Metal & Stucco Coating, 5 Days',
  },
  {
    title: 'Highland Park',
    detail: 'Synthetic Slate & Hail Claim Restoration, 4 Days',
  },
];

function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);
  const container = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = container.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(96, Math.max(4, pct)));
  }, []);

  const onMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    updateFromClientX(e.clientX);
  };
  const onTouchStart = (e: React.TouchEvent) => {
    dragging.current = true;
    updateFromClientX(e.touches[0].clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    if (dragging.current) updateFromClientX(e.touches[0].clientX);
  };
  const stop = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={container}
      className="relative h-72 w-full cursor-ew-resize select-none overflow-hidden rounded-xl sm:h-[28rem]"
      onMouseDown={onMouseDown}
      onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onMouseUp={stop}
      onMouseLeave={stop}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={stop}
    >
      {/* AFTER: the label lives inside the right-side clip so it never appears on the left. */}
      <RoofPhoto variant="after" className="absolute inset-0" />
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      >
        <span className="absolute bottom-4 right-4 rounded-full bg-forest px-4 py-1.5 text-xs font-bold tracking-widest text-alabaster">
          AFTER
        </span>
      </div>

      {/* BEFORE: the label lives inside the left-side clip so it never appears on the right. */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <RoofPhoto variant="before" className="absolute inset-0" />
        <span className="absolute bottom-4 left-4 rounded-full bg-slate-800/90 px-4 py-1.5 text-xs font-bold tracking-widest text-alabaster">
          BEFORE
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 bg-alabaster shadow-lg"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-alabaster bg-slate-800/90 shadow-xl backdrop-blur">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5F3EE" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function RecentWork() {
  return (
    <section id="work" className="bg-slate-800 py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-alabaster">
            Show the Work.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-alabaster/75">
            Drag the slider to see a weathered DFW exterior become a newly re-roofed, coated home.
            Every project below was finished on schedule, on the written price.
          </p>
        </div>

        <div className="mt-10">
          <BeforeAfterSlider />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group rounded-xl border border-white/10 bg-slate-700/60 p-6 sm:p-7 transition-colors duration-200 hover:border-copper-400/60"
            >
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-alabaster">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-alabaster/70">{p.detail}</p>
              <span className="mt-4 inline-block h-0.5 w-10 bg-copper-500 transition-all duration-300 group-hover:w-16" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
