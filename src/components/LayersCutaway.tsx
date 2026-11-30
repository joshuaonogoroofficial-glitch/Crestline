import { useState } from 'react';

type Layer = {
  step: number;
  name: string;
  shortName: string;
  desc: string;
  swatch: string;
};

const layers: Layer[] = [
  {
    step: 1,
    name: 'Solid Decking',
    shortName: 'Solid Decking',
    desc: 'Every fastener holds to the deck. We re-nail loose sheathing and re-sheet any span that flexes before a single shingle goes down.',
    swatch: '#B87543',
  },
  {
    step: 2,
    name: 'Ice & Water Shield',
    shortName: 'Ice & Water Shield',
    desc: 'A self-sealing rubber membrane in the valleys and eaves where ice and wind-driven rain push upward.',
    swatch: '#9FAAB2',
  },
  {
    step: 3,
    name: 'Synthetic Underlayment',
    shortName: 'Synthetic Underlayment',
    desc: "A second waterproof skin over the whole roof. Felt paper tears; this doesn't.",
    swatch: '#F3F1EA',
  },
  {
    step: 4,
    name: 'Drip Edge',
    shortName: 'Drip Edge + Gutter',
    desc: 'Black metal flashing at the eave carries water into the gutter instead of rotting the fascia board.',
    swatch: '#20262B',
  },
  {
    step: 5,
    name: 'Architectural Shingles',
    shortName: 'Architectural Shingles',
    desc: 'The layer everyone sees — rated for 130 mph wind and Class 4 hail impact, but only as good as what is under it.',
    swatch: '#252B31',
  },
  {
    step: 6,
    name: 'Ridge Vent',
    shortName: 'Ridge Vent',
    desc: "Lets hot, wet attic air out along the peak so the deck doesn't rot.",
    swatch: '#6F777C',
  },
];

function RoofCutaway({ selectedStep, onSelect }: { selectedStep: number; onSelect: (step: number) => void }) {
  const liftFor = (step: number) => (selectedStep === step ? 'translateY(-22px)' : 'translateY(0)');
  const groupStyle = (step: number): React.CSSProperties => ({
    transform: liftFor(step),
    transformOrigin: '400px 270px',
    transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
    cursor: 'pointer',
  });

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-800/10 bg-[#e9e4da] shadow-inner">
      <svg
        viewBox="0 0 800 540"
        className="block h-auto w-full"
        role="img"
        aria-label="Exploded isometric roof corner cutaway"
      >
        <defs>
          <pattern id="osb-grain" width="28" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
            <rect width="28" height="24" fill="#B87543" />
            <path d="M0 5L28 2M2 16L25 20M9 0L4 24M20 0L25 24" stroke="#8A522F" strokeOpacity=".38" strokeWidth="1.5" />
            <circle cx="15" cy="10" r="1.5" fill="#7B482B" fillOpacity=".5" />
          </pattern>
          <pattern id="shingle-grain" width="48" height="26" patternUnits="userSpaceOnUse">
            <rect width="48" height="26" fill="#272D33" />
            <path d="M0 24H48M0 4H48M5 5V23M27 5V23" stroke="#4D575D" strokeOpacity=".68" strokeWidth="1.5" />
            <path d="M2 9H19M30 9H45" stroke="#151A1F" strokeWidth="2" />
          </pattern>
          <pattern id="membrane-lines" width="34" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
            <rect width="34" height="18" fill="#AEB8BD" />
            <path d="M0 3H34M0 14H34" stroke="#E4E7E5" strokeOpacity=".55" strokeWidth="1" />
          </pattern>
          <linearGradient id="wood-edge" x1="0" x2="1">
            <stop offset="0" stopColor="#8B512F" />
            <stop offset=".5" stopColor="#C88954" />
            <stop offset="1" stopColor="#704029" />
          </linearGradient>
          <linearGradient id="underlay-shade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#D9D8D2" />
          </linearGradient>
          <linearGradient id="metal-sheen" x1="0" x2="1">
            <stop offset="0" stopColor="#171C20" />
            <stop offset=".45" stopColor="#61696D" />
            <stop offset=".56" stopColor="#252B2F" />
            <stop offset="1" stopColor="#0F1418" />
          </linearGradient>
          <filter id="cutaway-shadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" floodColor="#1E242B" floodOpacity=".2" />
          </filter>
        </defs>

        <rect width="800" height="540" fill="#E9E4DA" />
        <path d="M0 455H800" stroke="#D1C9BC" strokeWidth="2" />
        <path d="M0 478H800" stroke="#D9D1C4" strokeWidth="1" />
        <ellipse cx="402" cy="423" rx="296" ry="52" fill="#1E242B" opacity=".12" />

        <g filter="url(#cutaway-shadow)">
          {/* Base: OSB plywood decking and natural tan rafters */}
          <g style={groupStyle(1)} onClick={() => onSelect(1)} onKeyDown={(e) => e.key === 'Enter' && onSelect(1)} tabIndex={0} aria-label="Solid Decking">
            <path d="M398 148L112 304L398 466L688 304Z" fill="url(#osb-grain)" stroke="#74432B" strokeWidth="3" />
            <path d="M112 304L112 339L398 505L398 466Z" fill="#8D522F" stroke="#704029" strokeWidth="2" />
            <path d="M398 466L688 304L688 339L398 505Z" fill="url(#wood-edge)" stroke="#704029" strokeWidth="2" />
            <path d="M138 318L397 466L655 319" fill="none" stroke="#E6B47D" strokeOpacity=".58" strokeWidth="2" />
            <g fill="#4D2D1E" opacity=".62">
              <circle cx="236" cy="336" r="4" /><circle cx="512" cy="336" r="4" /><circle cx="300" cy="404" r="4" /><circle cx="575" cy="397" r="4" />
            </g>
            <text x="145" y="382" fill="#FFF7EA" fontSize="12" fontWeight="700" letterSpacing="1.5">OSB PLYWOOD DECK</text>
            {/* rafters exposed under the cut edge */}
            <path d="M154 329L181 345L181 368L154 352Z M206 359L233 375L233 398L206 382Z M258 389L285 405L285 428L258 412Z M594 367L621 351L621 374L594 390Z M542 397L569 381L569 404L542 420Z" fill="#C98A55" stroke="#704029" strokeWidth="2" />
          </g>

          {/* Ice & water shield membrane */}
          <g style={groupStyle(2)} onClick={() => onSelect(2)} onKeyDown={(e) => e.key === 'Enter' && onSelect(2)} tabIndex={0} aria-label="Ice and Water Shield">
            <path d="M398 134L126 283L398 437L674 283Z" fill="url(#membrane-lines)" stroke="#77848A" strokeWidth="3" />
            <path d="M126 283L126 299L398 454L398 437Z" fill="#7D8A90" stroke="#66747B" strokeWidth="2" />
            <path d="M398 437L674 283L674 299L398 454Z" fill="#89959A" stroke="#66747B" strokeWidth="2" />
            <path d="M148 290L398 431L652 290" fill="none" stroke="#F5F3EE" strokeOpacity=".65" strokeWidth="2" strokeDasharray="7 7" />
            <text x="160" y="317" fill="#39464D" fontSize="11" fontWeight="700" letterSpacing="1.1">SELF-SEALING MEMBRANE</text>
          </g>

          {/* Synthetic underlayment sheet */}
          <g style={groupStyle(3)} onClick={() => onSelect(3)} onKeyDown={(e) => e.key === 'Enter' && onSelect(3)} tabIndex={0} aria-label="Synthetic Underlayment">
            <path d="M398 120L138 263L398 409L658 263Z" fill="url(#underlay-shade)" stroke="#B7B7B1" strokeWidth="3" />
            <path d="M138 263L138 277L398 423L398 409Z" fill="#D1D0C9" stroke="#AFB0AA" strokeWidth="2" />
            <path d="M398 409L658 263L658 277L398 423Z" fill="#C3C4BF" stroke="#AFB0AA" strokeWidth="2" />
            <path d="M180 268L398 390L615 268" fill="none" stroke="#A7AAA6" strokeWidth="1.5" strokeDasharray="9 7" />
            <text x="189" y="299" fill="#646963" fontSize="11" fontWeight="700" letterSpacing="1.1">SECOND WATERPROOF SKIN</text>
          </g>

          {/* Drip edge and gutter around the eave */}
          <g style={groupStyle(4)} onClick={() => onSelect(4)} onKeyDown={(e) => e.key === 'Enter' && onSelect(4)} tabIndex={0} aria-label="Drip Edge">
            <path d="M145 254L398 397L651 254L651 273L398 417L145 273Z" fill="url(#metal-sheen)" stroke="#11171B" strokeWidth="3" />
            <path d="M145 273L398 417L651 273L651 288L398 434L145 288Z" fill="#161C20" stroke="#090D10" strokeWidth="2" />
            <path d="M122 292L398 447L678 292L678 323L398 480L122 323Z" fill="#1A2024" stroke="#0B1013" strokeWidth="3" />
            <path d="M136 309L398 456L664 309" fill="none" stroke="#687278" strokeOpacity=".7" strokeWidth="2" />
            <text x="180" y="335" fill="#D4DADC" fontSize="11" fontWeight="700" letterSpacing="1.1">BLACK METAL EAVE + GUTTER</text>
          </g>

          {/* Architectural shingle planes */}
          <g style={groupStyle(5)} onClick={() => onSelect(5)} onKeyDown={(e) => e.key === 'Enter' && onSelect(5)} tabIndex={0} aria-label="Architectural Shingles">
            <path d="M398 93L115 250L398 409L681 250Z" fill="url(#shingle-grain)" stroke="#151A1F" strokeWidth="4" />
            <path d="M115 250L115 267L398 426L398 409Z" fill="#1B2025" stroke="#11161A" strokeWidth="3" />
            <path d="M398 409L681 250L681 267L398 426Z" fill="#11171C" stroke="#0C1115" strokeWidth="3" />
            <path d="M398 93L115 250L398 409L681 250Z" fill="none" stroke="#69747A" strokeOpacity=".45" strokeWidth="2" />
            <path d="M148 251L398 390L648 251M182 231L398 352L614 231M216 212L398 314L580 212M250 193L398 276L546 193M284 174L398 238L512 174" fill="none" stroke="#69747A" strokeOpacity=".45" strokeWidth="2" />
            <text x="178" y="222" fill="#DDE1DF" fontSize="11" fontWeight="700" letterSpacing="1.1">ARCHITECTURAL SHINGLE COURSES</text>
          </g>

          {/* Raised ridge vent cap */}
          <g style={groupStyle(6)} onClick={() => onSelect(6)} onKeyDown={(e) => e.key === 'Enter' && onSelect(6)} tabIndex={0} aria-label="Ridge Vent">
            <path d="M364 81L398 61L432 81L398 101Z" fill="#818B90" stroke="#30383D" strokeWidth="3" />
            <path d="M364 81L364 101L398 121L398 101Z" fill="#5B666C" stroke="#30383D" strokeWidth="3" />
            <path d="M432 81L432 101L398 121L398 101Z" fill="#3F484D" stroke="#30383D" strokeWidth="3" />
            <path d="M373 80L398 66L423 80" fill="none" stroke="#D9DEDE" strokeWidth="2" strokeDasharray="3 4" />
            <text x="447" y="93" fill="#3E484C" fontSize="11" fontWeight="700" letterSpacing="1.1">RIDGE VENT CAP</text>
          </g>
        </g>

        <g transform="translate(54 46)">
          <circle cx="0" cy="0" r="14" fill="#C05621" />
          <text x="0" y="5" textAnchor="middle" fill="#FFF" fontSize="12" fontWeight="700">{selectedStep}</text>
          <text x="24" y="5" fill="#4B5559" fontSize="11" fontWeight="700" letterSpacing="1.5">SELECTED LAYER</text>
        </g>
      </svg>
    </div>
  );
}

export default function LayersCutaway() {
  const [selectedStep, setSelectedStep] = useState(3);
  const selected = layers.find((layer) => layer.step === selectedStep) ?? layers[2];

  return (
    <section id="method" className="bg-alabaster pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="rounded-2xl border border-slate-800/10 bg-white p-6 sm:p-10 lg:p-14 shadow-lg shadow-slate-800/5">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-800">
              Six Layers. No Shortcuts.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Most roofs fail early because contractors skip what's underneath. Tap any layer of the
              assembly to lift it from the stack and see exactly what we install — and why.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:items-center">
            <div>
              <RoofCutaway selectedStep={selectedStep} onSelect={setSelectedStep} />
              <p className="mt-3 text-[11px] font-medium tracking-wide text-slate-400">
                Isometric roof-corner cutaway. Tap the illustration or a layer below.
              </p>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {layers.map((layer) => {
                  const isSelected = layer.step === selectedStep;
                  return (
                    <button
                      key={layer.step}
                      type="button"
                      onClick={() => setSelectedStep(layer.step)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[58px] items-center gap-2 rounded-lg border px-3 py-2 text-left transition-all duration-200 ${
                        isSelected
                          ? 'border-copper-500 bg-alabaster shadow-sm'
                          : 'border-slate-800/10 bg-white hover:border-copper-400 hover:bg-alabaster/50'
                      }`}
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-white">
                        {layer.step}
                      </span>
                      <span className="min-w-0 text-[11px] sm:text-xs font-semibold leading-tight text-slate-700">
                        {layer.shortName}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl bg-slate-800 p-7 sm:p-8 text-alabaster">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-copper-500 text-sm font-bold text-white">
                  {selected.step}
                </span>
                <h3 className="mt-4 font-serif text-2xl sm:text-[1.7rem] font-semibold leading-snug">
                  {selected.name}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-alabaster/75">{selected.desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
