import type {
  BookingInquiry,
  BookingPayload,
  BookingResponse,
  InquiriesResponse,
} from '../types/booking';
import { requestJson } from './api';

export async function submitBookingInquiry(
  payload: BookingPayload,
): Promise<BookingResponse> {
  const data = await requestJson<BookingResponse>('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!data.reference) {
    throw new Error('Unable to submit your inquiry.');
  }

  return data;
}

export async function fetchBookingInquiries(
  signal?: AbortSignal,
): Promise<BookingInquiry[]> {
  const data = await requestJson<InquiriesResponse>('/api/inquiries', {
    signal,
  });
  return data.inquiries;
}
