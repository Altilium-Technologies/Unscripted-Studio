import { Check } from 'lucide-react';
import type { PricingPlan } from '../../types/service';
import { Button } from '../common/Button';
import { FadeIn } from '../common/FadeIn';

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const isFeatured = Boolean(plan.featured);

  return (
    <FadeIn className={`price-card ${isFeatured ? 'featured' : ''}`.trim()}>
      <h3>{plan.name}</h3>
      <p>{plan.description}</p>
      <strong>{plan.price}</strong>
      <span className="price-note">Final rates to be provided</span>
      <ul>
        {plan.features.map((feature) => (
          <li key={feature}>
            <Check size={18} />
            {feature}
          </li>
        ))}
      </ul>
      <Button
        secondary={!isFeatured}
        to={`/contact?package=${encodeURIComponent(plan.name)}#booking`}
      >
        Book This Package
      </Button>
    </FadeIn>
  );
}
