import React, { useEffect, useRef, useState } from 'react';
import { Users, ClipboardCheck, Construction, Sprout } from 'lucide-react';

interface TimelineStep {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ProcessTimeline: React.FC = () => {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const steps: TimelineStep[] = [
    {
      id: 1,
      icon: <Users className="w-8 h-8" />,
      title: 'Farm Consultation',
      description: 'Initial assessment to understand your farming goals, land conditions, and budget.'
    },
    {
      id: 2,
      icon: <ClipboardCheck className="w-8 h-8" />,
      title: 'Planning & Design',
      description: 'Creating detailed farm layouts, greenhouse designs, and irrigation systems.'
    },
    {
      id: 3,
      icon: <Construction className="w-8 h-8" />,
      title: 'Implementation',
      description: 'Professional installation of greenhouse structures, irrigation, and equipment.'
    },
    {
      id: 4,
      icon: <Sprout className="w-8 h-8" />,
      title: 'Training & Support',
      description: 'Comprehensive training on operations, crop management, and ongoing support.'
    }
  ];

  useEffect(() => {
    if (prefersReducedMotion) {
      // Show all steps immediately if user prefers reduced motion
      setVisibleSteps(steps.map(step => step.id));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate steps in sequence
            steps.forEach((step, index) => {
              setTimeout(() => {
                setVisibleSteps(prev => [...new Set([...prev, step.id])]);
              }, index * 200);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} className="section-padding bg-greenDeep text-cream" id="process">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-semibold mb-6">Our Agricultural Process</h2>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto opacity-90">
            From initial consultation to full operation, we guide you through 
            every step of establishing your successful agricultural project.
          </p>
        </div>

        <div className="relative">
          {/* Timeline connector line */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 bg-cream/30"></div>
          
          {/* Steps Grid */}
          <div className="grid md:grid-cols-4 gap-8 md:gap-4">
            {steps.map((step, index) => (
              <div 
                key={step.id}
                className={`relative text-center transition-all duration-500 ${
                  visibleSteps.includes(step.id) || prefersReducedMotion
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`}
              >
                {/* Timeline Node */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-greenSoft rounded-full flex items-center justify-center mx-auto mb-4 relative z-10">
                    {step.icon}
                  </div>
                  <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-cream rounded-full border-4 border-greenDeep hidden md:block"></div>
                  
                  {/* Step Number */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-cream text-greenDeep text-sm font-bold rounded-full flex items-center justify-center">
                    {step.id}
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-base leading-relaxed opacity-90">
                    {step.description}
                  </p>
                </div>

                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div className="md:hidden w-0.5 h-8 bg-cream/30 mx-auto mt-8"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;