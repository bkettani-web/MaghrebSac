import React from 'react';
import { Sprout, Trees, Mountain, Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const serviceIcons = [Sprout, Trees, Mountain, Sparkles];

const Services: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-emerald-700 font-semibold tracking-wider uppercase text-xs sm:text-sm">
            {t.services.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
            {t.services.title}
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto mt-3 text-sm sm:text-base">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.services.items.map((service, index) => {
            const Icon = serviceIcons[index] ?? Sprout;
            return (
              <div
                key={index}
                className="group p-6 rounded-2xl border border-slate-200/80 hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-600/10 transition-all duration-300 bg-white"
              >
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-300">
                  <Icon
                    className="text-emerald-700 group-hover:text-white transition-colors duration-300"
                    size={28}
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;