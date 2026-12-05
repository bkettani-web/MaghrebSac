import React from 'react';
import { Shovel, Layers, Hammer, Scissors } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const stepIcons = [Shovel, Layers, Hammer, Scissors];

const Process: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-emerald-400 font-semibold tracking-wider uppercase text-xs sm:text-sm">
            {t.process.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-4">
            {t.process.title}
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            {t.process.subtitle}
          </p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-700/60 -z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {t.process.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Shovel;
              return (
                <div key={step.id} className="relative flex flex-col items-center text-center z-10">
                  <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center mb-6 shadow-xl shadow-emerald-500/10 group hover:border-emerald-500 transition-colors duration-300 relative">
                    <Icon size={32} className="text-emerald-400" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-sm shadow-md">
                      {step.id}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white">{step.title}</h3>
                  <p className="text-slate-400 text-sm max-w-[220px] leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;