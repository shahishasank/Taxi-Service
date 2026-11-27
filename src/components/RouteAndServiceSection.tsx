import { SERVICE_PILLARS, BUSINESS_CONFIG } from '../config/taxiData';

export function RouteAndServiceSection() {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              Built for smooth Terai-to-Delhi highway travel
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our route runs along {BUSINESS_CONFIG.highwayCorridor}, connecting families, students,
              and business travelers between Uttarakhand and Delhi NCR without bus transfers.
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold text-slate-800">Primary Pickup Corridor</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Tanakpur · Banbasa · Chakarpur · Khatima · Majhola · Nanakmatta Sahib · Sitarganj ·
                Kichha · Rudrapur
              </p>

              <p className="mt-4 text-xs font-semibold text-slate-800">Delhi NCR Drop Coverage</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                IGI Airport Terminal 1, 2 &amp; 3 · New Delhi &amp; Old Delhi Railway Stations ·
                Anand Vihar ISBT · Noida · Ghaziabad · Gurugram
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
            {SERVICE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="py-5 first:pt-2 last:pb-2 sm:py-6">
                <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                  <span className="mr-2 font-mono text-sm font-semibold text-amber-700 tabular-nums">
                    {pillar.number}.
                  </span>
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
