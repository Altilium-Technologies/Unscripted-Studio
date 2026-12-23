import { Button } from '../common/Button';
import { StudioImage } from '../common/StudioImage';

export function Hero() {
  return (
    <section className="hero wrap">
      <div className="hero-top">
        <div className="hero-text">
          <div className="hero-label">
            <span /> Podcast &amp; content production studio
          </div>
          <h1>
            Your Voice.
            <br />
            Your Story.
            <br />
            <em>Our Studio.</em>
          </h1>
          <p>
            Step into a space where ideas turn into conversations and
            conversations turn into powerful content. Unscripted Studios is
            your creative destination for professional podcast recording, reels
            production, and digital content creation.
          </p>
          <div className="actions">
            <Button>Book Your Session</Button>
            <Button secondary to="/about#studio">
              Explore Our Studio
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <StudioImage
            name="hero"
            alt="Illustrative premium podcast studio with two armchairs, microphones and cinema camera"
            eager
          />
          <div className="image-accent" />
        </div>
      </div>
    </section>
  );
}
