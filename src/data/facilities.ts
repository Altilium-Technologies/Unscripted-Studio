import {
  Armchair,
  Camera,
  Headphones,
  Layers,
  Lightbulb,
  Mic2,
  Radio,
  Scissors,
  Shirt,
  SlidersHorizontal,
  Sparkles,
  Wind,
} from 'lucide-react';
import type { FacilityItem } from '../types/service';

export const facilities: readonly FacilityItem[] = [
  {
    title: 'Air-Conditioned & Soundproof Studio',
    description: 'Comfortable acoustic control for focused conversations.',
    image: 'lounge',
    icon: Wind,
  },
  {
    title: 'Professional Podcast Microphones',
    description: 'Capture voices with clarity and presence.',
    image: 'mic',
    icon: Mic2,
  },
  {
    title: 'Expert Audio Mastering',
    description: 'Balanced, polished sound ready for your audience.',
    image: 'audio',
    icon: SlidersHorizontal,
  },
  {
    title: 'Dedicated Dressing Room with Mirror',
    description: 'A private place to prepare for camera.',
    image: 'dressing',
    icon: Shirt,
  },
  {
    title: 'Professional Editing Services',
    description:
      'Professional video editing and post-production for polished content.',
    image: 'videoEditing',
    icon: Scissors,
  },
  {
    title: 'Professional Lighting Equipment',
    description: 'Shape the mood and look of every recording.',
    image: 'reels',
    icon: Lightbulb,
  },
  
  // {
  //   title: 'Seamless Paper Backdrops',
  //   description: 'A clean, versatile canvas for visual content.',
  //   image: 'reels',
  //   icon: Layers,
  // },
  {
    title: 'Studio Props and Decor',
    description: 'Thoughtful styling for distinctive productions.',
    image: 'lounge',
    icon: Sparkles,
  },
  {
    title: 'Audio and Video Recording Assistance',
    description: 'Dedicated technical support during your session.',
    image: 'audio',
    icon: Headphones,
  },
  {
    title: 'Multicam UHD Streaming',
    description: 'Professional multicamera live production.',
    image: 'camera',
    icon: Radio,
  },
  {
    title: 'Professional 4K UHD Cameras',
    description: 'Cinematic detail from multiple perspectives.',
    image: 'camera',
    icon: Camera,
  },
  {
    title: 'Premium Multiple Sofas and Seating Arrangements',
    description: 'Flexible seating for every conversation format.',
    image: 'hero',
    icon: Armchair,
  },
  
];

export const facilityHighlights: readonly FacilityItem[] = [
  facilities[0],
  facilities[1],
  facilities[3],
  facilities[9],
];
