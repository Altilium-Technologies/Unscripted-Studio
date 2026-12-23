import { PageHero } from '../components/common/PageHero';
import { AboutPreview } from '../components/home/AboutPreview';
import { StudioGallery } from '../components/home/StudioGallery';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { useSEO } from '../hooks/useSEO';

export function About() {
  useSEO({
    title: 'About',
    description:
      'More than just a studio for storytellers, creators and brands.',
  });

  return (
    <>
      <PageHero
        title="More Than Just a Studio"
        description="A creative home for your next great story."
        image="lounge"
      />
      <AboutPreview />
      <WhyChooseUs />
      <StudioGallery />
    </>
  );
}
