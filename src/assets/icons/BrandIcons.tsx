import { useId } from 'react';

export interface BrandIconProps {
  size?: number;
  className?: string;
}

export function InstagramIcon({ size = 22, className }: BrandIconProps) {
  const gradientId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5.5"
        fill={`url(#${gradientId})`}
      />
      <rect
        x="5.75"
        y="5.75"
        width="12.5"
        height="12.5"
        rx="3.6"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
      />
      <circle cx="15.85" cy="8.15" r="0.95" fill="#ffffff" />
    </svg>
  );
}

export function YouTubeIcon({ size = 22, className }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        fill="#FF0000"
        d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.87.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81z"
      />
      <path fill="#FFFFFF" d="M9.6 15.57V8.43L15.85 12 9.6 15.57z" />
    </svg>
  );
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
