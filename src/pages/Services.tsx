import { CallToAction } from '../components/common/CallToAction';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { FacilityCard } from '../components/services/FacilityCard';
import { ServiceGrid } from '../components/services/ServiceGrid';
import { facilities } from '../data/facilities';
import { useSEO } from '../hooks/useSEO';

export function Services() {
  useSEO({
    title: 'Services & Facilities',
    description:
      'Professional production services, soundproof studio spaces, and recording equipment.',
  });

  return (
    <>
      <PageHero
        title="Everything You Need. All Under One Roof."
        description="Thoughtfully designed spaces and equipment for professional content."
        image="camera"
      />
      <ServiceGrid all />
      <section className="wrap section facility-section">
        <SectionHeading
          title="What We Provide"
          description="Professional spaces, premium equipment, and seamless production support."
        />
        <div className="facility-grid">
          {facilities.map((facility) => (
            <FacilityCard key={facility.title} facility={facility} />
          ))}
        </div>
      </section>

    </>
  );
}
