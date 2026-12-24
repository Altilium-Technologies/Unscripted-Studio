export interface WhatsAppContact {
  waUrl: string;
  telUrl: string;
  display: string;
}

/** Normalize a studio WhatsApp number into wa.me, tel, and display formats. */
export function formatWhatsApp(raw: string): WhatsAppContact | null {
  const digits = raw.replace(/\D/g, '').replace(/^0+/, '');
  if (!digits) {
    return null;
  }

  // Prepend India's country code when a 10-digit local mobile number is configured.
  const internationalDigits = digits.length === 10 ? `91${digits}` : digits;
  const display =
    internationalDigits.length === 12 && internationalDigits.startsWith('91')
      ? `+91 ${internationalDigits.slice(2, 7)} ${internationalDigits.slice(7)}`
      : `+${internationalDigits}`;

  return {
    waUrl: `https://wa.me/${internationalDigits}`,
    telUrl: `tel:+${internationalDigits}`,
    display,
  };
}
