import { LucideIcon } from "lucide-react";

export interface NavLink {
  title: string;
  href: string;
  menu?: {
    title: string;
    tagline: string;
    href: string;
    icon: LucideIcon;
  }[];
}

export interface SiteConfig {
  name: string;
  slogan: string;
  description: string;
  url: string;
  ogImage: string;
  contact: {
    email: string;
    phone: string;
    address: string;
    city: string;
    country: string;
  };
  links: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    facebook?: string;
    instagram?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  icon: LucideIcon;
  features: string[];
  detailedDescription?: string;
  benefits?: string[];
  technologies?: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  image: string;
  galleryImages?: {
    url: string;
    caption: string;
  }[];
  year: string;
  link?: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: LucideIcon;
  deliverables?: string[];
}

export interface Stat {
  id: string;
  label: string;
  value: string;
  description?: string;
  isPlaceholder?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating?: number;
  isPlaceholder: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar?: string;
  isPlaceholder: boolean;
  socials?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  projectType: string;
  budget?: string;
  message: string;
  honeypot?: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  error?: string;
}
