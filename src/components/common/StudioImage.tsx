import { photos } from '../../data/studio';
import type { StudioPhotoKey } from '../../types/service';

interface StudioImageProps {
  name: StudioPhotoKey;
  alt?: string;
  className?: string;
  eager?: boolean;
}

export function StudioImage({
  name,
  alt = '',
  className = '',
  eager = false,
}: StudioImageProps) {
  return (
    <img
      className={className}
      src={photos[name]}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
