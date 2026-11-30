import { useState } from 'react';
import RoofPhoto, { type RoofPhotoVariant } from '@/components/RoofPhoto';

type Material = {
  id: RoofPhotoVariant;
  name: string;
  meta: string;
  desc: string;
  ratings: { label: string; value: number; note?: string }[];
  price: string;
};

const materials: Material[] = [
  {
    id: 'asphalt',
    name: 'Architectural Asphalt',
    meta: '30 yrs • $15k–$22k',
    desc: 'The proven Texas workhorse: dimensional shingles with a heavy shadow line and proven storm record.',
    ratings: [
      { label: 'Lifespan', value: 3, note: '30 yrs' },
      { label: 'Wind Rating', value: 4, note: '130 mph' },
      { label: 'Impact Rating', value: 3, note: 'Class 4' },
      { label: 'Cost Tier', value: 2, note: '$$' },
    ],
    price: 'Typical home, 28 squares: $15k–$22k',
  },
  {
    id: 'metal',
    name: 'Standing-Seam Metal',
    meta: '60 yrs • $28k–$36k',
    desc: 'Concealed-fastener panels that shed hail and lock a crisp modern line into the roof plane.',
    ratings: [
      { label: 'Lifespan', value: 5, note: '60 yrs' },
      { label: 'Wind Rating', value: 5, note: '130 mph' },
      { label: 'Impact Rating', value: 4, note: 'Class 4' },
      { label: 'Cost Tier', value: 4, note: '$$$$' },
    ],
    price: 'Typical home, 28 squares: $28k–$36k',
  },
  {
    id: 'slate',
    name: 'Synthetic Slate',
    meta: '50 yrs • $30k–$40k',
    desc: 'Composite slate with hand-split edges — century-old presence at half the weight of quarried rock.',
    ratings: [
      { label: 'Lifespan', value: 5, note: '50 yrs' },
      { label: 'Wind Rating', value: 5, note: '130 mph' },
      { label: 'Impact Rating', value: 5, note: 'Class 4' },
      { label: 'Cost Tier', value: 4, note: '$$$$' },
    ],
    price: 'Typical home, 28 squares: $30k–$40k',
  },
  {
    id: 'shake',
    name: 'Designer Shake',
    meta: '40 yrs • $24k–$31k',
    desc: 'Cedar-milled profile in a polymer composite — warmth and depth without the fire and rot of wood.',
    ratings: [
      { label: 'Lifespan', value: 4, note: '40 yrs' },
      { label: 'Wind Rating', value: 5, note: '130 mph' },
      { label: 'Impact Rating', value: 4, note: 'Class 4' },
      { label: 'Cost Tier', value: 3, note: '$$$' },
    ],
    price: 'Typical home, 28 squares: $24k–$31k',
  },
];

function RatingBar({ label, value, note }: { label: string; value: number; note?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-xs font-semibold text-slate-700">{label}</span>
        {note && <span className="text-[11px] font-medium text-slate-400">{note}</span>}
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-800/10" role="img" aria-label={`${label}: ${value} out of 5`}>
        <span
          className="block h-full rounded-full bg-gradient-to-r from-forest to-copper-500 transition-all duration-500"
          style={{ width: `${value * 20}%` }}
        />
      </div>
    </div>
  );
}

export default function MaterialVisualizer() {
  const [active, setActive] = useState(materials[0]);

  return (
    <section id="materials" className="bg-alabaster py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-800">
            Choose Your Roof Before You Ever Talk to a Salesman.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Tap a material and see exactly what it looks like, how it rates, and what it costs. The
            ballpark below is transparent — no Monday-morning price games.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {materials.map((m) => {
            const isActive = m.id === active.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActive(m)}
                aria-pressed={isActive}
                className={`rounded-lg border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-copper-500 bg-white shadow-lg shadow-slate-800/5 ring-1 ring-copper-500'
                    : 'border-slate-800/10 bg-white/60 hover:border-copper-400 hover:bg-white'
                }`}
              >
                <span
                  className={`block font-serif text-lg sm:text-xl font-semibold ${
                    isActive ? 'text-slate-800' : 'text-slate-700'
                  }`}
                >
                  {m.name}
                </span>
                <span className="mt-1 block text-xs sm:text-sm font-medium text-slate-500">{m.meta}</span>
              </button>
            );
          })}
        </div>

        {/* Preview + spec card */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div className="relative h-64 overflow-hidden rounded-xl bg-slate-800 shadow-xl shadow-slate-800/10 sm:h-96 lg:h-[30rem]">
            <RoofPhoto variant={active.id} />
            <div className="absolute left-4 top-4 rounded-full bg-slate-800/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-alabaster backdrop-blur">
              {active.name}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800/10 bg-white p-6 sm:p-8 shadow-lg shadow-slate-800/5 lg:mt-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-slate-800">{active.name}</h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">{active.desc}</p>

            <div className="mt-6 space-y-4">
              {active.ratings.map((r) => (
                <RatingBar key={r.label} {...r} />
              ))}
            </div>

            <div className="mt-6 rounded-lg bg-alabaster px-4 py-3 text-sm font-semibold text-slate-800">
              {active.price}
            </div>

            <a
              href="#schedule"
              className="mt-5 block whitespace-nowrap rounded-md bg-forest px-6 py-4 text-center text-sm font-semibold text-alabaster transition-colors duration-200 hover:bg-forest-600"
            >
              Lock In This Material
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
