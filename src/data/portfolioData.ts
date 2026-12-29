import type {
  BrandShowcase,
  ExpertiseItem,
  InquiryBudget,
  InquiryService,
  JourneyPillar,
  ServiceItem,
  WhyWorkItem,
} from '../types/portfolio';

export const PERSONAL_INFO = {
  fullName: 'Mohammad Abdullah',
  initials: 'MA',
  tagline: 'Building the Future. Beyond Boundaries.',
  heroKicker: "Hello, I'm",
  availability: 'Open to Global Collaborations',
  heroDescription:
    'I build intelligent digital experiences, develop scalable technology solutions, and create modern digital businesses designed for a global audience.',
  portraitPath: '/assets/aistudio/image_f6b24e24.png',
  instagramUrl: 'https://www.instagram.com/whyabdullah143',
  instagramHandle: '@whyabdullah143',
  whatsappNumber: '+923187132534',
  whatsappLink:
    'https://wa.me/923187132534?text=Hello%20Mohammad%20Abdullah%2C%20I%20would%20like%20to%20discuss%20a%20project%20with%20you.',
  email: 'whyabdullah143@gmail.com',
  emailLink: 'mailto:whyabdullah143@gmail.com',
  focusStatement: 'US-focused brands, digital businesses, technology, and e-commerce.',
} as const;

export const HERO_TITLES = [
  'Full Stack Developer',
  'AI Developer',
  'CEO & Founder',
  'Digital Entrepreneur',
  'E-commerce Specialist',
  'Technology Innovator',
] as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'brands', label: 'My Brands' },
  { id: 'projects', label: 'Projects' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  'I am Mohammad Abdullah, a developer, entrepreneur, and digital business enthusiast focused on building innovative technology solutions and modern online businesses.',
  'My work combines website development, artificial intelligence, e-commerce, digital branding, and business strategy to create meaningful digital experiences.',
  'Through my brands and professional services, I aim to help businesses establish a powerful digital presence, improve their operations, and unlock new opportunities in the global marketplace.',
  'I believe in innovation, creativity, quality, and building technology that delivers real value.',
] as const;

export const IDENTITY_CARDS = [
  { index: '01', title: 'Developer', caption: 'Full-stack architecture and responsive web systems' },
  { index: '02', title: 'Entrepreneur', caption: 'Independent digital ventures built for real markets' },
  { index: '03', title: 'Founder', caption: 'Leading ApexPlus and Zangi Mart from strategy to execution' },
  { index: '04', title: 'AI Innovator', caption: 'Applied automation and intelligent business workflows' },
  { index: '05', title: 'Digital Business Strategist', caption: 'Positioning modern brands for international reach' },
  { index: '06', title: 'Creative Technologist', caption: 'Bridging refined visual craft with resilient software' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    index: '01',
    title: 'Website Development',
    shortTitle: 'Web Engineering',
    description:
      'Modern, responsive, scalable, and high-performance websites with exceptional user experiences.',
    highlights: ['Responsive architecture', 'SEO-ready foundations', 'High-speed performance'],
    icon: 'code',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
  {
    id: 'ai-automation',
    index: '02',
    title: 'AI Automation',
    shortTitle: 'Intelligent Workflows',
    description:
      'Intelligent automation solutions, AI-powered workflows, and business process optimization.',
    highlights: ['Workflow automation', 'Operational efficiency', 'AI tool integration'],
    icon: 'cpu',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'ecommerce-development',
    index: '03',
    title: 'E-commerce Development',
    shortTitle: 'Digital Commerce',
    description:
      'Professional online stores and scalable digital commerce experiences.',
    highlights: ['Conversion-focused UX', 'Catalog organization', 'Seamless checkout flows'],
    icon: 'shopping-bag',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'app-development',
    index: '04',
    title: 'App Development',
    shortTitle: 'Web & Mobile Apps',
    description:
      'Modern mobile and web application solutions designed around business requirements.',
    highlights: ['Product-aligned UI', 'Maintainable codebase', 'Cross-device usability'],
    icon: 'smartphone',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'digital-marketing',
    index: '05',
    title: 'Digital Marketing',
    shortTitle: 'Growth Strategy',
    description:
      'Strategic digital marketing, brand visibility, audience engagement, and online business growth.',
    highlights: ['Meta Ads planning', 'Social visibility', 'Audience alignment'],
    icon: 'trending-up',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'graphic-designing',
    index: '06',
    title: 'Graphic Designing',
    shortTitle: 'Visual Identity',
    description:
      'Premium visual identities, creative graphics, branding assets, and professional digital designs.',
    highlights: ['Brand systems', 'Campaign creatives', 'Digital presentation'],
    icon: 'palette',
    spanClass: 'md:col-span-1 lg:col-span-1',
  },
  {
    id: 'shopify-development',
    index: '07',
    title: 'Shopify Development',
    shortTitle: 'Custom Storefronts',
    description:
      'Custom Shopify stores, theme customization, store optimization, and professional e-commerce solutions.',
    highlights: ['Theme tailoring', 'Mobile store polish', 'Speed optimization'],
    icon: 'store',
    spanClass: 'md:col-span-2 lg:col-span-2',
  },
];

export const BRAND_SHOWCASES: BrandShowcase[] = [
  {
    id: 'apexplus',
    index: '01',
    name: 'ApexPlus',
    url: 'https://apexplus.website',
    domain: 'apexplus.website',
    category: 'Digital Services Platform · AI Tools · Web & Marketing',
    summary:
      'An all-in-one digital services platform delivering AI tools and subscriptions, mobile-friendly web development, SSL-secured hosting and domains, Meta Ads management, and practical digital courses—streamlined through direct WhatsApp communication.',
    focusLine: 'Built to make essential digital tools, websites, and growth services accessible in one place.',
    offerings: [
      {
        title: 'AI Tools & Subscriptions',
        detail: 'Access to platforms supporting writing, coding, design, and content creation workflows.',
      },
      {
        title: 'Web Development & Hosting',
        detail: 'SEO-optimized landing pages, e-commerce websites, domains, and SSL-backed web hosting.',
      },
      {
        title: 'Digital Marketing & Courses',
        detail: 'Meta Ads management alongside training programs in digital marketing, web dev, and AI tools.',
      },
    ],
    desktopPreview: {
      navItems: ['Services', 'AI Tools', 'Courses', 'Contact'],
      eyebrow: 'apexplus.website',
      headline: 'Digital tools, websites & growth services.',
      subline: 'AI subscriptions, web development, hosting with SSL, Meta Ads, and practical learning via WhatsApp.',
      primaryCta: 'Explore Services',
      tiles: [
        { label: 'AI Subscriptions', note: 'Writing · Coding · Design' },
        { label: 'Web Solutions', note: 'Responsive · SEO-Ready' },
        { label: 'Hosting & SSL', note: 'Domains · Security' },
        { label: 'Meta Ads', note: 'Social Growth · Strategy' },
      ],
    },
    mobilePreview: {
      title: 'ApexPlus',
      subtitle: 'All-in-one digital platform',
      cards: [
        { title: 'AI Tools & Access', meta: 'Creation & productivity' },
        { title: 'Custom Web Builds', meta: 'Landing & commerce sites' },
        { title: 'Marketing & Training', meta: 'Ads & digital courses' },
      ],
      cta: 'Connect on WhatsApp',
    },
  },
  {
    id: 'zangimart',
    index: '02',
    name: 'Zangi Mart',
    url: 'https://zangimart.store',
    domain: 'zangimart.store',
    category: 'Shopify E-commerce Store · Nationwide Retail',
    summary:
      'A Shopify-powered online retail store operating in Pakistan, bringing together curated everyday essentials across Beauty & Care, Fashion & Lifestyle Accessories, Gadgets & Tools, and Home & Kitchen—with Cash on Delivery and nationwide shipping.',
    focusLine: 'Designed around clean browsing, practical product categories, and accessible nationwide delivery.',
    offerings: [
      {
        title: 'Home, Kitchen & Gadgets',
        detail: 'Practical everyday helpers including choppers, juicers, organizers, tools, and home accessories.',
      },
      {
        title: 'Beauty & Lifestyle',
        detail: 'Curated Beauty & Care items paired with Fashion & Lifestyle Accessories in a structured catalog.',
      },
      {
        title: 'Shopify & Cash on Delivery',
        detail: 'Built on Shopify with mobile-friendly shopping, Cash on Delivery, and nationwide Pakistan shipping.',
      },
    ],
    desktopPreview: {
      navItems: ['Home', 'Kitchen', 'Gadgets', 'Beauty'],
      eyebrow: 'zangimart.store',
      headline: 'Everyday essentials delivered nationwide.',
      subline: 'Curated Home & Kitchen, Gadgets & Tools, Beauty & Care, and Lifestyle Accessories powered by Shopify.',
      primaryCta: 'Shop Collections',
      tiles: [
        { label: 'Home & Kitchen', note: 'Choppers · Organizers' },
        { label: 'Gadgets & Tools', note: 'Practical Daily Gear' },
        { label: 'Beauty & Care', note: 'Personal Essentials' },
        { label: 'Fashion & Style', note: 'Lifestyle Accessories' },
      ],
    },
    mobilePreview: {
      title: 'Zangi Mart',
      subtitle: 'Shopify Online Store · COD',
      cards: [
        { title: 'Home & Kitchen', meta: 'Everyday home helpers' },
        { title: 'Gadgets & Tools', meta: 'Smart utility items' },
        { title: 'Beauty & Accessories', meta: 'Nationwide shipping' },
      ],
      cta: 'Browse Store',
    },
  },
];

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'full-stack',
    title: 'Full Stack Development',
    category: 'Engineering',
    summary: 'End-to-end web architecture connecting modern interfaces with dependable backends.',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    category: 'Engineering',
    summary: 'Fluid, responsive interfaces built with crisp hierarchy, motion, and accessibility.',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    category: 'Engineering',
    summary: 'Structured APIs, data validation, secure storage, and maintainable server workflows.',
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    category: 'Intelligence',
    summary: 'Applying modern AI capabilities to practical products, content, and decision support.',
  },
  {
    id: 'automation',
    title: 'Business Automation',
    category: 'Intelligence',
    summary: 'Streamlining repetitive operations through intelligent connected digital workflows.',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Solutions',
    category: 'Commerce',
    summary: 'Organized online stores engineered for product clarity and smooth buying journeys.',
  },
  {
    id: 'shopify',
    title: 'Shopify Development',
    category: 'Commerce',
    summary: 'Custom storefront layouts, theme refinement, and mobile-first commerce optimization.',
  },
  {
    id: 'branding',
    title: 'Digital Branding',
    category: 'Creative',
    summary: 'Distinctive positioning, consistent visual identity, and cohesive online presence.',
  },
  {
    id: 'design',
    title: 'Creative Design',
    category: 'Creative',
    summary: 'Clean compositions, editorial typography, and refined digital presentation assets.',
  },
  {
    id: 'responsive',
    title: 'Responsive Web Development',
    category: 'Engineering',
    summary: 'Adaptive layouts crafted to remain sharp across phones, tablets, laptops, and wide displays.',
  },
];

export const JOURNEY_PILLARS: JourneyPillar[] = [
  {
    index: '01',
    title: 'Technology & Development',
    description:
      'Grounding every venture in solid full-stack engineering, modern web architecture, and purposeful interface craft.',
  },
  {
    index: '02',
    title: 'Digital Entrepreneurship',
    description:
      'Translating practical problems into independent digital services and online business models built for sustainability.',
  },
  {
    index: '03',
    title: 'Artificial Intelligence',
    description:
      'Integrating intelligent tools and automated workflows that simplify operations and amplify creative output.',
  },
  {
    index: '04',
    title: 'Brand Development',
    description:
      'Shaping cohesive digital identities such as ApexPlus and Zangi Mart with clear positioning and authentic presentation.',
  },
  {
    index: '05',
    title: 'E-commerce Innovation',
    description:
      'Designing frictionless online storefronts and Shopify commerce experiences focused on clarity and customer trust.',
  },
  {
    index: '06',
    title: 'Global Business Ambitions',
    description:
      'Building from Pakistan with a forward-looking focus on US-oriented brands, international collaborations, and digital scale.',
  },
];

export const WHY_WORK_WITH_ME: WhyWorkItem[] = [
  {
    index: '01',
    title: 'Innovation-Driven Approach',
    description: 'Combining modern web engineering and applied AI to solve real business challenges thoughtfully.',
    icon: 'lightbulb',
  },
  {
    index: '02',
    title: 'Modern Technology Solutions',
    description: 'Building with clean, scalable foundations designed to stay maintainable as your business evolves.',
    icon: 'layers',
  },
  {
    index: '03',
    title: 'Professional Design Standards',
    description: 'Intentional layout rhythm, sharp typography, and polished responsiveness across every screen size.',
    icon: 'compass',
  },
  {
    index: '04',
    title: 'Business-Focused Development',
    description: 'Aligning every technical and visual choice directly with brand credibility and operational goals.',
    icon: 'briefcase',
  },
  {
    index: '05',
    title: 'Creative Problem Solving',
    description: 'Approaching complex digital product and e-commerce requirements with clear, practical execution.',
    icon: 'puzzle',
  },
  {
    index: '06',
    title: 'Long-Term Collaboration',
    description: 'Committed to clear communication, dependable handoffs, and ongoing partnership beyond launch.',
    icon: 'handshake',
  },
];

export const INQUIRY_SERVICE_OPTIONS: InquiryService[] = [
  'Website Development',
  'AI Automation',
  'E-commerce Development',
  'App Development',
  'Digital Marketing',
  'Graphic Designing',
  'Shopify Development',
  'General Collaboration',
];

export const INQUIRY_BUDGET_OPTIONS: InquiryBudget[] = [
  'Under $1,000',
  '$1,000 - $3,000',
  '$3,000 - $7,500',
  '$7,500 - $15,000',
  '$15,000+',
  'To Be Discussed',
];

export const OWNER_EMAILS = ['abdullahabdullah88380@gmail.com', 'whyabdullah143@gmail.com'] as const;
