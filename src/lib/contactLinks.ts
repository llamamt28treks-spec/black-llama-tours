export const PHONE_NUMBER = '+9779861242810';
export const DISPLAY_PHONE = '+977 9861242810';
export const EMAIL = 'info@blackllamatours.com'; // Placeholder email

export function buildTelLink(): string {
  return `tel:${PHONE_NUMBER}`;
}

export function buildSmsLink(): string {
  return `sms:${PHONE_NUMBER}`;
}

/**
 * Builds a deep link to SMS with a prefilled body message.
 * Note: We use `?body=` instead of `&body=` as it is more consistently 
 * supported across iOS and Android default messaging apps.
 */
export function buildInquirySmsLink(name: string, tour: string, date: string, message: string): string {
  const body = `Hi, I'm ${name}, interested in ${tour} around ${date}. ${message}`;
  return `sms:${PHONE_NUMBER}?body=${encodeURIComponent(body)}`;
}

export function buildEmailLink(name: string, tour: string, date: string, message: string): string {
  const subject = `Inquiry: ${tour} (${date})`;
  const body = `Hi,\n\nI'm ${name}, interested in ${tour} around ${date}.\n\n${message}`;
  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
