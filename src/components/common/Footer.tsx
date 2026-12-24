import { Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';
import { services } from '../../data/services';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Link to="/" className="logo footer-logo">
            <img src={siteConfig.footerLogo} alt={siteConfig.logoAlt} />
          </Link>
          <p>
            A professional creative space for authentic conversations and
            high-quality content.
          </p>
          <strong>{siteConfig.tagline}</strong>
          <div className="footer-social">
            <h3>Follow Our Journey</h3>
            <SocialLinks iconSize={24} />
          </div>
        </div>

        <div>
          <h3>Explore</h3>
          {siteConfig.navLinks.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>

        <div>
          <h3>Services</h3>
          {services.map((service) => (
            <Link to="/services#services" key={service.title}>
              {service.title}
            </Link>
          ))}
        </div>

        <div>
          <h3>Connect With Us</h3>
          <p className="footer-contact-item">
            <MapPin size={18} aria-hidden="true" />
            <span>
              {siteConfig.contact.address || 'Studio address coming soon'}
            </span>
          </p>
          <p className="footer-contact-item">
            <Mail size={18} aria-hidden="true" />
            <span>
              {siteConfig.contact.email ? (
                <a href={`mailto:${siteConfig.contact.email}`}>
                  {siteConfig.contact.email}
                </a>
              ) : (
                'Email details coming soon'
              )}
            </span>
          </p>
        </div>
      </div>

      <div className="wrap copyright">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
