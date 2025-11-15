import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { apiService } from '../services/api';
import PhoneNumber from './PhoneNumber';
import type { FooterContent } from '../types';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { language, isRTL, t } = useLanguage();
  const [footerContent, setFooterContent] = useState<FooterContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFooterContent = async () => {
      try {
        const data = await apiService.getFooterContent();
        setFooterContent(data);
      } catch (error) {
        console.error('Failed to fetch footer content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterContent();
  }, [language]);

  if (loading) {
    return (
      <footer className="bg-cream text-greenDeep">
        <div className="container-custom py-16">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-greenSoft"></div>
          </div>
        </div>
      </footer>
    );
  }

  const footerLinks = {
    services: [
      { name: footerContent?.service_1_name || t('footer.services.greenhouse'), href: '#services' },
      { name: footerContent?.service_2_name || t('footer.services.development'), href: '#services' },
      { name: footerContent?.service_3_name || t('footer.services.training'), href: '#services' },
      { name: footerContent?.service_4_name || t('footer.services.consulting'), href: '#services' },
    ],
    company: [
      { name: t('nav.about'), href: '#about' },
      { name: t('footer.company.process'), href: '#process' },
      { name: t('nav.projects'), href: '#projects' },
      { name: t('nav.training'), href: '#training' },
      { name: t('nav.contact'), href: '#contact' },
    ],
    contact: [
      {
        icon: <Phone className="w-4 h-4" />,
        text: footerContent?.phone || t('footer.contact.phone'),
        href: `tel:${footerContent?.phone?.replace(/\s/g, '') || '+249916431958'}`
      },
      {
        icon: <Mail className="w-4 h-4" />,
        text: footerContent?.email || t('footer.contact.email'),
        href: `mailto:${footerContent?.email || 'agrifoodaagricultural@gmail.com'}`
      },
      {
        icon: <MapPin className="w-4 h-4" />,
        text: footerContent?.location || t('footer.contact.location'),
        href: '#'
      },
    ],
    social: [
      {
        name: t('footer.social.facebook'),
        icon: <Facebook className="w-5 h-5" />,
        href: footerContent?.facebook_url || null,
      },
      {
        name: t('footer.social.instagram'),
        icon: <Instagram className="w-5 h-5" />,
        href: footerContent?.instagram_url || null,
      },
      {
        name: t('footer.social.twitter'),
        icon: <Twitter className="w-5 h-5" />,
        href: footerContent?.twitter_url || null,
      },
    ].filter(social => social.href && social.href !== null)
  };

  return (
    <footer className="bg-cream text-greenDeep" id="contact" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="space-y-4">
                <div className={`flex items-center ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                  <img src="/logo.png" alt="AgriFood Logo" className={`h-12 w-auto ${isRTL ? 'ml-3 order-2' : 'mr-3 order-1'}`} />
                  <div className={`${isRTL ? 'text-right order-1 flex-1' : 'text-left order-2 flex-1'}`}>
                    <div className={`text-xl font-bold text-greenDeep ${isRTL ? 'font-arabic text-right' : ''}`}>{footerContent?.brand_name || t('footer.brand.name')}</div>
                    <div className={`text-sm text-mutedGray ${isRTL ? 'font-arabic text-right' : ''}`}>{footerContent?.brand_tagline || t('footer.brand.tagline')}</div>
                  </div>
                </div>
                <p className={`text-base leading-relaxed text-mutedGray max-w-xs ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {footerContent?.brand_description || t('footer.brand.description')}
                </p>
                
                {/* Social Links */}
                <div className={`flex pt-2 ${isRTL ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  {footerLinks.social.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      className="w-10 h-10 bg-greenSoft text-white rounded-full flex items-center justify-center hover:bg-greenDeep transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-greenSoft focus:ring-offset-2 focus:ring-offset-cream"
                      aria-label={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h3 className={`text-lg font-semibold text-greenDeep mb-4 ${isRTL ? 'font-arabic text-right' : ''}`}>
                {footerContent?.services_title || t('footer.headers.services')}
              </h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className={`text-base text-mutedGray hover:text-greenDeep transition-colors duration-200 focus:outline-none focus:text-greenDeep ${isRTL ? 'font-arabic text-right block' : ''}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h3 className={`text-lg font-semibold text-greenDeep mb-4 ${isRTL ? 'font-arabic text-right' : ''}`}>
                {footerContent?.company_title || t('footer.headers.company')}
              </h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className={`text-base text-mutedGray hover:text-greenDeep transition-colors duration-200 focus:outline-none focus:text-greenDeep ${isRTL ? 'font-arabic text-right block' : ''}`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className={`text-lg font-semibold text-greenDeep mb-4 ${isRTL ? 'font-arabic text-right' : ''}`}>
                {footerContent?.contact_title || t('footer.headers.contact')}
              </h3>
              <ul className="space-y-3">
                {footerLinks.contact.map((contact, index) => (
                  <li key={index}>
                    <a
                      href={contact.href}
                      className={`flex items-start text-base text-mutedGray hover:text-greenDeep transition-colors duration-200 focus:outline-none focus:text-greenDeep group ${
                        isRTL 
                          ? 'flex-row-reverse justify-end space-x-reverse space-x-3' 
                          : 'justify-start space-x-3'
                      }`}
                    >
                      <span className={`text-greenSoft group-hover:text-greenDeep transition-colors duration-200 mt-0.5 flex-shrink-0 ${
                        isRTL ? 'ml-3 order-2' : 'mr-3 order-1'
                      }`}>
                        {contact.icon}
                      </span>
                      <span className={`${isRTL ? 'text-right order-1 flex-1' : 'text-left order-2 flex-1'}`}>
                        {contact.text.includes('+') || contact.text.match(/\d/) ? (
                          <PhoneNumber 
                            number={contact.text} 
                            className={`leading-relaxed ${isRTL ? 'text-right' : ''}`}
                            isRTL={isRTL} 
                          />
                        ) : (
                          <span className={`leading-relaxed ${isRTL ? 'font-arabic text-right' : ''}`}>{contact.text}</span>
                        )}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-mutedGray/20">
          <div className={`flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <div className={`text-sm text-mutedGray ${isRTL ? 'font-arabic text-right' : ''}`}>
              © {currentYear} {footerContent?.copyright_text || t('footer.copyright.text')}
            </div>
            
            <div className={`flex ${isRTL ? 'space-x-reverse space-x-6' : 'space-x-6'} text-sm`}>
              <a
                href="#"
                className={`text-mutedGray hover:text-greenDeep transition-colors duration-200 focus:outline-none focus:text-greenDeep ${isRTL ? 'font-arabic' : ''}`}
              >
                {footerContent?.privacy_policy_text || t('footer.legal.privacy')}
              </a>
              <a
                href="#"
                className={`text-mutedGray hover:text-greenDeep transition-colors duration-200 focus:outline-none focus:text-greenDeep ${isRTL ? 'font-arabic' : ''}`}
              >
                {footerContent?.terms_of_service_text || t('footer.legal.terms')}
              </a>
              <a
                href="#"
                className={`text-mutedGray hover:text-greenDeep transition-colors duration-200 focus:outline-none focus:text-greenDeep ${isRTL ? 'font-arabic' : ''}`}
              >
                {footerContent?.cookie_policy_text || t('footer.legal.cookies')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;