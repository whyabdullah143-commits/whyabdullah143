export type InquiryService =
  | 'Website Development'
  | 'AI Automation'
  | 'E-commerce Development'
  | 'App Development'
  | 'Digital Marketing'
  | 'Graphic Designing'
  | 'Shopify Development'
  | 'General Collaboration';

export type InquiryBudget =
  | 'Under $1,000'
  | '$1,000 - $3,000'
  | '$3,000 - $7,500'
  | '$7,500 - $15,000'
  | '$15,000+'
  | 'To Be Discussed';

export type InquiryStatus = 'new' | 'reviewed' | 'replied';

export interface InquiryPayload {
  fullName: string;
  email: string;
  companyName: string;
  service: InquiryService;
  budget: InquiryBudget;
  details: string;
}

export interface StoredInquiry extends InquiryPayload {
  id: string;
  status: InquiryStatus;
  createdAtLabel: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: InquiryService;
  shortTitle: string;
  description: string;
  highlights: string[];
  icon: 'code' | 'cpu' | 'shopping-bag' | 'smartphone' | 'trending-up' | 'palette' | 'store';
  spanClass: string;
}

export interface BrandShowcase {
  id: 'apexplus' | 'zangimart';
  index: string;
  name: string;
  url: string;
  domain: string;
  category: string;
  summary: string;
  focusLine: string;
  offerings: {
    title: string;
    detail: string;
  }[];
  desktopPreview: {
    navItems: string[];
    eyebrow: string;
    headline: string;
    subline: string;
    primaryCta: string;
    tiles: { label: string; note: string }[];
  };
  mobilePreview: {
    title: string;
    subtitle: string;
    cards: { title: string; meta: string }[];
    cta: string;
  };
}

export interface ExpertiseItem {
  id: string;
  title: string;
  category: 'Engineering' | 'Intelligence' | 'Commerce' | 'Creative';
  summary: string;
}

export interface JourneyPillar {
  index: string;
  title: string;
  description: string;
}

export interface WhyWorkItem {
  index: string;
  title: string;
  description: string;
  icon: 'lightbulb' | 'layers' | 'compass' | 'briefcase' | 'puzzle' | 'handshake';
}
