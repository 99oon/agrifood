import axios from 'axios';
import type {
  HeroSection,
  FooterContent,
  CompanyInfo,
  Service,
  StrategicObjective,
  Project,
  TrainingProgram,
  ContactFormData,
  SocialMedia,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Get current language from localStorage
const getCurrentLanguage = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('language') || 'en';
  }
  return 'en';
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add language parameter to all requests
api.interceptors.request.use((config) => {
  const language = getCurrentLanguage();
  if (!config.params) config.params = {};
  config.params.lang = language;
  console.log(`API Request to ${config.url} with language: ${language}`);
  return config;
});

export const apiService = {
  // Hero Section
  getHeroSection: async (): Promise<HeroSection> => {
    const response = await api.get<{ results: HeroSection[] }>('/hero-section/');
    return response.data.results[0];
  },

  // Footer Content
  getFooterContent: async (): Promise<FooterContent> => {
    const response = await api.get<{ results: FooterContent[] }>('/footer-content/');
    return response.data.results[0];
  },

  // Company Info
  getCompanyInfo: async (): Promise<CompanyInfo> => {
    const response = await api.get<{ results: CompanyInfo[] }>('/company-info/');
    return response.data.results[0];
  },

  // Services
  getServices: async (): Promise<Service[]> => {
    const response = await api.get<{ results: Service[] }>('/services/');
    return response.data.results;
  },

  // Strategic Objectives
  getObjectives: async (): Promise<StrategicObjective[]> => {
    const response = await api.get<{ results: StrategicObjective[] }>('/objectives/');
    return response.data.results;
  },

  // Projects
  getProjects: async (featured?: boolean): Promise<Project[]> => {
    const params = featured ? { featured: 'true' } : {};
    const response = await api.get<{ results: Project[] }>('/projects/', { params });
    return response.data.results;
  },

  // Training Programs
  getTraining: async (): Promise<TrainingProgram[]> => {
    const response = await api.get<{ results: TrainingProgram[] }>('/training/');
    return response.data.results;
  },

  // Contact Form
  submitContact: async (data: ContactFormData): Promise<{ message: string }> => {
    const response = await api.post('/contact/', data);
    return response.data;
  },

  // Social Media
  getSocialMedia: async (): Promise<SocialMedia[]> => {
    const response = await api.get<{ results: SocialMedia[] }>('/social-media/');
    return response.data.results;
  },
};
