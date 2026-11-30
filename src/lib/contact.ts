export const WHATSAPP_NUMBER = "966598947503";
/** Public profiles. Used in the footer and as sameAs in the structured data. */
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61585284053328";
export const GOOGLE_BUSINESS_URL = "https://share.google/NpJMHJejGFXnxaEA6";
export const INSTAGRAM_URL = "https://www.instagram.com/saudia_cabs";

export const PHONE_DISPLAY = "+966 59 894 7503";

/** wa.me link with a pre-filled message. */
export function waUrl(message?: string): string {
  return message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;
}
