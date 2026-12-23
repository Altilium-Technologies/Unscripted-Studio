import { Button } from '../common/Button';
import { FadeIn } from '../common/FadeIn';
import { StudioImage } from '../common/StudioImage';

export function AboutPreview() {
  return (
    <section className="wrap section about-split">
      <FadeIn className="about-photo">
        <StudioImage
          name="reels"
          alt="Concept studio set with seamless backdrop and lighting"
        />
      </FadeIn>
      <FadeIn>
        <h2>More Than Just a Studio</h2>
        <p>
          Unscripted Studios is a creative space built for storytellers,
          creators, entrepreneurs, and brands. We provide a professional
          environment where ideas come to life through authentic conversations
          and high-quality visual storytelling.
        </p>
        <p>
          Our goal is to make content creation simple, comfortable, and
          professional by combining modern recording equipment, thoughtfully
          designed spaces, and expert production assistance.
        </p>
        <Button secondary to="/facilities">
          Discover Our Studio
        </Button>
      </FadeIn>
    </section>
  );
}
