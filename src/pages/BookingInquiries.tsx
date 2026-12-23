import { useEffect, useState } from 'react';
import { useSEO } from '../hooks/useSEO';
import { fetchBookingInquiries } from '../services/bookingService';
import type { BookingInquiry } from '../types/booking';

export function BookingInquiries() {
  useSEO({
    title: 'Booking Inquiries',
    description: 'Private booking inquiries dashboard for Unscripted Studios.',
  });

  const [inquiries, setInquiries] = useState<BookingInquiry[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetchBookingInquiries(controller.signal)
      .then((rows) => {
        setInquiries(rows);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to load booking inquiries.',
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="wrap section admin">
      <h1>Booking inquiries</h1>
      {loading ? (
        <p>Loading…</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : inquiries.length === 0 ? (
        <p>No inquiries yet.</p>
      ) : (
        inquiries.map((inquiry) => (
          <article key={inquiry.id} className="form-card">
            <h2>{inquiry.name}</h2>
            <p>
              {inquiry.service} • {inquiry.package || 'Custom quote'}
            </p>
            <p>
              {inquiry.email} • {inquiry.mobile}
            </p>
            <p>
              {inquiry.date} at {inquiry.time} • {inquiry.duration} •{' '}
              {inquiry.guests} guests
            </p>
            <p>{inquiry.requirements}</p>
            <p>{inquiry.id}</p>
          </article>
        ))
      )}
    </section>
  );
}
