import React from 'react';
import { Check, TrendingUp, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Subventions: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="aides" className="py-20 bg-emerald-50/60">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <span className="text-emerald-700 font-semibold tracking-wider uppercase text-xs sm:text-sm">
              {t.subventions.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-6">
              {t.subventions.titlePrefix}
              <span className="text-emerald-700">{new Date().getFullYear()}</span>
            </h2>
            <p className="text-slate-600 mb-8 text-base sm:text-lg leading-relaxed">
              {t.subventions.subtitle}
            </p>

            <div className="space-y-4">
              {t.subventions.points.map((point, index) => (
                <div
                  key={index}
                  className="bg-white p-4 sm:p-5 rounded-xl shadow-sm border border-emerald-100 flex gap-4"
                >
                  <div className="mt-1 bg-emerald-100 p-2 rounded-full h-fit shrink-0">
                    <Check size={20} className="text-emerald-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{point.title}</h4>
                    <p className="text-slate-500 text-sm mt-1">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative w-full">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-100 relative z-10">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-slate-100">
                <TrendingUp className="text-emerald-600" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{t.subventions.cardTitle}</h3>
                  <p className="text-xs text-slate-500">{t.subventions.cardSubtitle}</p>
                </div>
              </div>
              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex justify-between items-center gap-4">
                  <span className="text-slate-600">{t.subventions.rows.investment}</span>
                  <span className="font-bold text-slate-900 whitespace-nowrap">
                    {t.subventions.rows.investmentValue}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-4 text-emerald-700 font-medium">
                  <span>{t.subventions.rows.labor}</span>
                  <span className="font-bold whitespace-nowrap">{t.subventions.rows.laborValue}</span>
                </div>
                <div className="flex justify-between items-center gap-4 text-emerald-700 font-medium">
                  <span>{t.subventions.rows.water}</span>
                  <span className="font-bold whitespace-nowrap">{t.subventions.rows.waterValue}</span>
                </div>
                <div className="pt-4 border-t border-slate-100 mt-4">
                  <div className="flex justify-between items-center gap-4">
                    <span className="text-base sm:text-lg font-bold text-slate-800">
                      {t.subventions.roiLabel}
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold text-emerald-700 flex items-center gap-1 whitespace-nowrap">
                      <Sparkles size={18} /> {t.subventions.roiValue}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2 italic">{t.subventions.footnote}</p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute top-10 -right-4 w-full h-full bg-emerald-200/50 rounded-2xl -z-0 blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subventions;