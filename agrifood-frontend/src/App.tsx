import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Projects';
import Training from './components/Training';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useLanguage } from './contexts/LanguageContext';
import './App.css';

function App() {
  const { isRTL } = useLanguage();
  
  return (
    <ErrorBoundary>
      <div className={`min-h-screen bg-white ${isRTL ? 'font-arabic' : ''}`} dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Fixed Header */}
        <Header />
        
        {/* Main Content */}
        <main>
          {/* Hero Section - Full screen with background image */}
          <Hero />
          
          {/* About Section - Keep original content with new design */}
          <About />
          
          {/* Services Section - Keep original agricultural services */}
          <Services />
          
          {/* Projects Section - Keep original projects with media players */}
          <Projects />
          
          {/* Training Section - Keep original training content */}
          <Training />
          
          {/* Contact Section - Keep original contact form */}
          <Contact />
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </ErrorBoundary>
  );
}

export default App;