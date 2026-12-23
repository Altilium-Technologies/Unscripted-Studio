import { Check } from 'lucide-react';
import { facilityHighlights } from '../../data/facilities';
import { Button } from '../common/Button';
import { StudioImage } from '../common/StudioImage';

export function FacilityPreview() {
  return (
    <section className="dark-band">
      <div className="wrap facility-preview">
        <div>
          <h2>
            Everything You Need.
            <br />
            All Under One Roof.
          </h2>
          <p>
            From soundproof spaces to 4K cameras and expert production
            assistance, focus on your story while the studio supports your
            craft.
          </p>
          <ul>
            {facilityHighlights.map((facility) => (
              <li key={facility.title}>
                <Check size={19} />
                {facility.title}
              </li>
            ))}
          </ul>
          <Button to="/facilities">See All Facilities</Button>
        </div>

        <StudioImage
          name="camera"
          alt="Illustrative cinema camera and professional studio lighting"
        />
      </div>
    </section>
  );
}
