import { InstagramIcon, YouTubeIcon } from '../../assets/icons/BrandIcons';
import { siteConfig } from '../../config/siteConfig';

interface SocialLinksProps {
  iconSize?: number;
}

export function SocialLinks({ iconSize }: SocialLinksProps) {
  const links = [
    { label: 'Instagram', url: siteConfig.socials.instagram, Icon: InstagramIcon },
    { label: 'YouTube', url: siteConfig.socials.youtube, Icon: YouTubeIcon },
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
            <Icon size={iconSize} />
          </a>
        ) : (
          <span
            key={label}
            title={`${label} link pending`}
            aria-label={`${label} link pending`}
          >
            <Icon size={iconSize} />
          </span>
        ),
      )}
    </div>
  );
}
