import { Link } from 'react-router-dom';
import type { ServiceItem } from '../../types/service';
import { FadeIn } from '../common/FadeIn';
import { StudioImage } from '../common/StudioImage';

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon;
  const bookingUrl = `/contact?service=${encodeURIComponent(service.bookingService)}#booking`;

  return (
    <FadeIn className="service-card">
      <Link to={bookingUrl} className="media">
        <StudioImage
          name={service.image}
          alt={`${service.title} concept photograph`}
        />
      </Link>
      <div className="card-content">
        <Icon className="red" size={24} />
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>
    </FadeIn>
  );
}
