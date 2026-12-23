import type { LucideIcon } from 'lucide-react';
import type { BookingServiceOption } from './booking';

export type StudioPhotoKey =
  | 'hero'
  | 'lounge'
  | 'mic'
  | 'camera'
  | 'audio'
  | 'reels'
  | 'dressing'
  | 'videoEditing';

export interface GalleryItem {
  image: StudioPhotoKey;
  label: string;
}

export interface BenefitItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: StudioPhotoKey;
  bookingService: BookingServiceOption;
  icon: LucideIcon;
}

export interface FacilityItem {
  title: string;
  description: string;
  image: StudioPhotoKey;
  icon: LucideIcon;
}

export interface PricingPlan {
  name: string;
  description: string;
  price: string;
  features: readonly string[];
  featured?: boolean;
}
