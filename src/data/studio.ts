import {
  AudioLines,
  Camera,
  HandHelping,
  MessageSquare,
  Sparkles,
  Wind,
} from 'lucide-react';
import type {
  BenefitItem,
  GalleryItem,
  StudioPhotoKey,
} from '../types/service';

export const photos: Record<StudioPhotoKey, string> = {
  hero: '/images/studio/hero.webp',
  lounge: '/images/studio/lounge.webp',
  mic: '/images/facilities/mic.webp',
  camera: '/images/facilities/camera.webp',
  audio: '/images/services/audio.webp',
  reels: '/images/services/reels.webp',
  dressing: '/images/facilities/dressing.webp',
  videoEditing: '/images/facilities/video-editing.png',
};

export const galleryItems: readonly GalleryItem[] = [
  { image: 'lounge', label: 'Conversation lounge' },
  { image: 'mic', label: 'Professional microphones' },
  { image: 'camera', label: 'Multi-camera production' },
];

export const benefits: readonly BenefitItem[] = [
  {
    title: 'Professional Studio Environment',
    description:
      'A comfortable, air-conditioned, soundproof recording environment.',
    icon: Wind,
  },
  {
    title: 'High-Quality Production',
    description:
      'Professional audio and video equipment for premium content.',
    icon: AudioLines,
  },
  {
    title: 'Thoughtful Guest Curation',
    description:
      'A carefully considered approach to meaningful conversations and engaging content.',
    icon: MessageSquare,
  },
  {
    title: 'Expert Production Assistance',
    description: 'Dedicated assistance throughout your recording session.',
    icon: HandHelping,
  },
  {
    title: 'Multi-Camera Recording',
    description:
      'Capture every conversation from multiple professional camera angles.',
    icon: Camera,
  },
  {
    title: 'Creative Flexibility',
    description:
      'A versatile setup for podcasts, interviews, reels, and content creation.',
    icon: Sparkles,
  },
];
