import { CheckCircle2 } from 'lucide-react';

interface BookingSuccessProps {
  reference: string;
  onReset: () => void;
}

export function BookingSuccess({ reference, onReset }: BookingSuccessProps) {
  return (
    <div className="success" role="status">
      <CheckCircle2 size={56} />
      <h2>Inquiry submitted.</h2>
      <p>
        Your request has been saved for review. Your booking is not confirmed
        yet.
      </p>
      <strong>Reference: {reference}</strong>
      <button type="button" className="button" onClick={onReset}>
        Make another inquiry
      </button>
    </div>
  );
}
