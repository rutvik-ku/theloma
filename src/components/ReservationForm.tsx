import React, { useState } from 'react';
import { Check, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO, TIME_SLOTS } from '../data/cafeData';

interface ReservationFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

interface ReservationData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  note: string;
}

function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatReservationDate(iso: string): string {
  const parts = iso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return iso;
  const [year, month, day] = parts;
  const localDate = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(localDate);
}

export const ReservationForm: React.FC<ReservationFormProps> = ({
  compact = false,
}) => {
  const [form, setForm] = useState<ReservationData>({
    name: '',
    phone: '',
    date: getTodayISO(),
    time: '6:30 PM',
    guests: '2',
    note: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formattedDate = formatReservationDate(form.date);
  const whatsappText = encodeURIComponent(
    `Hi The Loma! I'd like to reserve a table.\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Date: ${formattedDate}\n• Time: ${form.time}\n• Guests: ${form.guests}${
      form.note ? `\n• Note: ${form.note}` : ''
    }`
  );
  const whatsappUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${whatsappText}`;

  if (submitted) {
    return (
      <div className="py-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-sage text-ink-cream mb-5">
          <Check className="h-6 w-6 stroke-[1.5]" />
        </div>
        <h3 className="font-serif text-[30px] leading-tight text-ink-dark">
          We&apos;re holding your <em className="italic text-terracotta-deep">table</em> request.
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed font-light text-ink-muted">
          Confirm directly with our team on WhatsApp or by phone so we can save your table.
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 py-5 border-y border-espresso/12 text-[13.5px]">
          <div>
            <dt className="text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">Guest</dt>
            <dd className="mt-0.5 text-ink-dark font-medium">{form.name}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">Phone</dt>
            <dd className="mt-0.5 text-ink-dark tabular-nums">{form.phone}</dd>
          </div>
          <div>
            <dt className="text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
              Date &amp; Time
            </dt>
            <dd className="mt-0.5 text-ink-dark tabular-nums">
              {formattedDate} · {form.time}
            </dd>
          </div>
          <div>
            <dt className="text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
              Guests
            </dt>
            <dd className="mt-0.5 text-ink-dark">
              {form.guests} {form.guests === '1' ? 'Guest' : 'Guests'}
            </dd>
          </div>
          {form.note && (
            <div className="col-span-2">
              <dt className="text-[10.5px] uppercase tracking-[0.18em] text-ink-muted">
                Dietary / Note
              </dt>
              <dd className="mt-0.5 text-ink-dark">{form.note}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-sage text-ink-cream px-5 py-3 text-[12px] font-medium tracking-[0.08em] uppercase hover:bg-espresso transition-colors"
          >
            <MessageCircle className="h-4 w-4 stroke-[1.5]" />
            Send via WhatsApp
          </a>
          <a
            href={CAFE_INFO.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-espresso/25 text-espresso px-5 py-3 text-[12px] font-medium tracking-[0.08em] uppercase hover:border-terracotta-deep hover:text-terracotta-deep transition-colors"
          >
            <Phone className="h-4 w-4 stroke-[1.5]" />
            Call {CAFE_INFO.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-[12px] text-ink-muted underline underline-offset-4 hover:text-ink-dark transition-colors"
        >
          Modify reservation details
        </button>
      </div>
    );
  }

  const inputBase =
    'w-full bg-transparent border-b border-espresso/22 py-2.5 text-[14.5px] text-ink-dark placeholder:text-ink-muted/60 focus:outline-none focus:border-terracotta-deep transition-colors rounded-none';
  const labelBase =
    'block text-[10.5px] font-medium tracking-[0.2em] uppercase text-ink-muted mb-1';

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-5'}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${compact ? 'modal-' : ''}res-name`} className={labelBase}>
            Full Name *
          </label>
          <input
            id={`${compact ? 'modal-' : ''}res-name`}
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputBase}
          />
        </div>
        <div>
          <label htmlFor={`${compact ? 'modal-' : ''}res-phone`} className={labelBase}>
            Phone Number *
          </label>
          <input
            id={`${compact ? 'modal-' : ''}res-phone`}
            type="tel"
            required
            placeholder="e.g. 98220 00000"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={`${inputBase} tabular-nums`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div>
          <label htmlFor={`${compact ? 'modal-' : ''}res-date`} className={labelBase}>
            Date *
          </label>
          <input
            id={`${compact ? 'modal-' : ''}res-date`}
            type="date"
            required
            min={getTodayISO()}
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className={`${inputBase} tabular-nums`}
          />
        </div>
        <div>
          <label htmlFor={`${compact ? 'modal-' : ''}res-time`} className={labelBase}>
            Time Slot
          </label>
          <select
            id={`${compact ? 'modal-' : ''}res-time`}
            value={form.time}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
            className={`${inputBase} tabular-nums cursor-pointer`}
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${compact ? 'modal-' : ''}res-guests`} className={labelBase}>
            Guests
          </label>
          <select
            id={`${compact ? 'modal-' : ''}res-guests`}
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className={`${inputBase} tabular-nums cursor-pointer`}
          >
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10+'].map((g) => (
              <option key={g} value={g}>
                {g} {g === '1' ? 'Guest' : 'Guests'}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${compact ? 'modal-' : ''}res-note`} className={labelBase}>
          Dietary Note or Occasion (Optional)
        </label>
        <input
          id={`${compact ? 'modal-' : ''}res-note`}
          type="text"
          placeholder="Jain / Vegan preference, birthday table, quiet corner…"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          className={inputBase}
        />
      </div>

      <button
        type="submit"
        className="mt-3 w-full rounded-full bg-espresso text-ink-cream py-3.5 text-[12px] font-medium tracking-[0.12em] uppercase transition-all duration-300 ease-ceramic hover:bg-terracotta-deep"
      >
        Request Table Reservation
      </button>

      <p className="text-[11.5px] font-light text-ink-muted text-center">
        Instant WhatsApp or phone confirmation · Walk-ins always welcome.
      </p>
    </form>
  );
};
