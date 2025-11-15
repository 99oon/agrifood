import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  switchLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.services': 'Services',
    'nav.projects': 'Projects',
    'nav.training': 'Training',
    'nav.contact': 'Contact',
    
    // Hero Section
    'hero.title': 'Modern Agriculture Solutions',
    'hero.subtitle': 'Comprehensive agricultural solutions for protected farming, greenhouse technology, and sustainable agriculture practices. From consultation to implementation, we provide complete agricultural business services.',
    'hero.cta.primary': 'Start Your Farm Project',
    'hero.cta.secondary': 'View Our Projects',
    'hero.stats.projects': 'Farm Projects',
    'hero.stats.experience': 'Years Experience',
    'hero.stats.success': 'Success Rate',
    'hero.consultation.title': 'Free Agricultural Consultation',
    'hero.consultation.features.assessment': 'Farm Site Assessment',
    'hero.consultation.features.design': 'Greenhouse Design',
    'hero.consultation.features.guidance': 'Crop Selection Guidance',
    'hero.consultation.features.planning': 'Investment Planning',
    'hero.consultation.form.name': 'Your Name',
    'hero.consultation.form.email': 'Email Address',
    'hero.consultation.form.phone': 'Phone Number',
    'hero.consultation.form.submit': 'Schedule Farm Consultation',
    'hero.consultation.form.note': 'Usually responds within 24 hours',
    
    // About Section
    'about.title': 'About Us',
    'about.subtitle': 'Leading the future of sustainable agriculture',
    'about.description': 'We are dedicated to revolutionizing agriculture through innovative technology, sustainable practices, and expert guidance. Our team combines decades of agricultural expertise with cutting-edge solutions to help farmers thrive in an ever-changing world.',
    
    // Services Section
    'services.title': 'Our Services',
    'services.subtitle': 'Comprehensive solutions for modern agriculture',
    
    // Projects Section
    'projects.title': 'Our Projects',
    'projects.subtitle': 'Transforming agriculture through innovative solutions and dedicated execution',
    'projects.viewMore': 'View More',
    'projects.showLess': 'Show Less',
    
    // Training Section
    'training.title': 'Training Programs',
    'training.subtitle': 'Empowering farmers with knowledge and skills',
    
    // Form Labels
    'form.name': 'Name',
    'form.email': 'Email',
    'form.phone': 'Phone',
    'form.subject': 'Subject',
    'form.message': 'Message',
    
    // Contact Section
    'contact.title': 'Get In Touch',
    'contact.subtitle': 'Ready to transform your agricultural operations?',
    'contact.description': 'Contact us today to learn more about our services and how we can help you achieve your agricultural goals.',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.address': 'Address',
    'contact.send': 'Send Message',
    'contact.name': 'Name',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    
    
    // Form Fields and Labels
    'form.name.placeholder': 'Your name',
    'form.email.placeholder': 'your.email@example.com',
    'form.phone.placeholder': '+249 123 456 789',
    'form.subject.placeholder': 'How can we help?',
    'form.message.placeholder': 'Tell us about your project...',
    'form.sending': 'Sending...',
    'form.sendMessage': 'Send Message',
    'form.required': '*',
    'form.error': 'Failed to send message. Please try again.',
    
    // Contact Information
    'contact.info.title': 'Contact Information',
    'contact.info.email': 'Email',
    'contact.info.phone': 'Phone', 
    'contact.info.location': 'Location',
    'contact.form.title': 'Send us a Message',
    'contact.hours.title': 'Business Hours',
    'contact.hours.weekdays': 'Saturday - Thursday: 8:00 AM - 6:00 PM',
    'contact.hours.friday': 'Friday: Closed',
    
    // About Section Details
    'about.vision': 'Our Vision',
    'about.mission': 'Our Mission', 
    'about.values': 'Our Core Values',
    'about.values.subtitle': 'The principles that guide our agricultural innovation and sustainable practices',
    
    // Training Section Details
    'training.topics': 'Key Topics:',
    'training.enroll': 'Enroll Now →',
    
    // Footer Details
    'footer.brand.name': 'AgriFood',
    'footer.brand.tagline': 'Agricultural Business',
    'footer.brand.description': 'Providing comprehensive agricultural solutions for modern farming, greenhouse technology, and sustainable agriculture practices.',
    'footer.headers.services': 'Services',
    'footer.headers.company': 'Company',
    'footer.headers.contact': 'Get In Touch',
    'footer.services.greenhouse': 'Greenhouse Solutions',
    'footer.services.development': 'Farm Development',
    'footer.services.training': 'Agricultural Training',
    'footer.services.consulting': 'Consulting Services',
    'footer.company.process': 'Our Process',
    'footer.contact.phone': '+249 916 431 958',
    'footer.contact.email': 'agrifoodaagricultural@gmail.com',
    'footer.contact.location': 'Kassala, Sudan',
    'footer.social.facebook': 'Facebook',
    'footer.social.instagram': 'Instagram',
    'footer.social.twitter': 'Twitter',
    'footer.legal.privacy': 'Privacy Policy',
    'footer.legal.terms': 'Terms of Service',
    'footer.legal.cookies': 'Cookie Policy',
    'footer.copyright.text': 'AgriFood Agricultural Business. All rights reserved.',
    
    // Services Details
    'services.objectives.title': 'Strategic Objectives',
    'services.objectives.subtitle': 'Our commitment to excellence and sustainable growth',
    
    // Media Gallery
    'gallery.mediaGallery': 'Media Gallery',
    'gallery.navigation.prev': '‹',
    'gallery.navigation.next': '›',
    'gallery.close': '×',
    'gallery.counter': '${current} / ${total}',
    
    // Common
    'common.loading': 'Loading...',
    'common.close': 'Close',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.readMore': 'Read More',
    'common.demo': 'Demo',
    'common.video': 'Video',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.projects': 'مشاريعنا',
    'nav.training': 'التدريب',
    'nav.contact': 'اتصل بنا',
    
    // Hero Section
    'hero.title': 'حلول زراعية حديثة',
    'hero.subtitle': 'حلول زراعية شاملة للزراعة المحمية وتكنولوجيا البيوت المحمية وممارسات الزراعة المستدامة. من الاستشارة إلى التنفيذ، نقدم خدمات الأعمال الزراعية الكاملة.',
    'hero.cta.primary': 'ابدأ مشروعك الزراعي',
    'hero.cta.secondary': 'شاهد مشاريعنا',
    'hero.stats.projects': 'مشاريع زراعية',
    'hero.stats.experience': 'سنوات خبرة',
    'hero.stats.success': 'معدل النجاح',
    'hero.consultation.title': 'استشارة زراعية مجانية',
    'hero.consultation.features.assessment': 'تقييم موقع المزرعة',
    'hero.consultation.features.design': 'تصميم البيوت المحمية',
    'hero.consultation.features.guidance': 'إرشاد اختيار المحاصيل',
    'hero.consultation.features.planning': 'تخطيط الاستثمار',
    'hero.consultation.form.name': 'اسمك',
    'hero.consultation.form.email': 'عنوان البريد الإلكتروني',
    'hero.consultation.form.phone': 'رقم الهاتف',
    'hero.consultation.form.submit': 'جدولة استشارة زراعية',
    'hero.consultation.form.note': 'عادة ما يتم الرد خلال 24 ساعة',
    
    // About Section
    'about.title': 'من نحن',
    'about.subtitle': 'رائدون في مستقبل الزراعة المستدامة',
    'about.description': 'نحن مكرسون لثورة في الزراعة من خلال التكنولوجيا المبتكرة والممارسات المستدامة والإرشاد الخبير. فريقنا يجمع بين عقود من الخبرة الزراعية والحلول المتطورة لمساعدة المزارعين على الازدهار في عالم متغير.',
    
    // Services Section
    'services.title': 'خدماتنا',
    'services.subtitle': 'حلول شاملة للزراعة الحديثة',
    
    // Projects Section
    'projects.title': 'مشاريعنا',
    'projects.subtitle': 'تحويل الزراعة من خلال الحلول المبتكرة والتنفيذ المخصص',
    'projects.viewMore': 'عرض المزيد',
    'projects.showLess': 'عرض أقل',
    
    // Training Section
    'training.title': 'برامج التدريب',
    'training.subtitle': 'تمكين المزارعين بالمعرفة والمهارات',
    
    // Contact Section
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'مستعد لتحويل عملياتك الزراعية؟',
    'contact.description': 'اتصل بنا اليوم لمعرفة المزيد عن خدماتنا وكيف يمكننا مساعدتك في تحقيق أهدافك الزراعية.',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.address': 'العنوان',
    'contact.send': 'إرسال الرسالة',
    'contact.name': 'الاسم',
    'contact.subject': 'الموضوع',
    'contact.message': 'الرسالة',
    
    
    // Form Fields and Labels  
    'form.name.placeholder': 'اسمك',
    'form.email.placeholder': 'your.email@example.com',
    'form.phone.placeholder': '+249 123 456 789',
    'form.subject.placeholder': 'كيف يمكننا مساعدتك؟',
    'form.message.placeholder': 'أخبرنا عن مشروعك...',
    'form.sending': 'جاري الإرسال...',
    'form.sendMessage': 'إرسال الرسالة',
    'form.required': '*',
    'form.error': 'فشل في إرسال الرسالة. يرجى المحاولة مرة أخرى.',
    
    // Contact Information
    'contact.info.title': 'معلومات الاتصال',
    'contact.info.email': 'البريد الإلكتروني',
    'contact.info.phone': 'الهاتف',
    'contact.info.location': 'الموقع',
    'contact.form.title': 'أرسل لنا رسالة',
    'contact.hours.title': 'ساعات العمل',
    'contact.hours.weekdays': 'السبت - الخميس: 8:00 صباحاً - 6:00 مساءً',
    'contact.hours.friday': 'الجمعة: مغلق',
    
    // About Section Details
    'about.vision': 'رؤيتنا',
    'about.mission': 'مهمتنا',
    'about.values': 'قيمنا الأساسية',
    'about.values.subtitle': 'المبادئ التي توجه ابتكارنا الزراعي وممارساتنا المستدامة',
    
    // Training Section Details
    'training.topics': 'المواضيع الرئيسية:',
    'training.enroll': 'سجل الآن ←',
    
    // Footer Details
    'footer.brand.name': 'أجري فود',
    'footer.brand.tagline': 'الأعمال الزراعية',
    'footer.brand.description': 'تقديم حلول زراعية شاملة للزراعة الحديثة وتكنولوجيا البيوت المحمية وممارسات الزراعة المستدامة.',
    'footer.headers.services': 'الخدمات',
    'footer.headers.company': 'الشركة',
    'footer.headers.contact': 'تواصل معنا',
    'footer.services.greenhouse': 'حلول البيوت المحمية',
    'footer.services.development': 'تطوير المزارع',
    'footer.services.training': 'التدريب الزراعي',
    'footer.services.consulting': 'خدمات الاستشارة',
    'footer.company.process': 'عمليتنا',
    'footer.contact.phone': '+249 916 431 958',
    'footer.contact.email': 'agrifoodaagricultural@gmail.com',
    'footer.contact.location': 'كسلا، السودان',
    'footer.social.facebook': 'فيسبوك',
    'footer.social.instagram': 'انستغرام',
    'footer.social.twitter': 'تويتر',
    'footer.legal.privacy': 'سياسة الخصوصية',
    'footer.legal.terms': 'شروط الخدمة',
    'footer.legal.cookies': 'سياسة الكوكيز',
    'footer.copyright.text': 'أجري فود للأعمال الزراعية. جميع الحقوق محفوظة.',
    
    // Services Details
    'services.objectives.title': 'الأهداف الاستراتيجية',
    'services.objectives.subtitle': 'التزامنا بالتميز والنمو المستدام',
    
    // Media Gallery
    'gallery.mediaGallery': 'معرض الوسائط',
    'gallery.navigation.prev': '‹',
    'gallery.navigation.next': '›',
    'gallery.close': '×',
    'gallery.counter': '${current} / ${total}',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.close': 'إغلاق',
    'common.next': 'التالي',
    'common.previous': 'السابق',
    'common.readMore': 'اقرأ المزيد',
    'common.demo': 'عرض تجريبي',
    'common.video': 'فيديو',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize with localStorage value or default to 'en'
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language') as Language;
      return saved && ['en', 'ar'].includes(saved) ? saved : 'en';
    }
    return 'en';
  });

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && ['en', 'ar'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const switchLanguage = (lang: Language) => {
    const currentLang = localStorage.getItem('language') || 'en';
    console.log(`Switching language from ${currentLang} to ${lang}`);
    
    if (currentLang !== lang) {
      // Set language immediately
      localStorage.setItem('language', lang);
      setLanguage(lang);
      console.log(`Language switched to: ${lang}`);
      
      // Force reload to ensure all API data refreshes
      window.location.reload();
    }
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, switchLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};