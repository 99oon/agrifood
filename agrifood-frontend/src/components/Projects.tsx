import { useEffect, useState, useRef } from 'react';
import { MapPin, Calendar, ArrowUpRight } from 'lucide-react';
import { apiService } from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';
import MediaPlayer from './MediaPlayer';
import type { Project } from '../types';

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isMediaPlayerOpen, setIsMediaPlayerOpen] = useState(false);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const { t, isRTL, language } = useLanguage();

  useEffect(() => {
    console.log(`Loading projects in language: ${language}`);
    apiService.getProjects()
      .then(setProjects)
      .catch(console.error);
  }, [language]);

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
  }, [projects]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsMediaPlayerOpen(true);
  };

  const closeMediaPlayer = () => {
    setIsMediaPlayerOpen(false);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="section-padding bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right lg:text-center' : ''}`}>
          <div className="opacity-0 translate-y-10 transition-all duration-700" 
               ref={headerRef}>
            <h2 className={`text-4xl md:text-5xl font-semibold text-greenDeep mb-6 ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>{t('projects.title')}</h2>
            <p className={`text-lg leading-relaxed text-mutedGray max-w-3xl mx-auto ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
              {t('projects.subtitle')}
            </p>
          </div>
        </div>

        {/* Projects Grid - Like Services Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={el => cardsRef.current[index] = el}
              className="group relative overflow-hidden rounded-lg bg-white shadow-elev hover:shadow-2xl transition-all duration-700 cursor-pointer opacity-0 translate-y-10"
              onClick={() => handleProjectClick(project)}
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                {project.featured_image ? (
                  <img
                    src={project.featured_image}
                    alt={`${project.title} - Agricultural project`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : project.video ? (
                  <video
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src={project.video} type="video/mp4" />
                  </video>
                ) : project.images && project.images.length > 0 ? (
                  <img
                    src={project.images[0].image}
                    alt={`${project.title} - Agricultural project`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-greenSoft to-greenDeep flex items-center justify-center">
                    <span className="text-white text-lg font-semibold">{project.title}</span>
                  </div>
                )}
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-dark opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                
                {/* Project Info Badges */}
                <div className={`absolute top-4 ${isRTL ? 'right-4 left-4' : 'left-4 right-4'}`}>
                  <div className={`flex flex-wrap gap-2 ${isRTL ? 'justify-end' : ''}`}>
                    {project.location && (
                      <div className={`bg-white/20 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-white flex items-center ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}>
                        <MapPin className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                        {project.location}
                      </div>
                    )}
                    {project.completion_date && (
                      <div className={`bg-white/20 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-white flex items-center ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}>
                        <Calendar className={`w-3 h-3 ${isRTL ? 'ml-1' : 'mr-1'}`} />
                        {new Date(project.completion_date).getFullYear()}
                      </div>
                    )}
                    {project.category && (
                      <div className={`bg-greenSoft/80 backdrop-blur-sm rounded-md px-2 py-1 text-xs text-white ${isRTL ? 'font-arabic' : ''}`}>
                        {project.category}
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow Icon */}
                <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'}`}>
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-greenSoft group-hover:scale-110 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className={`text-xl font-semibold mb-2 group-hover:text-greenSoft transition-colors duration-300 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {project.title}
                </h3>
                <p className={`text-base leading-relaxed text-cream/90 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {project.description}
                </p>
              </div>

              {/* Hover Link Overlay */}
              <div className="absolute inset-0 z-10 cursor-pointer">
                <span className="sr-only">{t('projects.viewDetails')} {project.title}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Media Player Modal */}
        <MediaPlayer
          isOpen={isMediaPlayerOpen}
          onClose={closeMediaPlayer}
          item={selectedProject}
          type="project"
        />

      </div>
    </section>
  );
};

export default Projects;