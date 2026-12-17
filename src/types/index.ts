export type ProjectCategory =
  | 'All'
  | 'Branding'
  | 'Logo Design'
  | 'Social Media'
  | 'Posters'
  | 'Print Design'
  | 'Packaging'
  | 'T-shirt Design';

export interface ProjectProcessStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  subcategory?: string;
  description: string;
  thumbnail: string;
  coverImage: string;
  gallery: string[];
  tools: string[];
  year: string;
  featured: boolean;
  client?: string;
  role?: string;
  duration?: string;
  overview: string;
  objectives: string[];
  process: ProjectProcessStep[];
  deliverables?: string[];
  results?: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    company: string;
  };
}

export interface PortfolioSlide {
  id: string;
  slideNumber: number;
  folder: 'AG-final-portfolio-1' | 'AMANU-port-folio1' | 'tshirt-designs';
  folderLabel: string;
  title: string;
  category: ProjectCategory;
  image: string;
  description: string;
  relatedSlug?: string;
}

export interface ProfileTool {
  name: string;
  category: string;
  proficiency: number;
  iconName: string;
  highlight?: boolean;
}

export interface ProfileExperience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface ProfileEducation {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface ProfileTestimonial {
  id: string;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  clientAvatar?: string;
  quote: string;
  projectTitle: string;
  rating: number;
}

export interface Profile {
  name: string;
  brandName: string;
  title: string;
  subtitle: string;
  tagline: string;
  bio: string;
  extendedBio: string[];
  avatar: string;
  heroImage: string;
  location: string;
  availability: {
    status: 'available' | 'busy' | 'selective';
    label: string;
    noticeText: string;
  };
  stats: {
    yearsExperience: number;
    completedProjects: number;
    satisfiedClients: number;
    onTimeDelivery: number;
  };
  contact: {
    email: string;
    phone: string;
    displayPhone: string;
    secondaryPhone?: string;
    displaySecondaryPhone?: string;
    whatsappNumber: string;
    whatsappUrl: string;
    location: string;
    workingHours: string;
    formspreeEndpoint?: string;
  };
  socialLinks: {
    behance?: string;
    dribbble?: string;
    instagram?: string;
    linkedin?: string;
    telegram?: string;
    twitter?: string;
  };
  tools: ProfileTool[];
  experiences: ProfileExperience[];
  education: ProfileEducation[];
  philosophy: {
    quote: string;
    principles: {
      title: string;
      description: string;
    }[];
  };
  testimonials: ProfileTestimonial[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  deliverables: string[];
  processSteps: string[];
  featured: boolean;
}
