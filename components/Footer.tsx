import React from 'react';
import { Layers, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2.5 text-white font-extrabold text-xl mb-4">
              <div className="bg-emerald-600 p-1.5 rounded-lg">
                <Layers className="text-white w-5 h-5" />
              </div>
              <span>Maghreb Sac</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">{t.footer.description}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.navigationTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#avantages" className="hover:text-emerald-400 transition-colors">
                  {t.footer.navigation.benefits}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-emerald-400 transition-colors">
                  {t.footer.navigation.applications}
                </a>
              </li>
              <li>
                <a href="#aides" className="hover:text-emerald-400 transition-colors">
                  {t.footer.navigation.roi}
                </a>
              </li>
              <li>
                <a href="#realisations" className="hover:text-emerald-400 transition-colors">
                  {t.footer.navigation.products}
                </a>
              </li>
              <li>
                <a href="#tarifs" className="hover:text-emerald-400 transition-colors">
                  {t.footer.navigation.pricing}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.rangeTitle}
            </h4>
            <ul className="space-y-2 text-sm">
              {t.footer.rangeItems.map((item, idx) => (
                <li key={idx}>
                  <span className="text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              {t.footer.contactTitle}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-emerald-500 shrink-0" />
                <span>{t.footer.phoneLabel}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-emerald-500 shrink-0" />
                <span>contact@maghrebsac.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-emerald-500 shrink-0 mt-1" />
                <span>{t.footer.shipping}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">
              {t.footer.legal.notice}
            </a>
            <a href="#" className="hover:text-slate-400 transition-colors">
              {t.footer.legal.privacy}
            </a>
            <a href="#" className="hover:text-slate-400 transition-colors">
              {t.footer.legal.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;