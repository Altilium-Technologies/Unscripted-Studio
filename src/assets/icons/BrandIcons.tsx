import instagramIcon from './instagram.png';
import whatsappIcon from './whatsapp.png';
import youtubeIcon from './youtube.png';

export interface BrandIconProps {
  size?: number;
  className?: string;
}

interface ImageBrandIconProps extends BrandIconProps {
  src: string;
}

/** Render a decorative brand PNG icon at an explicit square size. */
function ImageBrandIcon({ src, size = 22, className }: ImageBrandIconProps) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className ? `brand-icon ${className}` : 'brand-icon'}
      style={{ width: size, height: size }}
    />
  );
}

export function InstagramIcon({ size = 22, className }: BrandIconProps) {
  return <ImageBrandIcon src={instagramIcon} size={size} className={className} />;
}

export function YouTubeIcon({ size = 22, className }: BrandIconProps) {
  return <ImageBrandIcon src={youtubeIcon} size={size} className={className} />;
}

export function WhatsAppIcon({ size = 20, className }: BrandIconProps) {
  return <ImageBrandIcon src={whatsappIcon} size={size} className={className} />;
}

export function LocationIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#EA4335"
        d="M12 2C7.58 2 4 5.58 4 10c0 5.45 7.2 11.45 7.51 11.7a.78.78 0 0 0 .98 0C12.8 21.45 20 15.45 20 10c0-4.42-3.58-8-8-8z"
      />
      <circle cx="12" cy="9.8" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function MailIcon({ size = 20, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#4285F4"
        d="M2 8.7V17.7c0 1 .8 1.8 1.8 1.8H7.5v-6.3L2 8.7z"
      />
      <path
        fill="#34A853"
        d="M16.5 13.2v6.3h3.7c1 0 1.8-.8 1.8-1.8V8.7l-5.5 4.5z"
      />
      <path
        fill="#EA4335"
        d="M7.5 13.2 12 16.7l4.5-3.5V7.3L12 10.8 7.5 7.3v5.9z"
      />
      <path
        fill="#FBBC04"
        d="M22 6.8c0-1.5-1.7-2.4-2.9-1.5L16.5 7.3v5.9l5.5-4.5V6.8z"
      />
      <path
        fill="#C5221F"
        d="M4.9 5.3C3.7 4.4 2 5.3 2 6.8v1.9l5.5 4.5V7.3L4.9 5.3z"
      />
    </svg>
  );
}
