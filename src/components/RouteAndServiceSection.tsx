import { BUSINESS_CONFIG, type Lang } from '../config/taxiData';
import { TRANSLATIONS } from '../config/i18n';

interface RouteAndServiceSectionProps {
  lang: Lang;
}

export function RouteAndServiceSection({ lang }: RouteAndServiceSectionProps) {
  const t = TRANSLATIONS[lang].routeService;
  const corridor =
    lang === 'hi' ? BUSINESS_CONFIG.highwayCorridorHi : BUSINESS_CONFIG.highwayCorridor;

  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
              {t.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {t.descriptionPrefix}
              {corridor}
              {t.descriptionSuffix}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-semibold text-slate-800">{t.pickupCorridorTitle}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {t.pickupCorridorList}
              </p>

              <p className="mt-4 text-xs font-semibold text-slate-800">{t.dropCoverageTitle}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {t.dropCoverageList}
              </p>
            </div>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-7">
            {t.pillars.map((pillar) => (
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
