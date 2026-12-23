import { CUSTOM_BOOKING_PACKAGE, plans } from '../../data/pricing';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';
import { PricingCard } from './PricingCard';

export function PricingSection() {
  return (
    <section className="wrap section pricing">
      <SectionHeading
        title="Simple & Transparent Pricing"
        description="Three configurable packages. Request a tailored quote for your session."
      />

      <div className="pricing-grid">
        {plans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} />
        ))}
      </div>

      <div className="custom">
        <div>
          <h3>Have a different project in mind?</h3>
          <p>Share your requirements for a customized production package.</p>
        </div>
        <Button
          secondary
          to={`/contact?package=${encodeURIComponent(CUSTOM_BOOKING_PACKAGE)}#booking`}
        >
          Request Custom Booking
        </Button>
      </div>
    </section>
  );
}
