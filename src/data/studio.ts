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
import { publicAsset } from '../utils/publicAsset';

export const photos: Record<StudioPhotoKey, string> = {
  hero: publicAsset('images/studio/hero.webp'),
  lounge: publicAsset('images/studio/lounge.webp'),
  mic: publicAsset('images/facilities/mic.webp'),
  camera: publicAsset('images/facilities/camera.webp'),
  audio: publicAsset('images/services/audio.webp'),
  reels: publicAsset('images/services/reels.webp'),
  dressing: publicAsset('images/facilities/dressing.webp'),
  videoEditing: publicAsset('images/facilities/video-editing.png'),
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
