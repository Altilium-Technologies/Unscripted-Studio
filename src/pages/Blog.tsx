import { BlogSection } from '../components/blog/BlogSection';
import { PageHero } from '../components/common/PageHero';
import { useSEO } from '../hooks/useSEO';

export function Blog() {
  useSEO({
    title: 'Stories, Ideas & Insights',
    description:
      'Practical tips on podcasting, content creation and video production.',
  });

  return (
    <>
      <PageHero
        title="Stories, Ideas & Insights"
        description="Practical ideas for storytellers, creators and producers."
        image="mic"
      />
      <BlogSection />
    </>
  );
}
