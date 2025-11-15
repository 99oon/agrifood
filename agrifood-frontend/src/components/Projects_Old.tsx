import { useEffect, useState, useRef } from 'react';
import { MapPin, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { apiService } from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';
import type { Project } from '../types';

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const headerRef = useRef<HTMLDivElement>(null);
  const { t, isRTL, language } = useLanguage();

  useEffect(() => {
    console.log(`Loading projects in language: ${language}`);
    apiService.getProjects()
      .then(setProjects)
      .catch(console.error);
  }, [language]); // Reload when language changes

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
          // Reset animation when scrolling back up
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
      if (!card) return;
      
      const observer = new IntersectionObserver(
        (entries) => handleIntersection(entries, index * 200),
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
      );
      
      observer.observe(card);
      observers.push(observer);
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
    };
  }, [projects]);

  const displayedProjects = projects;

  const openProject = (index: number) => {
    const project = displayedProjects[index];
    if (!project) return;
    
    const media = getProjectMedia(project);
    const firstMedia = media[0];
    
    const allMedia = getProjectMedia(project);
    
    if (allMedia.length > 0) {
      // Open media gallery in new window/tab
      const newWindow = window.open('', '_blank', 'width=1200,height=800,scrollbars=no,resizable=yes');
      
      if (newWindow) {
        newWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>${project.title} - ${t('gallery.mediaGallery')}</title>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1">
              <style>
                body {
                  margin: 0;
                  padding: 0;
                  background: #000;
                  color: #fff;
                  font-family: Arial, sans-serif;
                  overflow: hidden;
                  height: 100vh;
                  width: 100vw;
                }
                .gallery-container {
                  position: relative;
                  width: 100%;
                  height: 100%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                .media-display {
                  width: 100vw;
                  height: 100vh;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  background: #000;
                  padding: 40px;
                  box-sizing: border-box;
                }
                video {
                  max-width: 100%;
                  max-height: 80%;
                  object-fit: contain;
                  border-radius: 10px;
                  box-shadow: 0 8px 32px rgba(255, 255, 255, 0.1);
                }
                img {
                  max-width: 100%;
                  max-height: 80%;
                  object-fit: contain;
                  border-radius: 10px;
                  box-shadow: 0 8px 32px rgba(255, 255, 255, 0.1);
                }
                .nav-btn {
                  position: absolute;
                  top: 50%;
                  transform: translateY(-50%);
                  background: rgba(255, 255, 255, 0.8);
                  border: none;
                  width: 50px;
                  height: 50px;
                  border-radius: 25px;
                  cursor: pointer;
                  font-size: 24px;
                  color: #333;
                  z-index: 100;
                  transition: all 0.3s ease;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                .nav-btn:hover {
                  background: rgba(255, 255, 255, 1);
                  transform: translateY(-50%) scale(1.1);
                }
                .prev-btn {
                  left: 20px;
                }
                .next-btn {
                  right: 20px;
                }
                .close-btn {
                  position: absolute;
                  top: 20px;
                  right: 20px;
                  background: rgba(255, 255, 255, 0.8);
                  border: none;
                  width: 40px;
                  height: 40px;
                  border-radius: 20px;
                  cursor: pointer;
                  font-size: 20px;
                  color: #333;
                  z-index: 100;
                  transition: all 0.3s ease;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }
                .close-btn:hover {
                  background: rgba(255, 255, 255, 1);
                  transform: scale(1.1);
                }
                .counter {
                  position: absolute;
                  bottom: 20px;
                  left: 50%;
                  transform: translateX(-50%);
                  background: rgba(0, 0, 0, 0.7);
                  color: white;
                  padding: 8px 16px;
                  border-radius: 20px;
                  font-size: 14px;
                  z-index: 100;
                }
                .info {
                  position: absolute;
                  bottom: 60px;
                  left: 20px;
                  right: 20px;
                  background: rgba(0, 0, 0, 0.7);
                  padding: 15px;
                  border-radius: 10px;
                  text-align: center;
                  z-index: 100;
                }
                .info h3 {
                  margin: 0 0 5px 0;
                  font-size: 18px;
                }
                .info p {
                  margin: 0;
                  font-size: 14px;
                  opacity: 0.9;
                }
              </style>
            </head>
            <body>
              <div class="gallery-container">
                <button class="close-btn" onclick="window.close()">×</button>
                
                ${allMedia.length > 1 ? `
                  <button class="nav-btn prev-btn" onclick="prevMedia()">‹</button>
                  <button class="nav-btn next-btn" onclick="nextMedia()">›</button>
                ` : ''}
                
                <div class="media-display" id="mediaDisplay">
                  <!-- Media will be inserted here -->
                </div>
                
                ${allMedia.length > 1 ? `
                  <div class="counter">
                    <span id="current">1</span> / ${allMedia.length}
                  </div>
                ` : ''}
                
                <div class="info">
                  <h3>${project.title}</h3>
                  <p>${project.description}</p>
                </div>
              </div>
              
              <script>
                const allMedia = ${JSON.stringify(allMedia)};
                let currentIndex = 0;
                
                function showMedia(index) {
                  const media = allMedia[index];
                  const display = document.getElementById('mediaDisplay');
                  
                  if (media.type === 'video') {
                    display.innerHTML = \`<video src="\${media.src}" controls autoplay muted loop></video>\`;
                  } else {
                    display.innerHTML = \`<img src="\${media.src}" alt="Media \${index + 1}">\`;
                  }
                  
                  if (allMedia.length > 1) {
                    document.getElementById('current').textContent = index + 1;
                  }
                }
                
                function nextMedia() {
                  currentIndex = (currentIndex + 1) % allMedia.length;
                  showMedia(currentIndex);
                }
                
                function prevMedia() {
                  currentIndex = (currentIndex - 1 + allMedia.length) % allMedia.length;
                  showMedia(currentIndex);
                }
                
                // Show first media
                showMedia(0);
                
                // Keyboard navigation
                document.addEventListener('keydown', function(e) {
                  if (e.key === 'ArrowRight') nextMedia();
                  if (e.key === 'ArrowLeft') prevMedia();
                  if (e.key === 'Escape') window.close();
                });
              </script>
            </body>
          </html>
        `);
        newWindow.document.close();
      }
    }
  };

  const closeProject = () => {
    // This function is no longer needed since we're opening in new window
    setSelectedProject(null);
    setCurrentImageIndex(0);
  };

  const getProjectMedia = (project: Project): { type: 'image' | 'video'; src: string }[] => {
    const media: { type: 'image' | 'video'; src: string }[] = [];
    // Show video first if present
    if (project.video) {
      media.push({ type: 'video', src: project.video });
    }
    // Then featured image
    if (project.featured_image) {
      media.push({ type: 'image', src: project.featured_image });
    }
    // Then gallery images from admin (sorted by order)
    if (project.images && project.images.length > 0) {
      const sorted = [...project.images].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      sorted.forEach(img => media.push({ type: 'image', src: img.image }));
    }
    // Fallback to background
    if (media.length === 0) {
      media.push({ type: 'image', src: '/background.jpg' });
    }
    return media;
  };

  const nextMedia = (project: Project) => {
    const media = getProjectMedia(project);
    setCurrentImageIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = (project: Project) => {
    const media = getProjectMedia(project);
    setCurrentImageIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  return (
    <section id="projects" className="section-padding bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="opacity-0 translate-y-10 transition-all duration-700" 
               ref={headerRef}>
            <h2 className={`text-4xl md:text-5xl font-semibold text-greenDeep mb-6 ${isRTL ? 'font-arabic' : ''}`}>{t('projects.title')}</h2>
            <p className={`text-lg leading-relaxed text-mutedGray max-w-3xl mx-auto ${isRTL ? 'font-arabic' : ''}`}>
              {t('projects.subtitle')}
            </p>
          </div>
        </div>

        {/* Projects Grid - Playing Cards Layout */}
        <div className="w-full overflow-x-auto overflow-y-visible mb-12">
          <div className="flex justify-center items-end min-h-[700px] relative py-20 px-8" style={{ minWidth: `${Math.max(1400, displayedProjects.length * 180)}px` }}>
            {displayedProjects.map((project, index) => {

              // Calculate rotation and positioning for card hand effect
              const totalCards = displayedProjects.length;
              const rotation = (index - (totalCards - 1) / 2) * 8; // 8 degrees between cards
              const translateY = Math.abs(index - (totalCards - 1) / 2) * 15; // Lower cards are deeper
              const zIndex = totalCards - Math.abs(index - (totalCards - 1) / 2); // Center cards on top
              const containerWidth = Math.max(1400, totalCards * 180);
              const leftOffset = (containerWidth / 2) + (index - (totalCards - 1) / 2) * 120 - 200; // Center the cards

              return (
                <div
                  key={project.id}
                  ref={el => cardsRef.current[index] = el}
                  className="playing-card bg-white rounded-2xl border border-gray-200 shadow-elev overflow-hidden group opacity-0 translate-y-10 transition-all duration-700 cursor-pointer hover:shadow-2xl hover:scale-105 absolute"
                  style={{
                    width: '400px',
                    height: '500px',
                    transform: `rotate(${rotation}deg) translateY(${translateY}px)`,
                    zIndex,
                    left: `${leftOffset}px`,
                    transformOrigin: 'bottom center',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                  onClick={() => openProject(index)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = `rotate(${rotation}deg) translateY(${translateY}px) scale(1.08)`;
                    e.currentTarget.style.zIndex = '1000';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `rotate(${rotation}deg) translateY(${translateY}px) scale(1)`;
                    e.currentTarget.style.zIndex = `${zIndex}`;
                  }}
                >
                {/* Project Media */}
                <div className="relative h-48 overflow-hidden">
                  {(() => {
                    const media = getProjectMedia(project);
                    const first = media[0];
                    
                    if (first && first.type === 'video') {
                      return (
                        // Video player
                        <div className="w-full h-full relative">
                          <video
                            src={first.src}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            muted
                            loop
                            preload="metadata"
                            onMouseEnter={(e) => e.currentTarget.play()}
                            onMouseLeave={(e) => e.currentTarget.pause()}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary-500 to-transparent opacity-80"></div>
                          
                          {/* Video Play Indicator */}
                          <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-sm flex items-center">
                            <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                            {t('common.demo')}
                          </div>
                        </div>
                      );
                    } else {
                      return (
                        // Image display based on media selection
                        <>
                          <img
                            src={first ? first.src : '/back2.jpg'}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-greenDeep to-transparent opacity-80"></div>
                        </>
                      );
                    }
                  })()}
                </div>

                {/* Project Details */}
                <div className="p-6">
                  {/* Title */}
                  <h3 className="text-xl font-semibold text-greenDeep mb-3 group-hover:text-greenSoft transition-colors duration-300">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-mutedGray leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Decorative Line */}
                  <div className="w-16 h-1 bg-gradient-to-r from-greenSoft to-greenMid rounded-full group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
                </div>
              );
            })}
          </div>
        </div>


      </div>

    </section>
  );
};

export default Projects;
