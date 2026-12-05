import React from 'react';
import { ArrowRight, FileSpreadsheet } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface FinalCTAProps {
  onOpenModal: (offerName?: string) => void;
}

const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenModal }) => {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://res.cloudinary.com/diptsoc4h/image/upload/v1796472417/Champ_de_cultures_verdoyantes_%C3%A0_l_horizon_sgxud3.webp"
          alt={t.finalCta.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/80 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/30">
          <FileSpreadsheet size={14} /> {t.finalCta.badge}
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 max-w-3xl mx-auto leading-tight">
          {t.finalCta.title}
        </h2>
        <p className="text-slate-200 text-base md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          {t.finalCta.subtitle}
        </p>
        <button
          type="button"
          onClick={() => onOpenModal(t.finalCta.offerName)}
          className="px-9 py-4 sm:py-5 bg-emerald-600 hover:bg-emerald-500 text-white text-base sm:text-lg font-bold rounded-xl shadow-2xl hover:shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2.5"
        >
          <span>{t.finalCta.button}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default FinalCTA;