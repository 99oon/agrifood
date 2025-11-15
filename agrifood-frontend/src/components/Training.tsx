import { useEffect, useState } from 'react';
import { Clock, Award, BookOpen } from 'lucide-react';
import { apiService } from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';
import type { TrainingProgram } from '../types';

const Training = () => {
  const [programs, setPrograms] = useState<TrainingProgram[]>([]);
  const { t, isRTL, language } = useLanguage();

  useEffect(() => {
    console.log(`Loading training programs in language: ${language}`);
    apiService.getTraining()
      .then(setPrograms)
      .catch(console.error);
  }, [language]); // Reload when language changes

  return (
    <section id="training" className="section-padding bg-greenDeep text-cream" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isRTL ? 'text-right lg:text-center' : ''}`}>
          <h2 className={`text-4xl font-semibold mb-6 ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>{t('training.title')}</h2>
          <p className={`text-lg leading-relaxed max-w-3xl mx-auto opacity-90 ${isRTL ? 'font-arabic text-right lg:text-center' : ''}`}>
            {t('training.subtitle')}
          </p>
        </div>

        {/* Training Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => {
            const topics = program.topics.split('\n').filter(t => t.trim());
            
            return (
              <div
                key={program.id}
                className="glass-card bg-white/10 backdrop-blur-md rounded-lg shadow-elev p-8 flex flex-col hover:bg-white/15 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Header */}
                <div className={`mb-6 ${isRTL ? 'text-right' : ''}`}>
                  <div className={`flex items-center mb-4 ${isRTL ? 'justify-end' : ''}`}>
                    <div className="p-3 bg-greenSoft/20 rounded-lg">
                      <GraduationCap className="text-greenSoft" size={32} />
                    </div>
                  </div>
                  <h3 className={`text-xl font-semibold text-white mb-3 ${isRTL ? 'font-arabic text-right' : ''}`}>
                    {program.title}
                  </h3>
                  <p className={`text-cream/90 leading-relaxed ${isRTL ? 'font-arabic text-right' : ''}`}>
                    {program.description}
                  </p>
                </div>

                {/* Program Details */}
                <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-4 justify-end' : 'space-x-4'} mb-6 text-sm`}>
                  {program.duration && (
                    <div className={`flex items-center text-primary-200 ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}>
                      <Clock size={16} className={`${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {program.duration}
                    </div>
                  )}
                  {program.level && (
                    <div className={`flex items-center text-primary-200 ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}>
                      <Award size={16} className={`${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {program.level}
                    </div>
                  )}
                </div>

                {/* Topics */}
                {topics.length > 0 && (
                  <div className={`mt-auto ${isRTL ? 'text-right' : ''}`}>
                    <div className={`flex items-center mb-3 text-white ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                      <BookOpen size={18} className={isRTL ? 'ml-2' : 'mr-2'} />
                      <span className={`font-semibold ${isRTL ? 'font-arabic' : ''}`}>
                        {t('training.topics')}
                      </span>
                    </div>
                    <ul className={`space-y-2 ${isRTL ? 'text-right' : ''}`}>
                      {topics.map((topic, idx) => (
                        <li key={idx} className={`text-gray-300 text-sm flex items-start ${isRTL ? 'flex-row-reverse justify-end' : ''}`}>
                          <span className={`text-accent-purple ${isRTL ? 'ml-2' : 'mr-2'}`}>•</span>
                          <span className={isRTL ? 'font-arabic' : ''}>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CTA */}
                <div className={`mt-6 pt-6 border-t border-white/10 ${isRTL ? 'text-right' : ''}`}>
                  <a
                    href="#contact"
                    className={`text-accent-purple hover:text-accent-purple/80 font-semibold transition-colors inline-flex items-center ${isRTL ? 'font-arabic flex-row-reverse' : ''}`}
                  >
                    {t('training.enroll')}
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const GraduationCap = ({ className, size }: { className?: string; size?: number }) => (
  <svg 
    className={className} 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2"
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

export default Training;
