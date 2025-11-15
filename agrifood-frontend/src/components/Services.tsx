import { useEffect, useState, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { apiService } from '../services/api';
import MediaPlayer from './MediaPlayer';
import type { Service } from '../types';
import { ArrowUpRight } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isMediaPlayerOpen, setIsMediaPlayerOpen] = useState(false);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const { t, isRTL, language } = useLanguage();

  useEffect(() => {
    console.log(`Loading services in language: ${language}`);
    apiService.getServices()
      .then((data) => {
        console.log('Services loaded:', data);
        setServices(data);
      })
      .catch((error) => {
        console.error('Error loading services:', error);
      });
  }, [language]);

  // Animation effect similar to Projects section
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    
    const handleIntersection = (entries: IntersectionObserverEntry[], delay = 0) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.remove('opacity-0', 'translate-y-10');
            entry.target.classList.add('opacity-100', 'translate-y-0');
          }, delay);
        } else {
          entry.target.classList.add('opacity-0', 'translate-y-10');
          entry.target.classList.remove('opacity-100', 'translate-y-0');
        }
      });
    };

    // Header animation
    if (headerRef.current) {
      const observer = new IntersectionObserver((entries) => handleIntersection(entries, 0), {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });
      observer.observe(headerRef.current);
      observers.push(observer);
    }
    
    cardsRef.current.forEach((card, index) => {
      if (card) {
        const observer = new IntersectionObserver((entries) => handleIntersection(entries, 200 + (index * 100)), {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        });
        observer.observe(card);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, [services]);

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsMediaPlayerOpen(true);
  };

  const closeMediaPlayer = () => {
    setIsMediaPlayerOpen(false);
    setSelectedService(null);
  };

  return (
    <section id="services" className="section-padding bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right lg:text-center' : ''}`}>
          <div className="opacity-0 translate-y-10 transition-all duration-700" 
               ref={headerRef}>
            <h2 className={`text-4xl font-semibold text-greenDeep mb-6 ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
              {t('services.title')}
            </h2>
            <p className={`text-lg leading-relaxed text-mutedGray max-w-2xl mx-auto ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
              {t('services.subtitle')}
            </p>
          </div>
        </div>

        {/* Debug Info */}
        {services.length === 0 && (
          <div className="text-center py-8">
            <p className="text-mutedGray">Loading services from admin panel...</p>
            <p className="text-sm text-mutedGray mt-2">
              API URL: {import.meta.env.VITE_API_URL || 'http://localhost:8000/api'}
            </p>
          </div>
        )}

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              ref={el => cardsRef.current[index] = el}
              className="group relative overflow-hidden rounded-lg shadow-elev hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer opacity-0 translate-y-10"
              onClick={() => handleServiceClick(service)}
            >
              {/* Service Image */}
              <div className="relative h-64 overflow-hidden">
                {service.featured_image ? (
                  <img
                    src={service.featured_image}
                    alt={`${service.title} - Agricultural service`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : service.images && service.images.length > 0 ? (
                  <img
                    src={service.images[0].image}
                    alt={`${service.title} - Agricultural service`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : service.featured_video ? (
                  <video
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={service.featured_video} type="video/mp4" />
                  </video>
                ) : service.videos && service.videos.length > 0 ? (
                  <video
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={service.videos[0].video} type="video/mp4" />
                  </video>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-greenSoft to-greenDeep flex items-center justify-center">
                    <span className="text-white text-lg font-semibold">{service.title}</span>
                  </div>
                )}
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-dark opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Service Info Badges */}
                <div className="absolute top-4 left-4 right-4">
                  <div className="flex flex-wrap gap-2">
                    {service.icon && (
                      <div className="bg-white/20 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-white">
                        {service.icon}
                      </div>
                    )}
                    <div className="bg-greenSoft/80 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-white">
                      {t('services.category')}
                    </div>
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-greenSoft group-hover:scale-110 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Service Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className={`text-xl font-semibold mb-2 group-hover:text-greenSoft transition-colors duration-300 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {service.title}
                </h3>
                <p className={`text-base leading-relaxed text-cream/90 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {service.description}
                </p>
              </div>

              {/* Hover Link Overlay */}
              <div className="absolute inset-0 z-10 cursor-pointer">
                <span className="sr-only">{t('services.learnMore')} {service.title}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Media Player Modal */}
        <MediaPlayer
          isOpen={isMediaPlayerOpen}
          onClose={closeMediaPlayer}
          item={selectedService}
          type="service"
        />

      </div>
    </section>
  );
};

export default Services;