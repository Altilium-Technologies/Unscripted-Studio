import { services } from '../../data/services';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';
import { ServiceCard } from './ServiceCard';

interface ServiceGridProps {
  all?: boolean;
}

export function ServiceGrid({ all = false }: ServiceGridProps) {
  const visibleServices = all ? services : services.slice(0, 4);

  return (
    <section
      className={`wrap section${all ? ' services-overview' : ''}`}
      id="services"
    >
      <SectionHeading
        title="Create without limits."
        description="Professional production for the formats that matter to you."
      >
        {!all && (
          <Button secondary to="/services#services">
            All Services
          </Button>
        )}
      </SectionHeading>

      <div className="service-grid">
        {visibleServices.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </section>
  );
}
