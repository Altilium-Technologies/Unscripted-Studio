import { BookingForm } from '../components/booking/BookingForm';
import { ContactInfo } from '../components/booking/ContactInfo';
import { PageHero } from '../components/common/PageHero';
import { useSEO } from '../hooks/useSEO';

export function Contact() {
  useSEO({
    title: 'Contact & Book a Session',
    description: 'Send a recording inquiry to Unscripted Studios.',
  });

  return (
    <>
      <PageHero
        title="Let's Create Something Great Together."
        description="Tell us your vision, and let's plan your next production."
        image="lounge"
      />
      <div className="wrap section contact-grid">
        <ContactInfo />
        <BookingForm />
      </div>
    </>
  );
}
