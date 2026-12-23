import { siteConfig } from '../config/siteConfig';
import type { ApiErrorResponse } from '../types/booking';

export async function requestJson<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${siteConfig.apiBaseUrl}${path}`, init);
  const data = (await response.json().catch(() => null)) as
    | (T & ApiErrorResponse)
    | null;

  if (!response.ok || !data) {
    throw new Error(data?.error || 'Request failed. Please try again.');
  }

  return data;
}
