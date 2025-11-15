import { useEffect, useState, useRef } from 'react';
import { Target, Eye, Heart } from 'lucide-react';
import { apiService } from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';
import type { CompanyInfo } from '../types';

const About = () => {
  const { t, isRTL } = useLanguage();
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo | null>(null);
  
  const headerRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const valuesHeaderRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    apiService.getCompanyInfo()
      .then(setCompanyInfo)
      .catch(console.error);
  }, []);

  // Scroll animation effects
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const handleIntersection = (entries: IntersectionObserverEntry[], delay = 0) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }, delay);
        } else {
          // Reset animation when scrolling back up
          entry.target.classList.add('opacity-0', 'translate-y-10');
          entry.target.classList.remove('opacity-100', 'translate-y-0');
        }
      });
    };

    const observers: IntersectionObserver[] = [];

    // Header animation
    if (headerRef.current) {
      const observer = new IntersectionObserver((entries) => handleIntersection(entries, 0), observerOptions);
      observer.observe(headerRef.current);
      observers.push(observer);
    }

    // Vision animation
    if (visionRef.current) {
      const observer = new IntersectionObserver((entries) => handleIntersection(entries, 100), observerOptions);
      observer.observe(visionRef.current);
      observers.push(observer);
    }

    // Mission animation
    if (missionRef.current) {
      const observer = new IntersectionObserver((entries) => handleIntersection(entries, 200), observerOptions);
      observer.observe(missionRef.current);
      observers.push(observer);
    }

    // Values header animation
    if (valuesHeaderRef.current) {
      const observer = new IntersectionObserver((entries) => handleIntersection(entries, 300), observerOptions);
      observer.observe(valuesHeaderRef.current);
      observers.push(observer);
    }

    // Values cards animation
    valuesRef.current.forEach((card, index) => {
      if (card) {
        const observer = new IntersectionObserver((entries) => handleIntersection(entries, 400 + (index * 100)), observerOptions);
        observer.observe(card);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, [companyInfo]);

  if (!companyInfo) return null;

  const values = companyInfo.values.split(',').map(v => v.trim());

  return (
    <section id="about" className="section-padding bg-cream" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right lg:text-center' : ''}`}>
          <div 
            ref={headerRef}
            className="opacity-0 translate-y-10 transition-all duration-700"
          >
            <h2 className={`text-4xl md:text-5xl font-semibold text-greenDeep mb-6 ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>{t('about.title')}</h2>
            <p className={`text-lg leading-relaxed text-mutedGray max-w-3xl mx-auto ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
              {t('about.subtitle')}
            </p>
          </div>
        </div>

        {/* Vision, Mission, Values Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Vision */}
          <div 
            ref={visionRef}
            className="glass-card bg-white p-8 shadow-elev hover:shadow-2xl transition-all duration-700 opacity-0 translate-y-10"
          >
            <div className={`mb-6 ${isRTL ? 'text-right' : ''}`}>
              <h3 className={`text-2xl md:text-3xl font-semibold text-greenDeep ${isRTL ? 'font-arabic text-right' : ''}`}>
                {t('about.vision')}
              </h3>
            </div>
            <p className={`text-mutedGray leading-relaxed text-lg ${isRTL ? 'font-arabic text-right' : ''}`}>
              {companyInfo.vision}
            </p>
          </div>

          {/* Mission */}
          <div 
            ref={missionRef}
            className="glass-card bg-white p-8 shadow-elev hover:shadow-2xl transition-all duration-700 opacity-0 translate-y-10"
          >
            <div className={`mb-6 ${isRTL ? 'text-right' : ''}`}>
              <h3 className={`text-2xl md:text-3xl font-semibold text-greenDeep ${isRTL ? 'font-arabic text-right' : ''}`}>
                {t('about.mission')}
              </h3>
            </div>
            <p className={`text-mutedGray leading-relaxed text-lg ${isRTL ? 'font-arabic text-right' : ''}`}>
              {companyInfo.mission}
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className={`text-center mb-8 ${isRTL ? 'text-right lg:text-center' : ''}`}>
          <div 
            ref={valuesHeaderRef}
            className="opacity-0 translate-y-10 transition-all duration-700"
          >
            <h3 className={`text-3xl md:text-4xl font-semibold text-greenDeep mb-2 ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
              {t('about.values')}
            </h3>
            <p className={`text-lg leading-relaxed text-mutedGray ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
              {t('about.values.subtitle')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              ref={el => valuesRef.current[index] = el}
              className="glass-card bg-white p-6 shadow-elev hover:bg-cream hover:scale-105 hover:shadow-2xl transition-all duration-700 opacity-0 translate-y-10"
            >
              <div className={`text-center ${isRTL ? 'text-right lg:text-center' : ''}`}>
                <h4 className={`text-lg md:text-xl font-semibold text-greenDeep mb-4 ${isRTL ? 'font-arabic' : ''}`}>{value}</h4>
                <div className={`w-16 h-1 bg-gradient-to-r from-greenSoft to-greenMid rounded-full ${isRTL ? 'mr-auto lg:mx-auto' : 'mx-auto'}`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
