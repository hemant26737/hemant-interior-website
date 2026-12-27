export type ProjectCategory =
  | "kitchen"
  | "wardrobe"
  | "living"
  | "workstation"
  | "turnkey";

export interface HeroSlide {
  image: string;
  alt: string;
  title: string;
}

export interface TrustItem {
  value: string;
  label: string;
}

export interface SpacePill {
  num: string;
  title: string;
  desktopDesc: string;
  mobileDesc: string;
}

export interface AboutHighlight {
  title: string;
  description: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  badge: string;
  title: string;
  summary: string;
  scope: string;
  image: string;
  featured?: boolean;
}

export interface VideoItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface WhyCard {
  title: string;
  description: string;
}

export interface SiteContent {
  business: {
    brandName: string;
    brandSub: string;
    phoneDisplay: string;
    whatsappNumber: string;
    serviceAreasShort: string;
    serviceAreasFull: string;
    workingHours: string;
    footerDescription: string;
  };
  hero: {
    eyebrowDesktop: string;
    eyebrowMobile: string;
    headline: string;
    leadDesktop: string;
    leadMobile: string;
    ctaPrimary: string;
    trustItems: TrustItem[];
    slides: HeroSlide[];
  };
  spaces: SpacePill[];
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    secondaryText: string;
    quote: string;
    primaryImage: string;
    secondaryImage: string;
    highlights: AboutHighlight[];
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: ServiceItem[];
  };
  portfolioSection: {
    eyebrow: string;
    heading: string;
    projects: ProjectItem[];
  };
  videosSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: VideoItem[];
  };
  processSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  whyUsSection: {
    eyebrow: string;
    heading: string;
    description: string;
    cards: WhyCard[];
  };
  contactSection: {
    eyebrow: string;
    heading: string;
    description: string;
    locationPlaceholder: string;
  };
}

export interface CmsEnvelope {
  draft: SiteContent;
  published: SiteContent;
  updatedAt: string;
  publishedAt: string;
  hasUnpublishedChanges: boolean;
}
