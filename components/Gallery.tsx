import React from 'react';
import { Tag, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Gallery: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="realisations" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-emerald-700 font-semibold tracking-wider uppercase text-xs sm:text-sm">
            {t.gallery.eyebrow}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            {t.gallery.title}
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base">
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.gallery.items.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer shadow-md h-72 border border-slate-200"
            >
              <img
                src={item.src}
                alt={`${item.title} - Maghreb Sac`}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex items-center text-xs font-bold px-2.5 py-1 rounded-md bg-emerald-600 text-white shadow-sm">
                      <Tag size={12} className="mr-1.5" /> {item.spec}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-lg sm:text-xl leading-tight mb-1">
                    {item.title}
                  </h3>
                  <div className="flex items-center text-slate-300 text-xs sm:text-sm">
                    <Check size={14} className="mr-1 text-emerald-400" />
                    {item.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;