import { useState } from 'react';
import { supabase } from '@/lib/supabase';

const services = [
  'Full Roof Replacement',
  'Hail & Storm Claim',
  'Elastomeric Exterior Coating',
];

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function QuoteCard() {
  const [zip, setZip] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(services[0]);
  const [status, setStatus] = useState<Status>('idle');

  const zipValid = /^\d{5}$/.test(zip.trim());
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneValid = phoneDigits.length === 10 || phoneDigits.length === 11;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!zipValid || !phoneValid) return;
    setStatus('sending');
    const { error } = await supabase.from('quote_requests').insert({
      request_type: 'quick_quote',
      zip_code: zip.trim(),
      phone: phone.trim(),
      service,
    });
    setStatus(error ? 'error' : 'done');
  }

  if (status === 'done') {
    return (
      <div className="w-full max-w-md rounded-xl bg-alabaster text-slate-800 p-7 sm:p-8 text-center shadow-2xl shadow-black/30">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest text-alabaster mb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <p className="font-serif text-2xl font-semibold">Roof check booked.</p>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          A Crestline inspector will call {phone.trim()} within one business day to confirm your free roof check.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="w-full max-w-md rounded-xl bg-alabaster text-slate-800 p-6 sm:p-7 shadow-2xl shadow-black/30"
    >
      <p className="font-serif text-2xl font-semibold text-slate-800">Fast Quote</p>
      <p className="mt-1 text-xs font-medium text-slate-600 tracking-wide">
        60 seconds. No obligation. No deposit.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Zip Code</span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            placeholder="75205"
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-forest/40 ${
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
            className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-3 text-sm outline-none transition-colors focus:ring-2 focus:ring-forest/40 ${
              phone && !phoneValid ? 'border-copper-500' : 'border-slate-300/70 focus:border-forest'
            }`}
          />
          {phone && !phoneValid && (
            <span className="mt-1 block text-[11px] font-medium text-copper-600">Enter a 10-digit phone number.</span>
          )}
        </label>
      </div>

      <label className="mt-3 block">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">Service</span>
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="mt-1.5 w-full rounded-md border border-slate-300/70 bg-white px-3.5 py-3 pr-9 text-sm outline-none transition-colors focus:border-forest focus:ring-2 focus:ring-forest/40"
        >
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        disabled={status === 'sending' || !zipValid || !phoneValid}
        className="mt-4 w-full whitespace-nowrap rounded-md bg-copper-500 px-4 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-copper-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === 'sending' ? 'Booking…' : 'Book Free Roof Check'}
      </button>

      {status === 'error' && (
        <p className="mt-3 text-xs font-medium text-copper-600 text-center">
          Something went wrong. Please call us instead at (214) 555-0163.
        </p>
      )}
    </form>
  );
}
