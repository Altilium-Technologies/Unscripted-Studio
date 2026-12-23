import { benefits } from '../../data/studio';
import { FadeIn } from '../common/FadeIn';
import { SectionHeading } from '../common/SectionHeading';

export function WhyChooseUs() {
  return (
    <section className="band">
      <div className="wrap section">
        <SectionHeading
          title="Why choose Unscripted Studios?"
          description="Everything that makes recording feel easy and professional."
        />
        <div className="why-grid">
          {benefits.map(({ title, description, icon: Icon }) => (
            <FadeIn key={title} className="why">
              <Icon size={29} />
              <h3>{title}</h3>
              <p>{description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
