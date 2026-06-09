export type TemplateType = 'saas' | 'portfolio' | 'restaurant' | 'wellness';

export type TypographyMood = 'sans' | 'serif' | 'mono' | 'display';

export type ColorPalette = 'emerald' | 'slate' | 'ochre' | 'violet' | 'natural';

export type BorderRadiusOption = 'none' | 'md' | 'xl';

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface FeatureItem {
  id: string;
  icon: string; // Lucide icon identifier
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface MetricItem {
  id: string;
  label: string;
  value: string;
}

export interface PricingPlanItem {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  linkText: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category: 'starters' | 'mains' | 'desserts' | 'drinks';
  description: string;
}

export interface ClassSessionItem {
  id: string;
  time: string;
  className: string;
  instructor: string;
  spotsLeft: number;
}

export interface WebsiteData {
  brandName: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  contactEmail: string;
  contactAddress: string;
  contactPhone: string;
  footerText: string;
  
  // Lists for templates
  features: FeatureItem[];
  testimonials: TestimonialItem[];
  metrics: MetricItem[];
  pricingPlans: PricingPlanItem[];
  projects: ProjectItem[];
  menuItems: MenuItem[];
  classes: ClassSessionItem[];
}

export interface WebsiteConfig {
  template: TemplateType;
  typography: TypographyMood;
  palette: ColorPalette;
  borderRadius: BorderRadiusOption;
  data: WebsiteData;
  hiddenSections: string[];
  reorderedSections: string[]; // Section keys in order
}
