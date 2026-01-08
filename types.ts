
export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  images?: string[];
}

export interface SiteContent {
  // SEO & AI Optimization
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  
  // Hero
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl?: string;
  
  // Services Section
  servicesHeading: string;
  servicesSubheading: string;
  services: ServiceItem[];
  
  // Portfolio Section
  portfolioHeading: string;
  portfolioSubheading: string;
  
  // Contact Section
  contactHeading: string;
  contactSubheading: string;
  
  // Global / Footer
  aboutText: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  logoUrl: string;
  neighborhoods: string[];

  // Cloudinary Settings
  cloudinaryCloudName?: string;
  cloudinaryUploadPreset?: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
}

export enum Category {
  ALL = 'All',
  OUTDOOR = 'Outdoor',
  INDOOR = 'Indoor',
  VEHICLE = 'Vehicle Wraps',
  ILLUMINATED = 'Illuminated',
}

export type Page = 'home' | 'services' | 'portfolio' | 'contact' | 'privacy' | 'terms';
