export type BookingServiceOption =
  | 'Podcast Shooting'
  | 'Reels Shooting'
  | 'Video Interview'
  | 'YouTube Production'
  | 'Live Streaming'
  | 'Other';

export type BookingDurationOption =
  | '1 hour'
  | '2 hours'
  | '3 hours'
  | '4 hours'
  | 'Half day'
  | 'Full day'
  | 'Not sure yet';

export type BookingStatus = 'idle' | 'sending' | 'success' | 'error';

export interface BookingPayload {
  name: string;
  email: string;
  mobile: string;
  service: string;
  date: string;
  time: string;
  duration: string;
  guests: number;
  requirements: string;
  package: string;
  website?: string;
}

export interface BookingResponse {
  reference: string;
}

export interface BookingInquiry {
  id: string;
  created_at: string;
  name: string;
  email: string;
  mobile: string;
  service: string;
  date: string;
  time: string;
  duration: string;
  guests: number;
  requirements: string;
  package: string;
}

export interface InquiriesResponse {
  inquiries: BookingInquiry[];
}

export interface ApiErrorResponse {
  error?: string;
}
