import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { SocialLinks } from '../common/SocialLinks';

export function ContactInfo() {
  const { address, email, whatsapp, mapEmbed, mapUrl } = siteConfig.contact;

  return (
    <aside className="contact-info">
      <h2>Plan your session.</h2>
      <p>
        Tell us what you&apos;re creating, and request the production setup that
        suits you.
      </p>

      <div className="contact-line">
        <MapPin />
        <div>
          <strong>Studio address</strong>
          <p>{address || 'Address to be announced'}</p>
        </div>
      </div>

      <div className="contact-line">
        <Mail />
        <div>
          <strong>Email</strong>
          <p>
            {email ? (
              <a href={`mailto:${email}`}>{email}</a>
            ) : (
              'Email to be announced'
            )}
          </p>
        </div>
      </div>

      <div className="contact-line">
        <MessageCircle />
        <div>
          <strong>WhatsApp</strong>
          <p>
            {whatsapp ? (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                Chat on WhatsApp
              </a>
            ) : (
              'Number to be announced'
            )}
          </p>
          {!whatsapp && (
            <button type="button" className="button secondary" disabled>
              Chat on WhatsApp
            </button>
          )}
        </div>
      </div>

      <SocialLinks />

      {mapEmbed ? (
        <>
          <iframe
            title="Studio location"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          {mapUrl && (
            <p style={{ marginTop: '10px' }}>
              <a
                className="textlink"
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Open in Google Maps
              </a>
            </p>
          )}
        </>
      ) : (
        <div className="map">
          <MapPin size={30} />
          <strong>Google Maps</strong>
          <p>Location will appear when the studio address is confirmed.</p>
        </div>
      )}
    </aside>
  );
}
