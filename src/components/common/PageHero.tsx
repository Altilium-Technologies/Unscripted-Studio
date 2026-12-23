import type { StudioPhotoKey } from '../../types/service';
import { StudioImage } from './StudioImage';

interface PageHeroProps {
  title: string;
  description: string;
  image: StudioPhotoKey;
}

export function PageHero({ title, description, image }: PageHeroProps) {
  return (
    <section className="wrap page-hero">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      <div>
        <StudioImage name={image} alt="Studio concept photography" eager />
      </div>
    </section>
  );
}
