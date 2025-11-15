import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { t, isRTL } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: t('nav.home'), href: '#home' },
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.services'), href: '#services' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.training'), href: '#training' },
    { name: t('nav.contact'), href: '#contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-elev' 
          : 'bg-transparent'
      }`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <nav className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Brand */}
          <div className={`flex items-center ${isRTL ? 'flex-row-reverse justify-start' : 'justify-start'}`}>
            <img 
              src="/logo.png" 
              alt="AgriFood Logo" 
              className={`h-14 w-auto ${isRTL ? 'ml-3 order-2' : 'mr-3 order-1'}`}
            />
            <div className={`${isScrolled ? 'text-greenDeep' : 'text-white'} ${isRTL ? 'text-right order-1 flex-1' : 'text-left order-2 flex-1'}`}>
              <div className={`text-xl font-bold ${isRTL ? 'font-arabic text-right' : ''}`}>AgriFood</div>
              <div className={`text-xs opacity-80 ${isRTL ? 'font-arabic text-right' : ''}`}>Agricultural Business</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className={`hidden lg:flex items-center ${isRTL ? 'space-x-reverse' : ''} space-x-8`}>
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-greenSoft focus-visible:ring-offset-2 rounded-md px-2 py-1 ${
                  isScrolled 
                    ? 'text-greenDeep hover:text-greenSoft' 
                    : 'text-white hover:text-cream'
                } ${isRTL ? 'font-arabic' : ''}`}
              >
                {item.name}
              </a>
            ))}
            <LanguageSwitcher />
          </div>

          {/* Mobile menu button */}
          <div className={`lg:hidden flex items-center ${isRTL ? 'space-x-reverse' : ''} space-x-4`}>
            <LanguageSwitcher />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-md transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-greenSoft focus-visible:ring-offset-2 ${
                isScrolled 
                  ? 'text-greenDeep hover:text-greenSoft' 
                  : 'text-white hover:text-cream'
              }`}
              aria-label="Toggle mobile menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200/20" role="navigation">
            <div className="space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`block font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-greenSoft focus-visible:ring-offset-2 rounded-md px-2 py-1 ${
                    isScrolled 
                      ? 'text-greenDeep hover:text-greenSoft' 
                      : 'text-white hover:text-cream'
                  } ${isRTL ? 'font-arabic text-right' : ''}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;