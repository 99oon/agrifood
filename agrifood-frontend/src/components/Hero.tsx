import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { apiService } from '../services/api';
import type { HeroSection } from '../types';

const Hero: React.FC = () => {
  const { language, isRTL } = useLanguage();
  const [heroContent, setHeroContent] = useState<HeroSection | null>(null);
  const [loading, setLoading] = useState(true);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchHeroContent = async () => {
      try {
        const data = await apiService.getHeroSection();
        setHeroContent(data);
      } catch (error) {
        console.error('Failed to fetch hero content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHeroContent();
  }, [language]);

  useEffect(() => {
    // Animation sequence with staggered delays
    const animateElements = () => {
      const elements = [
        { ref: titleRef, delay: 300, direction: isRTL ? 'right' : 'left' },
        { ref: subtitleRef, delay: 500, direction: isRTL ? 'right' : 'left' },
        { ref: buttonsRef, delay: 700, direction: isRTL ? 'right' : 'left' },
        { ref: statsRef, delay: 900, direction: isRTL ? 'right' : 'left' },
        { ref: videoRef, delay: 400, direction: isRTL ? 'left' : 'right' }
      ];

      elements.forEach(({ ref, delay, direction }) => {
        setTimeout(() => {
          if (ref.current) {
            ref.current.style.opacity = '1';
            ref.current.style.transform = 'translateY(0) translateX(0)';
          }
        }, delay);
      });
    };

    // Start animations after content loads
    if (!loading) {
      const timer = setTimeout(animateElements, 200);
      return () => clearTimeout(timer);
    }
  }, [loading, isRTL]);

  if (loading) {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-greenSoft"></div>
      </section>
    );
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 md:pt-24 lg:pt-0">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroContent?.hero_image || "/images/hero-1600.webp"}
          alt="Stunning garden landscape with professional landscaping"
          className="w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        {/* Hero Overlay */}
        <div className="absolute inset-0 hero-overlay"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full">
        <div className="container-custom">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[calc(100vh-120px)] md:min-h-[calc(100vh-100px)] lg:min-h-[calc(100vh-80px)]">
            
            {/* Left Column - Text Content */}
            <div className={`lg:col-span-7 text-white ${isRTL ? 'text-right lg:text-right' : 'text-left'}`}>
              <div className={`space-y-6 ${isRTL ? 'lg:ml-auto' : ''}`}>
                <div 
                  ref={titleRef}
                  className={`opacity-0 transition-all duration-1000 ease-out ${
                    isRTL ? 'transform translate-x-8 translate-y-4' : 'transform -translate-x-8 translate-y-4'
                  }`}
                >
                  <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-shadow leading-tight ${isRTL ? 'font-arabic text-right' : 'uppercase'}`}>
                    {heroContent?.title || 'Modern Agriculture Solutions'}
                  </h1>
                </div>
                
                <div 
                  ref={subtitleRef}
                  className={`opacity-0 transition-all duration-1000 ease-out ${
                    isRTL ? 'transform translate-x-6 translate-y-4' : 'transform -translate-x-6 translate-y-4'
                  }`}
                >
                  <p className={`text-lg leading-relaxed max-w-xl text-cream/90 ${isRTL ? 'font-arabic text-right mx-auto lg:mx-0 lg:ml-auto' : ''}`}>
                    {heroContent?.subtitle || 'Comprehensive agricultural solutions for modern farming'}
                  </p>
                </div>
                
                <div 
                  ref={buttonsRef}
                  className={`opacity-0 transition-all duration-1000 ease-out transform translate-y-6 ${
                    isRTL ? 'translate-x-4' : '-translate-x-4'
                  }`}
                >
                  <div className={`flex flex-col sm:flex-row gap-4 pt-4 ${isRTL ? 'sm:flex-row-reverse lg:justify-end' : ''}`}>
                    <a 
                      href="#contact" 
                      className={`btn-primary transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${isRTL ? 'font-arabic' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('contact')?.scrollIntoView({ 
                          behavior: 'smooth',
                          block: 'start'
                        });
                      }}
                    >
                      {heroContent?.primary_button_text || 'Start Your Farm Project'}
                    </a>
                    <a 
                      href="#projects" 
                      className={`btn-secondary transform transition-all duration-300 hover:scale-105 hover:shadow-xl ${isRTL ? 'font-arabic' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById('projects')?.scrollIntoView({ 
                          behavior: 'smooth',
                          block: 'start'
                        });
                      }}
                    >
                      {heroContent?.secondary_button_text || 'View Our Projects'}
                    </a>
                  </div>
                </div>

                {/* Stats */}
                <div 
                  ref={statsRef}
                  className={`opacity-0 transition-all duration-1000 ease-out transform translate-y-8 ${
                    isRTL ? 'translate-x-3' : '-translate-x-3'
                  }`}
                >
                  <div className={`flex flex-wrap gap-6 lg:gap-8 pt-8 border-t border-white/20 ${isRTL ? 'justify-center lg:justify-end' : 'justify-center lg:justify-start'}`}>
                    <div className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'} transform transition-all duration-500 hover:scale-110`}>
                      <div className="text-2xl font-bold text-greenSoft">{heroContent?.projects_count || '150+'}</div>
                      <div className={`text-sm text-cream/80 ${isRTL ? 'font-arabic' : ''}`}>{heroContent?.projects_label || 'Farm Projects'}</div>
                    </div>
                    <div className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'} transform transition-all duration-500 hover:scale-110`}>
                      <div className="text-2xl font-bold text-greenSoft">{heroContent?.experience_count || '10+'}</div>
                      <div className={`text-sm text-cream/80 ${isRTL ? 'font-arabic' : ''}`}>{heroContent?.experience_label || 'Years Experience'}</div>
                    </div>
                    <div className={`text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'} transform transition-all duration-500 hover:scale-110`}>
                      <div className="text-2xl font-bold text-greenSoft">{heroContent?.success_count || '95%'}</div>
                      <div className={`text-sm text-cream/80 ${isRTL ? 'font-arabic' : ''}`}>{heroContent?.success_label || 'Success Rate'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Column - Video Card */}
            <div className="lg:col-span-5">
              <div 
                ref={videoRef}
                className={`opacity-0 transition-all duration-1200 ease-out transform translate-y-8 ${
                  isRTL ? '-translate-x-8' : 'translate-x-8'
                }`}
              >
                <div className={`glass-card p-2 max-w-md mx-auto ${isRTL ? 'lg:mr-auto' : 'lg:ml-auto'} overflow-hidden h-[450px] border border-white/20 backdrop-blur-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}>
                  <video
                    className="w-full h-full object-cover rounded-lg transition-all duration-300"
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source src={heroContent?.intro_video || "/intro.mp4"} type="video/mp4" />
                  </video>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;