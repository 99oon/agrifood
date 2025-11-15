import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, switchLanguage, isRTL } = useLanguage();

  return (
    <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-2' : 'space-x-2'}`}>
      <button
        onClick={() => switchLanguage('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
          language === 'en'
            ? 'bg-greenSoft text-white shadow-lg'
            : 'text-gray-300 hover:text-white hover:bg-white/10'
        }`}
      >
        EN
      </button>
      <span className="text-gray-400">|</span>
      <button
        onClick={() => switchLanguage('ar')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 font-arabic ${
          language === 'ar'
            ? 'bg-greenSoft text-white shadow-lg'
            : 'text-gray-300 hover:text-white hover:bg-white/10'
        }`}
      >
        العربية
      </button>
    </div>
  );
};

export default LanguageSwitcher;