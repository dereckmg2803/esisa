import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer-pattern text-white" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <h3 className="font-syne text-2xl md:text-3xl font-bold text-white">
                Glenia y Macondo
              </h3>
              <p className="font-caveat text-lg text-[#E9C46A]">
                Libros y artesanía colombiana
              </p>
            </Link>
            <p className="font-manrope text-sm text-white/80 leading-relaxed max-w-md">
              {t('aboutText')}
            </p>
            
            {/* Social */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D94E36] transition-colors"
                data-testid="footer-instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-syne text-lg font-semibold mb-4 text-[#E9C46A]">
              {t('quickLinks')}
            </h4>
            <ul className="space-y-3">
              <li>
                <Link 
                  to="/" 
                  className="font-manrope text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('home')}
                </Link>
              </li>
              <li>
                <Link 
                  to="/catalogo" 
                  className="font-manrope text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('catalog')}
                </Link>
              </li>
              <li>
                <Link 
                  to="/catalogo?category=ropa" 
                  className="font-manrope text-sm text-white/80 hover:text-white transition-colors"
                >
                  Ropa
                </Link>
              </li>
              <li>
                <Link 
                  to="/catalogo?category=bolsos" 
                  className="font-manrope text-sm text-white/80 hover:text-white transition-colors"
                >
                  Bolsos
                </Link>
              </li>
              <li>
                <Link 
                  to="/catalogo?category=libros" 
                  className="font-manrope text-sm text-white/80 hover:text-white transition-colors"
                >
                  Libros
                </Link>
              </li>
              <li>
                <Link 
                  to="/contacto" 
                  className="font-manrope text-sm text-white/80 hover:text-white transition-colors"
                >
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-syne text-lg font-semibold mb-4 text-[#E9C46A]">
              {t('contactUs')}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-white/80">
                <MapPin className="w-4 h-4 text-[#E9C46A]" />
                <span className="font-manrope text-sm">Australia</span>
              </li>
              <li>
                <a 
                  href="https://wa.me/573233094729" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white/80 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E9C46A]" />
                  <span className="font-manrope text-sm">+57 323 309 4729</span>
                </a>
              </li>
            </ul>

            {/* Colombian expressions */}
            <div className="mt-6 p-4 bg-white/10 rounded-xl">
              <p className="font-caveat text-lg text-[#E9C46A] text-center">
                "¡Eche, qué chimba!"
              </p>
              <p className="font-manrope text-xs text-white/60 text-center mt-1">
                - Expresión costeña colombiana
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-manrope text-sm text-white/60">
              © {new Date().getFullYear()} Glenia y Macondo. {t('rights')}.
            </p>
            <p className="font-manrope text-sm text-white/60 flex items-center gap-1">
              Hecho con <Heart className="w-4 h-4 text-[#D94E36] fill-current" /> desde Colombia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
