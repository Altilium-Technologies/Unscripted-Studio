import type { FacilityItem } from '../../types/service';
import { FadeIn } from '../common/FadeIn';
import { StudioImage } from '../common/StudioImage';

interface FacilityCardProps {
  facility: FacilityItem;
}

export function FacilityCard({ facility }: FacilityCardProps) {
  const Icon = facility.icon;

  return (
    <FadeIn className="service-card">
      <div className="media">
        <StudioImage
          name={facility.image}
          alt={`${facility.title} concept photograph`}
        />
      </div>
      <div className="card-content">
        <Icon className="red" size={25} />
        <h3>{facility.title}</h3>
        <p>{facility.description}</p>
      </div>
    </FadeIn>
  );
}
