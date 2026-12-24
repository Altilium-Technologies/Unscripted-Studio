import {
  LocationIcon,
  MailIcon,
  WhatsAppIcon,
} from '../../assets/icons/BrandIcons';
import { siteConfig } from '../../config/siteConfig';
import { formatWhatsApp } from '../../utils/contact';
import { SocialLinks } from '../common/SocialLinks';

export function ContactInfo() {
  const { address, email, whatsapp, mapEmbed, mapUrl } = siteConfig.contact;
  const whatsappInfo = formatWhatsApp(whatsapp);

  return (
    <aside className="contact-info">
      <h2>Plan your session.</h2>
      <p>
        Tell us what you&apos;re creating, and request the production setup that
        suits you.
      </p>

      <div className="contact-line">
        <LocationIcon />
        <div>
          <strong>Studio address</strong>
          <p>{address || 'Address to be announced'}</p>
        </div>
      </div>

      <div className="contact-line">
        <MailIcon />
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
        <WhatsAppIcon />
        <div>
          <strong>WhatsApp</strong>
          <p>
            {whatsappInfo ? (
              <a href={whatsappInfo.telUrl}>{whatsappInfo.display}</a>
            ) : (
              'Number to be announced'
            )}
          </p>
          {whatsappInfo ? (
            <a
              className="button secondary"
              href={whatsappInfo.waUrl}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          ) : (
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
          <LocationIcon size={30} />
          <strong>Google Maps</strong>
          <p>Location will appear when the studio address is confirmed.</p>
        </div>
      )}
    </aside>
  );
}
