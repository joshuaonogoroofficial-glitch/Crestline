import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const slots = ['Tomorrow 9:00 AM', 'Tomorrow 2:00 PM', 'Saturday 10:00 AM'];

type Status = 'idle' | 'sending' | 'done' | 'error';

function WarrantyStamp() {
  return (
    <div className="relative mx-auto flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-full bg-forest text-alabaster shadow-xl shadow-forest/30">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="stamp-top" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
        </defs>
        <circle cx="50" cy="50" r="48" fill="none" stroke="#F5F3EE" strokeOpacity="0.35" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="27" fill="none" stroke="#C05621" strokeWidth="1.5" strokeDasharray="3 3" />
        <text fontSize="8.2" fill="#F5F3EE" letterSpacing="2.5" fontWeight="600">
          <textPath href="#stamp-top" startOffset="25%" textAnchor="middle">
            CRESTLINE CRAFTSMANSHIP
          </textPath>
        </text>
      </svg>
      <div className="text-center">
        <span className="block font-serif text-2xl sm:text-3xl font-bold leading-none">25</span>
        <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.18em]">
          Year Warranty
        </span>
      </div>
    </div>
  );
}

export default function ReviewsAndScheduler() {
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState<string | null>(null);
  const [zip, setZip] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const zipValid = /^\d{5}$/.test(zip.trim());
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneValid = phoneDigits.length === 10 || phoneDigits.length === 11;
  const canSubmit = zipValid && phoneValid && slot !== null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setStatus('sending');
    const { error } = await supabase.from('quote_requests').insert({
      request_type: 'inspection',
      zip_code: zip.trim(),
      phone: phone.trim(),
      preferred_slot: slot,
    });
    setStatus(error ? 'error' : 'done');
  }

  return (
    <section id="reviews" className="bg-alabaster py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Featured review */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.5fr_auto]">
          <div>
            <div className="flex gap-1 text-copper-500" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.26 6.6.72-4.9 4.55 1.35 6.47L12 16.7 6.05 20l1.35-6.47-4.9-4.55 6.6-.72L12 2z" />
                </svg>
              ))}
            </div>
            <blockquote className="mt-6 font-serif text-2xl sm:text-3xl lg:text-[2.6rem] font-medium leading-[1.25] text-slate-800">
              "They found hail damage two other companies missed, met our adjuster, and the claim went
              from denied to approved."
            </blockquote>
            <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-slate-500">
              — Renee &amp; Paul D., Storm Claim
            </p>
          </div>
          <div className="lg:pr-8">
            <WarrantyStamp />
          </div>
        </div>

        {/* Scheduler */}
        <div id="schedule" className="mt-16 sm:mt-20 grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-800">
              Close With a Free Closing Inspection.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Pick a time that suits you. A Crestline inspector — never a commissioned salesman — walks
              the roof, photographs everything, and hands you a written itemized report. No deposit, no
              pressure.
            </p>
          </div>

          {status === 'done' ? (
            <div className="rounded-xl border border-forest/30 bg-white p-8 text-center shadow-lg shadow-slate-800/5">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest text-alabaster mb-4">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <p className="font-serif text-2xl font-semibold text-slate-800">Inspection reserved.</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We'll call to confirm your slot. Thank you for trusting Crestline with your home.
              </p>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="rounded-xl border border-slate-800/10 bg-white p-6 sm:p-8 shadow-lg shadow-slate-800/5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Zip Code</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={5}
                    placeholder="75205"
                    value={zip}
                    onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
                    className={`mt-1.5 w-full rounded-md border bg-alabaster px-3.5 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-forest/40 ${
                      zip && !zipValid ? 'border-copper-500' : 'border-slate-300/70 focus:border-forest'
                    }`}
                  />
                  {zip && !zipValid && (
                    <span className="mt-1 block text-[11px] font-medium text-copper-600">Enter a 5-digit zip code.</span>
                  )}
                </label>

                <label className="block">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Phone Number</span>
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="(214) 555-0163"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`mt-1.5 w-full rounded-md border bg-alabaster px-3.5 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-forest/40 ${
                      phone && !phoneValid ? 'border-copper-500' : 'border-slate-300/70 focus:border-forest'
                    }`}
                  />
                  {phone && !phoneValid && (
                    <span className="mt-1 block text-[11px] font-medium text-copper-600">Enter a 10-digit phone number.</span>
                  )}
                </label>
              </div>

              <fieldset className="mt-5">
                <legend className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Pick a Time
                </legend>
                <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      aria-pressed={slot === s}
                      className={`whitespace-nowrap rounded-md border px-3 py-3 text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                        slot === s
                          ? 'border-forest bg-forest text-alabaster'
                          : 'border-slate-800/15 bg-alabaster text-slate-700 hover:border-forest'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>

              <button
                type="submit"
                disabled={status === 'sending' || !canSubmit}
                className="mt-5 w-full whitespace-nowrap rounded-md bg-copper-500 px-4 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-copper-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {status === 'sending' ? 'Scheduling…' : 'Schedule Free Inspection'}
              </button>

              {status === 'error' && (
                <p className="mt-3 text-xs font-medium text-copper-600 text-center">
                  Something went wrong. Please call us instead at (214) 555-0163.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
