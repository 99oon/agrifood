import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { apiService } from '../services/api';
import { useLanguage } from '../contexts/LanguageContext';
import PhoneNumber from './PhoneNumber';
import type { ContactFormData } from '../types';

const Contact = () => {
  const { t, isRTL } = useLanguage();
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await apiService.submitContact(formData);
      setStatus('success');
      setMessage(response.message);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
    } catch (error) {
      setStatus('error');
      setMessage(t('form.error'));
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="section-padding bg-cream" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className={`section-title ${isRTL ? 'font-arabic' : ''}`}>{t('contact.title')}</h2>
          <p className={`text-xl text-primary-200 max-w-3xl mx-auto ${isRTL ? 'font-arabic' : ''}`}>
            {t('contact.subtitle')} {t('contact.description')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <div className="glass-card bg-white p-8 shadow-elev hover:shadow-2xl transition-all duration-700 mb-8">
              <h3 className={`text-2xl font-semibold text-greenDeep mb-6 ${isRTL ? 'font-arabic text-right' : ''}`}>{t('contact.info.title')}</h3>
              
              <div className={`space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                <div className={`flex items-start ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                  <div className={`p-3 bg-greenSoft/20 rounded-lg ${isRTL ? 'ml-4 order-2' : 'mr-4 order-1'}`}>
                    <Mail className="text-greenDeep" size={24} />
                  </div>
                  <div className={`${isRTL ? 'text-right order-1 flex-1' : 'text-left order-2 flex-1'}`}>
                    <p className={`text-greenDeep font-semibold mb-1 ${isRTL ? 'font-arabic text-right' : ''}`}>{t('contact.info.email')}</p>
                    <p className={`text-mutedGray ${isRTL ? 'text-right' : ''}`}>agrifoodaagricultural@gmail.com</p>
                  </div>
                </div>

                <div className={`flex items-start ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                  <div className={`p-3 bg-greenSoft/20 rounded-lg ${isRTL ? 'ml-4 order-2' : 'mr-4 order-1'}`}>
                    <Phone className="text-greenDeep" size={24} />
                  </div>
                  <div className={`${isRTL ? 'text-right order-1 flex-1' : 'text-left order-2 flex-1'}`}>
                    <p className={`text-greenDeep font-semibold mb-1 ${isRTL ? 'font-arabic text-right' : ''}`}>{t('contact.info.phone')}</p>
                    <PhoneNumber 
                      number="+249 916 431 958" 
                      className={`text-mutedGray ${isRTL ? 'text-right' : ''}`}
                      isRTL={isRTL} 
                    />
                  </div>
                </div>

                <div className={`flex items-start ${isRTL ? 'flex-row-reverse justify-end' : 'justify-start'}`}>
                  <div className={`p-3 bg-greenSoft/20 rounded-lg ${isRTL ? 'ml-4 order-2' : 'mr-4 order-1'}`}>
                    <MapPin className="text-greenDeep" size={24} />
                  </div>
                  <div className={`${isRTL ? 'text-right order-1 flex-1' : 'text-left order-2 flex-1'}`}>
                    <p className={`text-greenDeep font-semibold mb-1 ${isRTL ? 'font-arabic text-right' : ''}`}>{t('contact.info.location')}</p>
                    <p className={`text-mutedGray ${isRTL ? 'font-arabic text-right' : ''}`}>Kassala, Sudan</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map or Additional Info */}
            <div className="glass-card bg-white p-8 shadow-elev hover:shadow-2xl transition-all duration-700">
              <h3 className={`text-xl font-semibold text-greenDeep mb-4 ${isRTL ? 'font-arabic text-right' : ''}`}>{t('contact.hours.title')}</h3>
              <div className={`space-y-2 text-mutedGray ${isRTL ? 'text-right' : ''}`}>
                <p className={isRTL ? 'font-arabic' : ''}>{t('contact.hours.weekdays')}</p>
                <p className={isRTL ? 'font-arabic' : ''}>{t('contact.hours.friday')}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card bg-white p-8 shadow-elev hover:shadow-2xl transition-all duration-700">
            <h3 className={`text-2xl font-semibold text-greenDeep mb-6 ${isRTL ? 'font-arabic text-right' : ''}`}>{t('contact.form.title')}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className={`block text-greenDeep font-semibold mb-2 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {t('contact.name')} {t('form.required')}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-greenDeep placeholder-mutedGray focus:outline-none focus:ring-2 focus:ring-greenSoft focus:border-greenSoft ${isRTL ? 'text-right font-arabic' : 'text-left'}`}
                  placeholder={t('form.name.placeholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label htmlFor="email" className={`block text-greenDeep font-semibold mb-2 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {t('contact.email')} {t('form.required')}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-greenDeep placeholder-mutedGray focus:outline-none focus:ring-2 focus:ring-greenSoft focus:border-greenSoft ${isRTL ? 'text-right font-arabic' : 'text-left'}`}
                  placeholder={t('form.email.placeholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label htmlFor="phone" className={`block text-greenDeep font-semibold mb-2 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {t('contact.phone')}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-greenDeep placeholder-mutedGray focus:outline-none focus:ring-2 focus:ring-greenSoft focus:border-greenSoft ${isRTL ? 'text-right' : 'text-left'}`}
                  placeholder={t('form.phone.placeholder')}
                  dir="ltr"
                />
              </div>

              <div>
                <label htmlFor="subject" className={`block text-greenDeep font-semibold mb-2 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {t('contact.subject')}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-greenDeep placeholder-mutedGray focus:outline-none focus:ring-2 focus:ring-greenSoft focus:border-greenSoft ${isRTL ? 'text-right font-arabic' : 'text-left'}`}
                  placeholder={t('form.subject.placeholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>

              <div>
                <label htmlFor="message" className={`block text-greenDeep font-semibold mb-2 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {t('contact.message')} {t('form.required')}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-greenDeep placeholder-mutedGray focus:outline-none focus:ring-2 focus:ring-greenSoft focus:border-greenSoft resize-none ${isRTL ? 'text-right font-arabic' : 'text-left'}`}
                  placeholder={t('form.message.placeholder')}
                  dir={isRTL ? 'rtl' : 'ltr'}
                />
              </div>

              {/* Status Message */}
              {message && (
                <div className={`p-4 rounded-lg ${
                  status === 'success' ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'
                } ${isRTL ? 'text-right font-arabic' : 'text-left'}`}>
                  {message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className={`btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}
              >
                <span>{status === 'loading' ? t('form.sending') : t('form.sendMessage')}</span>
                {status !== 'loading' && <Send className={isRTL ? 'mr-2' : 'ml-2'} size={20} />}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
