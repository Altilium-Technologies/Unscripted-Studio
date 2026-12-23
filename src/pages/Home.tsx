import { BlogSection } from '../components/blog/BlogSection';
import { FacilityPreview } from '../components/home/FacilityPreview';
import { Hero } from '../components/home/Hero';
import { ServiceGrid } from '../components/services/ServiceGrid';
import { useSEO } from '../hooks/useSEO';

export function Home() {
  useSEO({
    title: 'Premium Podcast & Content Studio',
    description:
      'Professional podcast recording, reels production and digital content creation.',
  });

  return (
    <>
      <Hero />
      <ServiceGrid />
      <FacilityPreview />
      <BlogSection preview />
    </>
  );
}
