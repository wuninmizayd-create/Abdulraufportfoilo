export interface FlyerCategory {
  id: string;
  name: string;
  iconName: string;
  description: string;
  sampleImage: string;
  tags: string[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  badge: string;
  features: string[];
}

export interface ReasonItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level: number; // percentage
  category: 'Design & Graphics' | 'Productivity & Workspace' | 'Tech & Communication';
  icon: string;
  experience: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  clientType: string;
  image: string;
  tags: string[];
  features: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  businessName: string;
  quote: string;
  rating: number;
  avatar: string;
  date: string;
}

export interface EmailJSSettings {
  publicKey: string;
  serviceId: string;
  templateId: string;
  web3FormsAccessKey?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  subject: string;
  message: string;
}
