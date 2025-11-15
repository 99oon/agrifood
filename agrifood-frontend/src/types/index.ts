export interface HeroSection {
  id: number;
  title: string;
  subtitle: string;
  primary_button_text: string;
  secondary_button_text: string;
  projects_count: string;
  projects_label: string;
  experience_count: string;
  experience_label: string;
  success_count: string;
  success_label: string;
  consultation_title: string;
  feature_assessment: string;
  feature_design: string;
  feature_guidance: string;
  feature_planning: string;
  form_name_placeholder: string;
  form_email_placeholder: string;
  form_phone_placeholder: string;
  form_submit_text: string;
  form_note: string;
  hero_image: string | null;
  intro_video: string | null;
  updated_at: string;
}

export interface FooterContent {
  id: number;
  brand_name: string;
  brand_tagline: string;
  brand_description: string;
  phone: string;
  email: string;
  location: string;
  facebook_url: string | null;
  instagram_url: string | null;
  twitter_url: string | null;
  services_title: string;
  service_1_name: string;
  service_2_name: string;
  service_3_name: string;
  service_4_name: string;
  company_title: string;
  contact_title: string;
  privacy_policy_text: string;
  terms_of_service_text: string;
  cookie_policy_text: string;
  copyright_text: string;
  updated_at: string;
}

export interface CompanyInfo {
  id: number;
  name: string;
  description: string;
  vision: string;
  mission: string;
  values: string;
}

export interface ServiceImage {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface ServiceVideo {
  id: number;
  video: string;
  caption: string;
  order: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  featured_image: string | null;
  featured_video: string | null;
  images: ServiceImage[];
  videos: ServiceVideo[];
  order: number;
}

export interface StrategicObjective {
  id: number;
  title: string;
  description: string;
  order: number;
}

export interface ProjectImage {
  id: number;
  image: string;
  caption: string;
  order: number;
}

export interface ProjectVideo {
  id: number;
  video: string;
  caption: string;
  order: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  location: string;
  completion_date: string | null;
  category: string;
  featured_image: string | null;
  video: string | null;
  is_featured: boolean;
  images: ProjectImage[];
  videos: ProjectVideo[];
}

export interface TrainingProgram {
  id: number;
  title: string;
  description: string;
  duration: string;
  level: string;
  topics: string;
  image: string | null;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export interface SocialMedia {
  id: number;
  platform: string;
  url: string;
  icon: string;
  order: number;
}
