import {
  AudioLines,
  Camera,
  Clapperboard,
  Film,
  Mic2,
  Radio,
  Sparkles,
  Video,
} from 'lucide-react';
import type {
  BookingDurationOption,
  BookingServiceOption,
} from '../types/booking';
import type { ServiceItem } from '../types/service';

export const services: readonly ServiceItem[] = [
  {
    title: 'Podcast Shooting',
    description: 'Professional audio and video podcast recording.',
    image: 'lounge',
    bookingService: 'Podcast Shooting',
    icon: Mic2,
  },
  {
    title: 'Reels Shooting',
    description:
      'Short-form vertical content for Instagram, YouTube Shorts and other platforms.',
    image: 'reels',
    bookingService: 'Reels Shooting',
    icon: Film,
  },
  {
    title: 'Video Interviews',
    description: 'Professional interview and conversation recording.',
    image: 'hero',
    bookingService: 'Video Interview',
    icon: Video,
  },
  {
    title: 'YouTube Content Production',
    description: 'Long-form video content creation.',
    image: 'camera',
    bookingService: 'YouTube Production',
    icon: Clapperboard,
  },
  {
    title: 'Multicam Recording',
    description: 'Multiple camera angles for dynamic content.',
    image: 'camera',
    bookingService: 'Other',
    icon: Camera,
  },
  {
    title: 'Live Streaming',
    description: 'Professional multicamera UHD streaming.',
    image: 'audio',
    bookingService: 'Live Streaming',
    icon: Radio,
  },
  {
    title: 'Audio Recording & Mastering',
    description: 'Clean, polished, high-quality audio.',
    image: 'mic',
    bookingService: 'Other',
    icon: AudioLines,
  },
  {
    title: 'Brand & Promotional Videos',
    description: 'Video production for businesses and personal brands.',
    image: 'reels',
    bookingService: 'Other',
    icon: Sparkles,
  },
];

export const bookingServices: readonly BookingServiceOption[] = [
  'Podcast Shooting',
  'Reels Shooting',
  'Video Interview',
  'YouTube Production',
  'Live Streaming',
  'Other',
];

export const bookingDurations: readonly BookingDurationOption[] = [
  '1 hour',
  '2 hours',
  '3 hours',
  '4 hours',
  'Half day',
  'Full day',
  'Not sure yet',
];
