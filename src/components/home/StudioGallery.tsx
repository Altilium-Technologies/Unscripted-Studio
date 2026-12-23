import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { galleryItems } from '../../data/studio';
import { Button } from '../common/Button';
import { SectionHeading } from '../common/SectionHeading';
import { StudioImage } from '../common/StudioImage';

export function StudioGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const previousElement = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => ((prev ?? 0) + 1) % galleryItems.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) =>
            ((prev ?? 0) + galleryItems.length - 1) % galleryItems.length,
        );
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousElement?.focus();
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <section className="wrap section" id="studio">
      <SectionHeading
        title="Explore our studio."
        description="A space made for authentic conversations, polished visuals and creative freedom."
      >
        <Button secondary to="/facilities">
          Explore Facilities
        </Button>
      </SectionHeading>

      <div className="gallery">
        {galleryItems.map((item, index) => (
          <button
            type="button"
            onClick={() => setActiveIndex(index)}
            key={item.image}
            className={index === 0 ? 'gallery-large' : ''}
            aria-label={`View ${item.label}`}
          >
            <StudioImage
              name={item.image}
              alt={`${item.label} concept photograph`}
            />
            <span>{item.label}</span>
          </button>
        ))}
      </div>


      {activeIndex !== null && activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.label}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            ref={closeButtonRef}
            className="close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery"
          >
            <X />
          </button>
          <div onClick={(event) => event.stopPropagation()}>
            <StudioImage name={activeItem.image} alt={activeItem.label} eager />
            <div className="gallery-nav">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex + galleryItems.length - 1) %
                    galleryItems.length,
                  )
                }
              >
                Previous
              </button>
              <span>{activeItem.label}</span>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % galleryItems.length)
                }
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
