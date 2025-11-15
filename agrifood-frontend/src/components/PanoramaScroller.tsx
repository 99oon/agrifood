import React, { useEffect, useRef, useState, useCallback } from 'react';

/**
 * Enhanced PanoramaScroller Component
 * A React component with Tailwind CSS that implements a 360° panoramic background effect
 * where the background image shifts as users scroll through content sections.
 * 
 * Features:
 * - Fixed panoramic background that shifts horizontally with smooth transitions
 * - Interactive section indicator dots that change background perspective
 * - Smooth scroll behavior with easing animations
 * - Fully responsive and mobile-friendly design
 * - Accessible navigation with keyboard support
 * - Performance optimized with RAF and proper event listeners
 * - Modern React hooks (useState, useEffect, useRef, useCallback)
 */

interface Section {
  id: string;
  title: string;
  content: string;
  bgPosition: number; // Specific background position for this section (0-100)
}

const sections: Section[] = [
  {
    id: 'innovation',
    title: 'Agricultural Innovation',
    content: 'Pioneering sustainable farming solutions through advanced greenhouse technologies and precision agriculture. Our state-of-the-art greenhouses represent the future of farming.',
    bgPosition: 0
  },
  {
    id: 'technology',
    title: 'Smart Technology',
    content: 'Implementing IoT sensors, automated climate control, and data-driven decision making for optimal crop yields. Technology meets nature for superior results.',
    bgPosition: 25
  },
  {
    id: 'sustainability',
    title: 'Environmental Sustainability',
    content: 'Reducing water consumption by 90% and minimizing carbon footprint through renewable energy integration. Building a sustainable future for agriculture.',
    bgPosition: 50
  },
  {
    id: 'quality',
    title: 'Premium Quality',
    content: 'Producing pesticide-free, nutrient-rich crops year-round with consistent quality standards. Excellence in every harvest.',
    bgPosition: 75
  },
  {
    id: 'future',
    title: 'Future of Farming',
    content: 'Leading the agricultural revolution with scalable solutions for food security and climate resilience. Join us in shaping tomorrow\'s agriculture.',
    bgPosition: 100
  }
];

// Utility: Clamp number between min and max
const clamp = (value: number, min: number, max: number): number => 
  Math.max(min, Math.min(max, value));

// Enhanced easing functions for smooth transitions
const easeOutCubic = (t: number): number => 
  1 - Math.pow(1 - t, 3);

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;

// Linear interpolation for smooth transitions
const lerp = (start: number, end: number, factor: number): number =>
  start + (end - start) * factor;

export default function PanoramaScroller() {
  const [currentSection, setCurrentSection] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bgPosition, setBgPosition] = useState(0);
  const [targetBgPosition, setTargetBgPosition] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>();
  const animationRef = useRef<number>();
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const scrollTimeoutRef = useRef<number>();

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Smooth background position animation
  const animateBackground = useCallback(() => {
    const animate = () => {
      setBgPosition(prev => {
        const diff = targetBgPosition - prev;
        if (Math.abs(diff) < 0.1) {
          return targetBgPosition;
        }
        return prev + diff * 0.1; // Smooth interpolation
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
  }, [targetBgPosition]);

  // Enhanced scroll handling with improved performance
  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      setIsScrolling(true);
      
      // Clear existing timeout
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;
        
        // Calculate overall scroll progress (0 to 1)
        const maxScroll = docHeight - windowHeight;
        const progress = maxScroll > 0 ? clamp(scrollTop / maxScroll, 0, 1) : 0;
        setScrollProgress(progress);

        // Determine current section based on scroll position with improved accuracy
        let newCurrentSection = 0;
        let minDistance = Infinity;
        
        sectionsRef.current.forEach((section, index) => {
          if (!section) return;
          const rect = section.getBoundingClientRect();
          const sectionCenter = rect.top + rect.height / 2;
          const viewportCenter = windowHeight / 2;
          const distance = Math.abs(sectionCenter - viewportCenter);
          
          if (distance < minDistance) {
            minDistance = distance;
            newCurrentSection = index;
          }
        });
        
        if (newCurrentSection !== currentSection) {
          setCurrentSection(newCurrentSection);
          // Set target background position based on current section
          setTargetBgPosition(sections[newCurrentSection].bgPosition);
        }

        // Set timeout to detect scroll end
        scrollTimeoutRef.current = setTimeout(() => {
          setIsScrolling(false);
        }, 150);
      });
    };

    // Initial call
    handleScroll();

    // Add scroll listener with improved performance
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, [currentSection]);

  // Start background animation
  useEffect(() => {
    animateBackground();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animateBackground]);

  // Enhanced scroll to specific section with immediate background change
  const scrollToSection = useCallback((index: number) => {
    const section = sectionsRef.current[index];
    if (section && index >= 0 && index < sections.length) {
      // Immediately update background position for instant feedback
      setCurrentSection(index);
      setTargetBgPosition(sections[index].bgPosition);
      
      // Calculate precise scroll position
      const offsetTop = section.offsetTop;
      const windowHeight = window.innerHeight;
      const sectionHeight = section.offsetHeight;
      const scrollTo = offsetTop - (windowHeight - sectionHeight) / 2;
      
      window.scrollTo({
        top: Math.max(0, scrollTo),
        behavior: 'smooth'
      });
    }
  }, []);

  // Scroll to top with background reset
  const scrollToTop = useCallback(() => {
    setCurrentSection(0);
    setTargetBgPosition(sections[0].bgPosition);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return; // Don't interfere with form inputs
      }
      
      switch (e.key) {
        case 'ArrowUp':
        case 'k':
          e.preventDefault();
          if (currentSection > 0) {
            scrollToSection(currentSection - 1);
          }
          break;
        case 'ArrowDown':
        case 'j':
          e.preventDefault();
          if (currentSection < sections.length - 1) {
            scrollToSection(currentSection + 1);
          }
          break;
        case 'Home':
          e.preventDefault();
          scrollToTop();
          break;
        case 'End':
          e.preventDefault();
          scrollToSection(sections.length - 1);
          break;
        default:
          // Number keys 1-5 for direct section navigation
          const num = parseInt(e.key);
          if (num >= 1 && num <= sections.length) {
            e.preventDefault();
            scrollToSection(num - 1);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, scrollToSection, scrollToTop]);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Fixed Panoramic Background */}
      <div
        className="fixed inset-0 -z-10 transition-all duration-500 ease-out"
        style={{
          backgroundImage: 'url(/back2.jpg)',
          backgroundSize: isMobile ? '300% auto' : 'cover',
          backgroundPosition: `${bgPosition}% center`,
          backgroundRepeat: 'no-repeat',
          willChange: 'background-position',
        }}
        aria-hidden="true"
      />

      {/* Dynamic overlay that changes with scrolling */}
      <div
        className="fixed inset-0 -z-10 transition-all duration-500"
        style={{
          background: `linear-gradient(
            to bottom,
            rgba(0, 0, 0, ${0.4 + scrollProgress * 0.2}) 0%,
            rgba(0, 0, 0, ${0.2 + scrollProgress * 0.1}) 50%,
            rgba(0, 0, 0, ${0.4 + scrollProgress * 0.2}) 100%
          )`,
        }}
        aria-hidden="true"
      />

      {/* Loading indicator */}
      {isScrolling && (
        <div className="fixed top-1 left-1/2 -translate-x-1/2 z-50 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-xs text-white font-medium">
          Navigating...
        </div>
      )}

      {/* Content Sections */}
      <main className="relative z-10">
        {sections.map((section, index) => (
          <section
            key={section.id}
            ref={(el) => (sectionsRef.current[index] = el)}
            id={section.id}
            className={`flex min-h-screen items-center justify-center px-4 py-16 sm:px-6 sm:py-20 lg:px-12 ${
              isMobile ? 'min-h-[80vh]' : 'min-h-screen'
            }`}
          >
            <div
              className={`max-w-4xl transform transition-all duration-700 ${
                currentSection === index
                  ? 'translate-y-0 opacity-100 scale-100'
                  : 'translate-y-10 opacity-70 scale-95'
              }`}
            >
              <div className={`rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl ${
                isMobile ? 'p-6 sm:p-8' : 'p-8 sm:p-12'
              }`}>
                <div className="flex items-start gap-4 mb-6">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold ${
                    isMobile ? 'w-10 h-10 text-sm' : 'w-12 h-12'
                  }`}>
                    {index + 1}
                  </div>
                  <h2 className={`font-bold text-white leading-tight ${
                    isMobile ? 'text-2xl sm:text-3xl' : 'text-4xl sm:text-5xl lg:text-6xl'
                  }`}>
                    {section.title}
                  </h2>
                </div>
                
                <p className={`leading-relaxed text-white/90 mb-8 ${
                  isMobile ? 'text-base sm:text-lg' : 'text-lg sm:text-xl lg:text-2xl'
                }`}>
                  {section.content}
                </p>
                
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className={`bg-gradient-to-r from-green-400 to-blue-500 rounded-full ${
                      currentSection === index ? 'h-1 w-24' : 'h-1 w-16'
                    } transition-all duration-300`} />
                    <span className="text-sm text-white/70 font-medium">
                      Section {index + 1} of {sections.length}
                    </span>
                  </div>
                  
                  {!isMobile && (
                    <div className="flex gap-2">
                      {index > 0 && (
                        <button
                          onClick={() => scrollToSection(index - 1)}
                          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all duration-300"
                          aria-label="Previous section"
                        >
                          Previous
                        </button>
                      )}
                      {index < sections.length - 1 && (
                        <button
                          onClick={() => scrollToSection(index + 1)}
                          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-all duration-300"
                          aria-label="Next section"
                        >
                          Next
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* Navigation Dots */}
      <nav
        className={`fixed z-50 ${
          isMobile 
            ? 'bottom-6 left-1/2 -translate-x-1/2'
            : 'right-6 top-1/2 -translate-y-1/2 sm:right-8 lg:right-12'
        }`}
        aria-label="Section navigation"
      >
        <ul className={`flex items-center ${isMobile ? 'flex-row gap-3' : 'flex-col gap-4'}`}>
          {sections.map((section, index) => {
            const isActive = currentSection === index;
            return (
              <li key={section.id}>
                <button
                  onClick={() => scrollToSection(index)}
                  aria-label={`Navigate to ${section.title} (${index + 1} of ${sections.length})`}
                  aria-current={isActive ? 'true' : 'false'}
                  className={`group relative rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent ${
                    isMobile 
                      ? `h-3 w-3 ${isActive ? 'scale-125 bg-white shadow-lg shadow-white/50' : 'scale-100 bg-white/40 hover:bg-white/70 hover:scale-110'}`
                      : `h-4 w-4 ${isActive ? 'scale-125 bg-white shadow-lg shadow-white/50' : 'scale-100 bg-white/40 hover:bg-white/70 hover:scale-110'}`
                  }`}
                >
                  <span className="sr-only">{section.title}</span>
                  
                  {/* Enhanced tooltip for desktop */}
                  {!isMobile && (
                    <span className="absolute right-full mr-4 whitespace-nowrap rounded-lg bg-white/90 backdrop-blur-sm px-3 py-2 text-sm font-medium text-gray-900 opacity-0 transition-all duration-300 group-hover:opacity-100 group-focus:opacity-100 pointer-events-none shadow-lg">
                      <span className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                          {index + 1}
                        </span>
                        {section.title}
                      </span>
                      {/* Tooltip arrow */}
                      <span className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-white/90"></span>
                    </span>
                  )}
                  
                  {/* Progress ring for active dot */}
                  {isActive && (
                    <span 
                      className="absolute inset-0 rounded-full border-2 border-white/50"
                      style={{
                        background: `conic-gradient(from 0deg, transparent ${scrollProgress * 100}%, rgba(255,255,255,0.2) ${scrollProgress * 100}%)`
                      }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        
        {/* Mobile navigation helper */}
        {isMobile && (
          <div className="mt-2 text-center">
            <span className="text-xs text-white/70 font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
              {currentSection + 1} / {sections.length}
            </span>
          </div>
        )}
      </nav>

      {/* Scroll Progress Indicator */}
      <div
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-gradient-to-r from-green-400 via-blue-500 to-purple-500 origin-left transition-transform duration-300"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      {/* Scroll to Top Button */}
      {scrollProgress > 0.1 && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className={`fixed z-50 rounded-full bg-white/20 backdrop-blur-md shadow-lg ring-1 ring-white/30 transition-all duration-300 hover:bg-white/30 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent ${
            isMobile 
              ? 'bottom-20 right-4 p-3' 
              : 'bottom-8 right-6 p-4 sm:bottom-10 sm:right-8 lg:right-12'
          }`}
        >
          <svg
            className={`text-white ${isMobile ? 'h-5 w-5' : 'h-6 w-6'}`}
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}

      {/* Keyboard Navigation Hint - Desktop Only */}
      {!isMobile && (
        <div className="fixed bottom-8 left-6 z-40 sm:left-8 lg:left-12">
          <div className="rounded-lg bg-white/10 backdrop-blur-md px-4 py-2 text-sm text-white/70 border border-white/20 shadow-lg">
            <div className="flex items-center gap-2 mb-1">
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs font-semibold">↑</kbd>
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs font-semibold">↓</kbd>
              <span className="text-xs">Navigate sections</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="rounded bg-white/20 px-2 py-1 text-xs font-semibold">1-5</kbd>
              <span className="text-xs">Jump to section</span>
            </div>
          </div>
        </div>
      )}

      {/* Mobile swipe hint */}
      {isMobile && scrollProgress < 0.1 && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 animate-bounce">
          <div className="rounded-lg bg-white/10 backdrop-blur-md px-4 py-2 text-sm text-white/70 border border-white/20 shadow-lg">
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              Scroll to explore
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
