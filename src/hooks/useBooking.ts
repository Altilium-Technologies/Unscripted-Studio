import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { submitBookingInquiry } from '../services/bookingService';
import type { BookingStatus } from '../types/booking';
import {
  extractBookingPayload,
  getTodayInStudioTimezone,
  resolveDefaultService,
  resolveSelectedPackage,
  validateBookingPayload,
} from '../utils/validation';

export function useBooking() {
  const [searchParams] = useSearchParams();
  const packageParam = searchParams.get('package') ?? '';
  const serviceParam = searchParams.get('service') ?? '';

  const selectedPackage = resolveSelectedPackage(packageParam);
  const defaultService = resolveDefaultService(serviceParam, selectedPackage);

  const [service, setService] = useState(defaultService);
  const [status, setStatus] = useState<BookingStatus>('idle');
  const [message, setMessage] = useState('');
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setService(defaultService);
    setStatus('idle');
    setMessage('');
  }, [defaultService, selectedPackage]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;

    const payload = extractBookingPayload(
      new FormData(event.currentTarget),
      selectedPackage,
    );
    const validationError = validateBookingPayload(payload);
    if (validationError) {
      setStatus('error');
      setMessage(validationError);
      return;
    }

    setStatus('sending');
    setMessage('');

    try {
      const response = await submitBookingInquiry(payload);
      setMessage(response.reference);
      setStatus('success');
      formRef.current?.reset();
    } catch (error) {
      setStatus('error');
      setMessage(
        error instanceof Error
          ? error.message
          : 'Unable to submit your inquiry.',
      );
    }
  };

  const resetBooking = () => {
    setStatus('idle');
    setMessage('');
    setService(defaultService);
  };

  return {
    selectedPackage,
    service,
    setService,
    status,
    message,
    formRef,
    minDate: getTodayInStudioTimezone(),
    handleSubmit,
    resetBooking,
  };
}
