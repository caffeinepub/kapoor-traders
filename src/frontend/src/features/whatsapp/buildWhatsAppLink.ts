/**
 * Builds a WhatsApp click-to-chat URL with a pre-filled message
 * @param phoneNumber - Phone number in international format without + (e.g., 919876543210)
 * @param message - The message to pre-fill
 * @returns WhatsApp web URL
 */
export function buildWhatsAppLink(phoneNumber: string, message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}
