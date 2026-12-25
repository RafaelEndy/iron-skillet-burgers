import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { RESTAURANT_INFO, UI_COPY, type Language } from '../data/menuData';

const HOURS_SCHEDULE: Record<Language, Array<{ days: string; hours: string }>> = {
  en: [
    { days: 'Mon – Thu', hours: '11:00 AM – 10:00 PM' },
    { days: 'Fri – Sat', hours: '11:00 AM – 11:00 PM' },
    { days: 'Sunday', hours: '11:00 AM – 9:00 PM' },
  ],
  es: [
    { days: 'Lun – Jue', hours: '11:00 AM – 10:00 PM' },
    { days: 'Vie – Sáb', hours: '11:00 AM – 11:00 PM' },
    { days: 'Domingo', hours: '11:00 AM – 9:00 PM' },
  ],
};

function getAustinOpenStatus(language: Language): { isOpen: boolean; label: string } {
  const copy = UI_COPY[language];
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chicago',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const minutesNow = hour * 60 + minute;

    const openMinutes = 11 * 60;
    let closeHour = 22;
    let closeLabel = '10:00 PM';
    if (weekday === 'Fri' || weekday === 'Sat') {
      closeHour = 23;
      closeLabel = '11:00 PM';
    } else if (weekday === 'Sun') {
      closeHour = 21;
      closeLabel = '9:00 PM';
    }
    const closeMinutes = closeHour * 60;

    if (minutesNow >= openMinutes && minutesNow < closeMinutes) {
      return { isOpen: true, label: `${copy.openNowPrefix} ${closeLabel}` };
    }
    return { isOpen: false, label: copy.closedPrefix };
  } catch {
    return { isOpen: true, label: copy.openDailyFallback };
  }
}

export function LocationFooter({ language }: { language: Language }) {
  const copy = UI_COPY[language];
  const status = getAustinOpenStatus(language);
  const schedule = HOURS_SCHEDULE[language];

  return (
    <>
      {/* Location, Opening Hours & One-Tap Actions */}
      <section
        id="location"
        className="bg-[#F7F5F0] text-neutral-950 py-12 sm:py-16 border-t border-black/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-black/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Address & One-Tap Actions */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
                  {copy.locationKicker}
                </p>
                <span className="text-neutral-300" aria-hidden="true">·</span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide ${
                    status.isOpen ? 'text-emerald-700' : 'text-neutral-700'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{status.label}</span>
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-neutral-950 leading-none">
                {copy.locationTitle}
              </h2>

              <div className="flex items-start gap-2.5 text-neutral-700">
                <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-neutral-950 text-base sm:text-lg">
                    {RESTAURANT_INFO.address}
                  </p>
                  <p className="text-sm text-neutral-600 mt-0.5">
                    {copy.locationNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-[#0B0B0B] hover:bg-neutral-800 text-white font-display text-sm sm:text-base font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors min-h-[44px]"
                >
                  <Phone className="w-4 h-4 text-[#F5B81D] shrink-0" aria-hidden="true" />
                  <span>
                    {copy.callPrefix} {RESTAURANT_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={RESTAURANT_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B81D] hover:bg-[#eab015] text-[#0B0B0B] font-display text-sm sm:text-base font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors min-h-[44px]"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{copy.directionsBtn}</span>
                </a>
              </div>
            </div>

            {/* Right Opening Hours Card */}
            <div className="lg:col-span-5 bg-[#FAF9F6] rounded-xl border border-black/8 p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold uppercase tracking-wide text-neutral-950 mb-4">
                {copy.hoursTitle}
              </h3>
              <dl className="divide-y divide-black/8 text-sm">
                {schedule.map((row) => (
                  <div
                    key={row.days}
                    className="py-2.5 flex items-center justify-between gap-4"
                  >
                    <dt className="font-medium text-neutral-700">{row.days}</dt>
                    <dd className="font-semibold text-neutral-950 tabular-nums">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Dark Footer */}
      <footer className="bg-[#0B0B0B] text-neutral-400 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            <div>
              <p className="font-display text-xl font-bold uppercase tracking-wide text-white">
                IRON SKILLET <span className="text-[#F5B81D]">BURGERS</span>
              </p>
              <p className="text-xs text-neutral-400 mt-1.5">
                {RESTAURANT_INFO.address} · Est. 2018
              </p>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href="#menu" className="hover:text-[#F5B81D] transition-colors">
                {copy.navMenu}
              </a>
              <a href="#combos" className="hover:text-[#F5B81D] transition-colors">
                {copy.navCombos}
              </a>
              <a href="#location" className="hover:text-[#F5B81D] transition-colors">
                {copy.navLocation}
              </a>
              <a href={RESTAURANT_INFO.phoneHref} className="hover:text-[#F5B81D] transition-colors">
                {copy.callCounter}
              </a>
            </div>

            <div className="md:text-right text-xs text-neutral-500 tabular-nums">
              <p>
                {language === 'es'
                  ? 'Lun–Jue 11a–10p · Vie–Sáb 11a–11p · Dom 11a–9p'
                  : 'Mon–Thu 11a–10p · Fri–Sat 11a–11p · Sun 11a–9p'}
              </p>
              <p className="mt-1">
                © {new Date().getFullYear()} Iron Skillet Burgers.{' '}
                {language === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
