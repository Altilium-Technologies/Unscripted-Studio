import type { PricingPlan } from '../types/service';

export const CUSTOM_BOOKING_PACKAGE = 'Custom booking';

export const plans: readonly PricingPlan[] = [
  {
    name: 'Podcast Starter',
    description: 'For getting your story off the ground.',
    price: 'Starting at ₹XXXX',
    features: [
      'Studio access',
      'Professional podcast microphones',
      'Basic lighting setup',
      'Audio recording',
      'Recording assistance',
    ],
  },
  {
    name: 'Professional Podcast',
    description: 'For polished audio and video production.',
    price: 'Starting at ₹XXXX',
    featured: true,
    features: [
      'Everything in Podcast Starter',
      'Multicamera recording',
      '4K UHD video recording',
      'Professional lighting',
      'Audio mastering',
    ],
  },
  {
    name: 'Premium Content Studio',
    description: 'For creators with a bigger vision.',
    price: 'Starting at ₹XXXX',
    features: [
      'Everything in Professional Podcast',
      'Reels and short-form content shooting',
      'Premium studio setup and props',
      'Advanced production assistance',
      'Custom recording requirements',
    ],
  },
];
