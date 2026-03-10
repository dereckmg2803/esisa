import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Instagram, Globe, Search } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { Button } from './ui/button';
import CartSheet from './CartSheet';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const { language, toggleLanguage, t } = useLanguage();
  const location = useLocation();
  const cartCount = getCartCount();

  const navLinks = [
    { to: '/', label: t('home') },
    { to: '/catalogo', label: t('catalog') },
    { to: '/contacto', label: t('contact') },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="glass sticky top-0 z-50 border-b border-white/20" data-testid="header">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2" data-testid="logo-link">
            <div className="flex flex-col">
              <span className="font-syne text-xl md:text-2xl font-bold text-[#006D77]">
                Glenia y Macondo
              </span>
              <span className="font-caveat text-xs md:text-sm text-[#D94E36] -mt-1">
                Libros y artesanía colombiana
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" data-testid="desktop-nav">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-manrope text-sm font-medium transition-colors hover:text-[#D94E36] ${
                  isActive(link.to) ? 'text-[#D94E36] border-b-2 border-[#D94E36]' : 'text-stone-700'
                }`}
                data-testid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-1 text-stone-700 hover:text-[#D94E36] hover:bg-[#D94E36]/10"
              data-testid="language-toggle"
            >
              <Globe className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-semibold uppercase">{language}</span>
            </Button>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-stone-700 hover:text-[#D94E36] transition-colors"
              data-testid="instagram-link"
            >
              <Instagram className="w-5 h-5" />
            </a>

            {/* Cart */}
            <CartSheet>
              <Button
                variant="ghost"
                size="sm"
                className="relative p-2 text-stone-700 hover:text-[#D94E36] hover:bg-[#D94E36]/10"
                data-testid="cart-button"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="cart-badge" data-testid="cart-count">
                    {cartCount}
                  </span>
                )}
              </Button>
            </CartSheet>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-stone-200" data-testid="mobile-nav">
            <div className="flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg font-manrope text-sm font-medium transition-colors ${
                    isActive(link.to) 
                      ? 'bg-[#D94E36]/10 text-[#D94E36]' 
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                  data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
