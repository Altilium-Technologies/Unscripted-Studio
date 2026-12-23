import { siteConfig } from '../config/siteConfig';
import { CUSTOM_BOOKING_PACKAGE, plans } from '../data/pricing';
import { bookingDurations, bookingServices } from '../data/services';
import type { BookingPayload } from '../types/booking';

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;
const MOBILE_PATTERN = /^\+?[0-9 ()-]{7,20}$/;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

const VALID_PACKAGES: readonly string[] = [
  '',
  ...plans.map((plan) => plan.name),
  CUSTOM_BOOKING_PACKAGE,
];

function readFormString(formData: FormData, field: string): string {
  const value = formData.get(field);
  return typeof value === 'string' ? value.trim() : '';
}

export function getTodayInStudioTimezone(): string {
  return new Date().toLocaleDateString('en-CA', {
    timeZone: siteConfig.timezone,
  });
}

export function resolveSelectedPackage(packageParam: string): string {
  return VALID_PACKAGES.includes(packageParam) ? packageParam : '';
}

export function resolveDefaultService(
  serviceParam: string,
  selectedPackage: string,
): string {
  if ((bookingServices as readonly string[]).includes(serviceParam)) {
    return serviceParam;
  }
  if (selectedPackage === CUSTOM_BOOKING_PACKAGE) {
    return 'Other';
  }
  if (selectedPackage) {
    return 'Podcast Shooting';
  }
  return '';
}

export function extractBookingPayload(
  formData: FormData,
  selectedPackage: string,
): BookingPayload {
  return {
    name: readFormString(formData, 'name'),
    email: readFormString(formData, 'email'),
    mobile: readFormString(formData, 'mobile'),
    service: readFormString(formData, 'service'),
    date: readFormString(formData, 'date'),
    time: readFormString(formData, 'time'),
    duration: readFormString(formData, 'duration'),
    guests: Number(readFormString(formData, 'guests')),
    requirements: readFormString(formData, 'requirements'),
    package: selectedPackage,
    website: readFormString(formData, 'website'),
  };
}

export function validateBookingPayload(payload: BookingPayload): string | null {
  if (payload.website) {
    return 'Invalid inquiry';
  }

  const today = getTodayInStudioTimezone();
  const validDate =
    DATE_PATTERN.test(payload.date) &&
    !Number.isNaN(Date.parse(payload.date)) &&
    new Date(payload.date).toISOString().slice(0, 10) === payload.date &&
    payload.date >= today;

  const isValid =
    Boolean(payload.name) &&
    payload.name.length <= 120 &&
    payload.email.length <= 150 &&
    EMAIL_PATTERN.test(payload.email) &&
    MOBILE_PATTERN.test(payload.mobile) &&
    payload.mobile.replace(/\D/g, '').length >= 7 &&
    (bookingServices as readonly string[]).includes(payload.service) &&
    validDate &&
    TIME_PATTERN.test(payload.time) &&
    (bookingDurations as readonly string[]).includes(payload.duration) &&
    Number.isInteger(payload.guests) &&
    payload.guests >= 1 &&
    payload.guests <= 100 &&
    payload.requirements.length <= 2500 &&
    VALID_PACKAGES.includes(payload.package);

  return isValid
    ? null
    : 'Please check all required fields and choose a valid date.';
}
