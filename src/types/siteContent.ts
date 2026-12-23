export type PracticeIconKey =
  | 'car'
  | 'briefcase'
  | 'shield-alert'
  | 'file-warning'
  | 'scroll-text'
  | 'scale'
  | 'landmark'
  | 'gavel';

export interface PracticeArea {
  id: string;
  title: string;
  summary: string;
  description: string;
  icon: PracticeIconKey;
  enabled: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  location: string;
  practiceArea: string;
  rating: number;
  enabled: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  email: string;
  enabled: boolean;
}

export interface SiteContent {
  brand: {
    firmName: string;
    tagline: string;
    attorneyName: string;
    statewideBadge: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  overview: {
    eyebrow: string;
    headline: string;
    bodyPrimary: string;
    bodySecondary: string;
    highlights: string[];
    founderName: string;
    founderTitle: string;
    founderCredentials: string;
    founderPhotoUrl: string;
    partnerName: string;
    partnerTitle: string;
    partnerCredentials: string;
    partnerPhotoUrl: string;
  };
  practiceAreas: PracticeArea[];
  teamSection: {
    eyebrow: string;
    headline: string;
    subheadline: string;
  };
  teamMembers: TeamMember[];
  testimonialsSection: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    disclaimer: string;
  };
  testimonials: TestimonialItem[];
  quote: {
    text: string;
    attribution: string;
    contextNote: string;
  };
  ctaBanner: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    generalEmail: string;
    directEmail: string;
    directEmailLabel: string;
    addressLine1: string;
    addressLine2: string;
    hours: string;
    responseSla: string;
    formIntro: string;
    nonConfidentialityNotice: string;
  };
  legal: {
    statewideLicensingNote: string;
    billingTermsSummary: string;
    attorneyAdvertisingNotice: string;
    copyrightText: string;
  };
}

export type ToastType = 'success' | 'info' | 'error';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}
