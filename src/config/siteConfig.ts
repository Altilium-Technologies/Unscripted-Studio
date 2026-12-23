import { publicAsset } from '../utils/publicAsset';

export interface NavLinkItem {
  label: string;
  to: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  logo: string;
  footerLogo: string;
  logoAlt: string;
  bookingPath: string;
  timezone: string;
  apiBaseUrl: string;
  navLinks: readonly NavLinkItem[];
  contact: {
    email: string;
    whatsapp: string;
    address: string;
    mapEmbed: string;
    mapUrl: string;
  };
  socials: {
    instagram: string;
    youtube: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Unscripted Studios',
  tagline: 'Every Great Story Deserves to Be Heard.',
  logo: publicAsset('logo.jpeg'),
  footerLogo: publicAsset('logo.png'),
  logoAlt: 'Unscripted Studios official logo',
  bookingPath: '/contact#booking',
  timezone: 'Asia/Kolkata',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Pricing', to: '/pricing' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' },
  ],
  contact: {
    email: import.meta.env.VITE_STUDIO_EMAIL || '',
    whatsapp: import.meta.env.VITE_STUDIO_WHATSAPP || '',
    address:
      import.meta.env.VITE_STUDIO_ADDRESS ||
      '97-B, 4th Main Rd, nr. Ayyapaswamy Temple, Vijaya Bank Layout, Bilekahalli, Bengaluru, Karnataka 560076',
    mapEmbed:
      import.meta.env.VITE_STUDIO_MAP_EMBED ||
      'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sAltilium+House,+Vijaya+Bank+Layout,+Bilekahalli,+Bengaluru,+Karnataka+560076!6i16',
    mapUrl:
      import.meta.env.VITE_STUDIO_MAP_URL ||
      'https://share.google/0fxUwzgCfrcL5XuXn',
  },
  socials: {
    instagram: import.meta.env.VITE_STUDIO_INSTAGRAM ?? '',
    youtube: import.meta.env.VITE_STUDIO_YOUTUBE ?? '',
  },
};
