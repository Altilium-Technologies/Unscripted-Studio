import { CallToAction } from '../components/common/CallToAction';
import { PageHero } from '../components/common/PageHero';
import { PricingSection } from '../components/pricing/PricingSection';
import { useSEO } from '../hooks/useSEO';

export function Pricing() {
  useSEO({
    title: 'Pricing & Packages',
    description: 'Explore three flexible studio packages and request a quote.',
  });

  return (
    <>
      <PageHero
        title="Simple & Transparent Pricing"
        description="Choose the production package that fits your vision."
        image="audio"
      />
      <PricingSection />
      <CallToAction />
    </>
  );
}
