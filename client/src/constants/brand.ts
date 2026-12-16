import type {
  DeliveryMode,
  EnquiryStatus,
  EnquiryType,
  GalleryCategory,
  ProgrammeCategory,
} from '../types';

export const BRAND = {
  name: 'Winsteps Academy',
  initiative: 'An Initiative of RK Infowork Solutions',
  tagline: 'Learn Today. Lead Tomorrow.',
  heroHeadline: 'Empowering Students. Enabling Learners. Shaping Futures.',
  heroSubtext:
    'A comprehensive learning and development platform for every learner — at every stage of life.',
  footerSlogan: "Let's Build Future-Ready Generations Together!",
  helpline: '9952107335',
  telHref: 'tel:+919952107335',
  whatsappHref:
    'https://wa.me/919952107335?text=Hello%20Winsteps%20Academy%2C%20I%20would%20like%20to%20enquire%20about%20your%20programmes.',
};

export const CORE_PILLARS = [
  {
    title: 'Career Guidance',
    description:
      'Scientific aptitude profiling, stream selection & personalised career roadmaps for Classes 8–12.',
  },
  {
    title: 'Skill Development',
    description:
      'Structured phonics, spoken English, Abacus, Vedic Maths, coding & communication mastery.',
  },
  {
    title: 'Personal Growth',
    description:
      'Public speaking, leadership, critical thinking & confidence-building across age groups.',
  },
  {
    title: 'Future-Ready Learning',
    description:
      'Practical AI tools, robotics, STEM, app development, financial literacy & design thinking.',
  },
];

export const PROGRAMME_CATEGORIES: ProgrammeCategory[] = [
  'Career Guidance & Counselling',
  'Skill Development & Enrichment Programmes',
  'Emerging & In-Demand Skill Programmes',
  'Customised Learning Programmes',
  'School & Institutional Partnerships',
];

export const VERTICAL_META: Record<
  ProgrammeCategory,
  {
    shortTitle: string;
    subtitle: string;
    accentBadge: string;
    borderTop: string;
  }
> = {
  'Career Guidance & Counselling': {
    shortTitle: 'Career Guidance',
    subtitle: 'Discover Your Potential. Make Informed Career Choices.',
    accentBadge: 'bg-sky-50 text-sky-700 border-sky-200',
    borderTop: 'border-t-sky-500',
  },
  'Skill Development & Enrichment Programmes': {
    shortTitle: 'Skill Development',
    subtitle: 'Go Beyond Academics. Develop Skills That Matter.',
    accentBadge: 'bg-gold-50 text-gold-600 border-gold-200',
    borderTop: 'border-t-gold-500',
  },
  'Emerging & In-Demand Skill Programmes': {
    shortTitle: 'Emerging Skills',
    subtitle: "Stay Ahead. Learn What's Next.",
    accentBadge: 'bg-navy-50 text-navy-700 border-navy-200',
    borderTop: 'border-t-navy-700',
  },
  'Customised Learning Programmes': {
    shortTitle: 'Customised Learning',
    subtitle: 'Your Goals. Your Interests. Your Learning Journey.',
    accentBadge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    borderTop: 'border-t-emerald-500',
  },
  'School & Institutional Partnerships': {
    shortTitle: 'School Partnerships',
    subtitle: 'Collaborating to Create Better Learning.',
    accentBadge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    borderTop: 'border-t-indigo-600',
  },
};

export const DELIVERY_MODES: {
  mode: DeliveryMode;
  title: string;
  description: string;
}[] = [
  {
    mode: 'Offline',
    title: 'Offline Classroom Batches',
    description:
      'Interactive in-person mentor guidance, hands-on activities, and small-batch peer learning.',
  },
  {
    mode: 'Live Online',
    title: 'Live Online Sessions',
    description:
      'Real-time instructor-led classes with personalised feedback from anywhere.',
  },
  {
    mode: 'Institutional Partnerships',
    title: 'Institutional Partnerships',
    description:
      'On-campus school drives, student enrichment workshops & faculty development programmes.',
  },
];

export const LEARNER_SEGMENTS = [
  {
    label: 'Children',
    detail: 'Phonics, Abacus, Spoken English & foundational thinking',
  },
  {
    label: 'Students (Classes 8–12)',
    detail: 'Aptitude profiling, stream selection & college guidance',
  },
  {
    label: 'Parents',
    detail: 'Collaborative parent–student career counselling sessions',
  },
  {
    label: 'Individual Learners',
    detail: 'Customised upskilling, AI tools & communication modules',
  },
  {
    label: 'Schools & Institutions',
    detail: 'Campus career drives, STEM workshops & teacher training',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'School Drive',
  'Workshop',
  'Counselling',
  'Seminar',
  'Student Activity',
];

export const ENQUIRY_TYPES: EnquiryType[] = [
  'Parent',
  'Student / Individual Learner',
  'School',
];

export const ENQUIRY_STATUSES: EnquiryStatus[] = ['New', 'Contacted', 'Enrolled'];
