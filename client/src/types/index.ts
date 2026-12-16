export type ProgrammeCategory =
  | 'Career Guidance & Counselling'
  | 'Skill Development & Enrichment Programmes'
  | 'Emerging & In-Demand Skill Programmes'
  | 'Customised Learning Programmes'
  | 'School & Institutional Partnerships';

export type GalleryCategory =
  | 'School Drive'
  | 'Workshop'
  | 'Counselling'
  | 'Seminar'
  | 'Student Activity';

export type EnquiryType = 'Parent' | 'Student / Individual Learner' | 'School';
export type DeliveryMode = 'Offline' | 'Live Online' | 'Institutional Partnerships';
export type EnquiryStatus = 'New' | 'Contacted' | 'Enrolled';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'staff';
}

export interface Programme {
  id: number;
  title: string;
  slug: string;
  category: ProgrammeCategory;
  summary: string;
  target_group: string;
  delivery_mode: string;
  highlights: string[];
  is_published: boolean;
  sort_order: number;
  created_at: string;
}

export interface Announcement {
  id: number;
  title: string;
  message: string;
  badge_text: string;
  is_active: boolean;
  updated_at: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: GalleryCategory;
  image_url: string;
  caption: string | null;
  created_at: string;
}

export interface Enquiry {
  id: number;
  enquiry_type: EnquiryType;
  name: string;
  phone: string;
  email: string | null;
  city: string | null;
  school_name: string | null;
  coordinator_name: string | null;
  interested_programme: string | null;
  preferred_mode: DeliveryMode;
  message: string | null;
  status: EnquiryStatus;
  created_at: string;
}
