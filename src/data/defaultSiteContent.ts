import { SiteContent } from '../types/siteContent';

export const defaultSiteContent: SiteContent = {
  brand: {
    firmName: 'RAWLINS ADAMS LAW FIRM, PLLC',
    tagline: 'Texas Boutique Litigation & Estate Planning',
    attorneyName: 'Jonathan Rawlins',
    statewideBadge: 'Texas Statewide Representation',
  },
  hero: {
    eyebrow: "Dallas, Texas · Plaintiff's Litigation & Estate Planning",
    headline: 'Honest, Candid Legal Representation',
    subheadline:
      'Boutique legal counsel delivering straightforward advice, responsive advocacy, and disciplined representation for individuals, families, and businesses across Texas.',
    primaryCtaLabel: 'Schedule a Consultation',
    secondaryCtaLabel: '(972) 372-0766',
  },
  overview: {
    eyebrow: 'About the Firm',
    headline: 'Direct Attorney Attention Without Big-Firm Overhead',
    bodyPrimary:
      'Led by partners Jonathan Rawlins and Taylor Adams, Rawlins Adams Law Firm, PLLC serves clients throughout Texas from our principal office in Dallas. We focus on clear communication, honest case evaluations, and practical strategies aligned with your goals and budget.',
    bodySecondary:
      'Whether you are pursuing compensation after an accident, challenging an unfair insurance carrier decision, organizing a new Texas business, or preparing a will to protect your family, you receive candid counsel from day one.',
    highlights: [
      'Free initial consultation to evaluate scope, strategy, and options',
      'Direct access to your attorney—never passed off to a call center',
      'Flexible hourly or contingency structures matched to the matter',
      'Statewide representation across Texas courts and negotiations',
    ],
    founderName: 'Jonathan Rawlins',
    founderTitle: 'Founder & Managing Partner',
    founderCredentials: 'Licensed in Texas · Principal Office in Dallas',
    founderPhotoUrl: '',
    partnerName: 'Taylor Adams',
    partnerTitle: 'Partner',
    partnerCredentials: 'Licensed in Texas · Principal Office in Dallas',
    partnerPhotoUrl: '',
  },
  practiceAreas: [
    {
      id: 'diminished-value',
      title: 'Diminished Value',
      summary:
        'Recover the lost market value your vehicle suffers even after quality collision repairs.',
      description:
        'Even when your car is properly repaired after an accident, an accident history almost certainly lowers its resale value. We pursue diminished value claims against insurers to recover that real market loss.',
      icon: 'car',
      enabled: true,
    },
    {
      id: 'business-organization',
      title: 'Business Organization',
      summary:
        'Entity formation, liability protection, and clear operating agreements for Texas businesses.',
      description:
        'Launching a company requires more than state filings. We structure LLCs and corporations with tailored operating agreements designed to protect your personal assets and prevent costly ownership disputes.',
      icon: 'briefcase',
      enabled: true,
    },
    {
      id: 'personal-injury',
      title: 'Personal Injury',
      summary:
        'Dedicated representation for injury victims seeking recovery for medical bills and pain and suffering.',
      description:
        "When another party's negligence causes serious injury, we advocate for you so you can focus on healing. We work to help you recover fair compensation for medical care, lost income, and pain and suffering.",
      icon: 'shield-alert',
      enabled: true,
    },
    {
      id: 'insurance-disputes',
      title: 'Insurance Disputes',
      summary:
        'Standing up to insurance carriers over wrongful denials, delays, and underpaid claims.',
      description:
        'Policyholders deserve the protection they paid for. We represent clients in disputes against insurance carriers involving loss of life, personal injury, and property damage claims.',
      icon: 'file-warning',
      enabled: true,
    },
    {
      id: 'wills',
      title: 'Wills',
      summary:
        'Straightforward wills that protect your estate and minimize probate friction for loved ones.',
      description:
        'A well-drafted will ensures your assets transfer according to your wishes. We help Texas individuals and families create clear estate plans that reduce probate delays, costs, and uncertainty.',
      icon: 'scroll-text',
      enabled: true,
    },
  ],
  teamSection: {
    eyebrow: 'Our Team',
    headline: 'Dedicated Legal Professionals Serving Texas',
    subheadline:
      'Meet the people behind Rawlins Adams Law Firm, PLLC—committed to responsive communication, thorough preparation, and candid client advocacy.',
  },
  teamMembers: [
    {
      id: 'member-1',
      name: 'Jonathan Rawlins',
      role: 'Founder & Managing Partner',
      bio: 'Leads litigation and estate planning matters statewide across Texas with a focus on straightforward counsel and disciplined advocacy.',
      photoUrl: '',
      linkedinUrl: 'https://www.linkedin.com',
      twitterUrl: '',
      email: 'JRawlins@RawFirm.com',
      enabled: true,
    },
    {
      id: 'member-taylor-adams',
      name: 'Taylor Adams',
      role: 'Partner',
      bio: 'Dedicated Texas attorney partnering closely with clients on strategic representation, dispute resolution, and tailored legal solutions.',
      photoUrl: '',
      linkedinUrl: 'https://www.linkedin.com',
      twitterUrl: '',
      email: 'info@rawfirm.com',
      enabled: true,
    },
    {
      id: 'member-2',
      name: 'Senior Litigation Paralegal',
      role: 'Case Management & Insurance Claims',
      bio: 'Coordinates diminished value documentation, medical records, and insurer correspondence so every file stays on schedule.',
      photoUrl: '',
      linkedinUrl: 'https://www.linkedin.com',
      twitterUrl: '',
      email: 'info@rawfirm.com',
      enabled: true,
    },
    {
      id: 'member-3',
      name: 'Client Intake Specialist',
      role: 'Client Relations & Scheduling',
      bio: 'Guides prospective clients through initial consultations and ensures inquiries are answered within one business day.',
      photoUrl: '',
      linkedinUrl: 'https://www.linkedin.com',
      twitterUrl: '',
      email: 'info@rawfirm.com',
      enabled: true,
    },
  ],
  testimonialsSection: {
    eyebrow: 'Client Experiences',
    headline: 'Trusted by Individuals, Families & Business Owners Across Texas',
    subheadline:
      'Every matter receives direct attorney attention, honest case evaluation, and responsive communication from start to finish.',
    disclaimer:
      'Client testimonials reflect individual experiences; prior results do not guarantee a similar outcome.',
  },
  testimonials: [
    {
      id: 't-1',
      quote:
        'After my vehicle was repaired following a rear-end collision, the insurer offered nothing for the drop in resale value. Jonathan explained the diminished value process clearly, handled every negotiation, and recovered what the car actually lost.',
      clientName: 'Marcus T.',
      location: 'Dallas, TX',
      practiceArea: 'Diminished Value',
      rating: 5,
      enabled: true,
    },
    {
      id: 't-2',
      quote:
        'When we launched our LLC, we wanted more than generic online forms. Rawlins Adams Law Firm drafted a clear operating agreement tailored to our partnership and walked us through every liability protection step in plain English.',
      clientName: 'Elena & David R.',
      location: 'Plano, TX',
      practiceArea: 'Business Organization',
      rating: 5,
      enabled: true,
    },
    {
      id: 't-3',
      quote:
        'Our property damage claim had been stalled for months by our insurance carrier. Having an attorney who returned calls within one business day and stood firm against the adjuster made all the difference.',
      clientName: 'Sandra K.',
      location: 'Fort Worth, TX',
      practiceArea: 'Insurance Disputes',
      rating: 5,
      enabled: true,
    },
    {
      id: 't-4',
      quote:
        'Preparing our family wills felt overwhelming until we met with Jonathan. He gave us candid advice, kept the process straightforward, and gave us real peace of mind knowing our estate plan is properly structured for Texas probate.',
      clientName: 'Robert H.',
      location: 'Austin, TX',
      practiceArea: 'Wills',
      rating: 5,
      enabled: true,
    },
  ],
  quote: {
    text: 'Discourage litigation. Persuade your neighbor to compromise whenever you can. As a peacemaker the lawyer has a superior opportunity of being a good man. There will still be business enough.',
    attribution: 'Abraham Lincoln',
    contextNote: 'Guiding our commitment to candid counsel and practical resolution.',
  },
  ctaBanner: {
    eyebrow: 'Free Initial Consultation · Statewide Texas Counsel',
    headline: 'Get Honest, Candid Answers About Your Case Today',
    subheadline:
      'Do not navigate insurance adjusters, injury claims, or critical legal decisions alone. Speak directly with attorney Jonathan Rawlins and receive a clear assessment within one business day.',
    primaryCtaLabel: 'Schedule Your Free Consultation',
    secondaryCtaLabel: 'Call (972) 372-0766 Now',
  },
  contact: {
    phoneDisplay: '(972) 372-0766',
    phoneHref: 'tel:9723720766',
    generalEmail: 'info@rawfirm.com',
    directEmail: 'JRawlins@RawFirm.com',
    directEmailLabel: 'Direct Attorney Contact (Jonathan Rawlins)',
    addressLine1: '12801 N. Central Expy, Ste 360',
    addressLine2: 'Dallas, TX 75243',
    hours: 'Monday – Friday, 8:30 AM – 5:30 PM CST',
    responseSla: 'All inquiries are answered within 1 business day.',
    formIntro:
      'Share a brief overview of your legal matter. Our team will review your inquiry and respond within one business day.',
    nonConfidentialityNotice:
      'Important Notice: Submitting this form does not create an attorney-client relationship. Please do not include confidential or sensitive details in your initial message. If Rawlins Adams Law Firm, PLLC represents an opposing party, we may have a duty to disclose unsolicited information to our existing client.',
  },
  legal: {
    statewideLicensingNote:
      'Licensed in Texas. Principal office in Dallas, serving clients statewide across Texas.',
    billingTermsSummary:
      'Depending on the nature of your matter, Rawlins Adams Law Firm, PLLC offers hourly or contingency fee arrangements. Applicable retainers are payable upfront. Final statements include pass-through case expenses such as copies, court filing fees, couriers, and third-party legal research tools.',
    attorneyAdvertisingNotice:
      'Attorney Advertising. The information on this website is for general informational purposes only, does not constitute legal advice, and does not establish an attorney-client relationship. Prior results do not guarantee a similar outcome.',
    copyrightText: '© 2026 Rawlins Adams Law Firm, PLLC. All rights reserved.',
  },
};
