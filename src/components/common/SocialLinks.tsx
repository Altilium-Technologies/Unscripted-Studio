import { Instagram, Youtube } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function SocialLinks() {
  const links = [
    { label: 'Instagram', url: siteConfig.socials.instagram, Icon: Instagram },
    { label: 'YouTube', url: siteConfig.socials.youtube, Icon: Youtube },
  ];

  return (
    <div className="socials">
      {links.map(({ label, url, Icon }) =>
        url ? (
          <a
            key={label}
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
          >
            <Icon />
          </a>
        ) : (
          <span
            key={label}
            title={`${label} link pending`}
            aria-label={`${label} link pending`}
          >
            <Icon />
          </span>
        ),
      )}
    </div>
  );
}
