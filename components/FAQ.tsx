import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const FAQ: React.FC = () => {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-emerald-700 font-semibold tracking-wider uppercase text-xs sm:text-sm flex items-center justify-center gap-1.5 mb-2">
            <HelpCircle size={16} /> {t.faq.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
            {t.faq.title}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">{t.faq.subtitle}</p>
        </div>

        <div className="space-y-4">
          {t.faq.items.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-slate-200/80 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleFaq(index)}
                aria-expanded={openIndex === index}
                className="w-full flex justify-between items-center p-5 sm:p-6 text-left focus:outline-none"
              >
                <span className="font-semibold text-slate-800 text-sm sm:text-base pr-4">
                  {item.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-emerald-600 shrink-0" />
                ) : (
                  <ChevronDown className="text-slate-400 shrink-0" />
                )}
              </button>
              <div
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 sm:p-6 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100 mt-1">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;