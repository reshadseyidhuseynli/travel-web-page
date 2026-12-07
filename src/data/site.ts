export type Locale = 'en' | 'ar' | 'az';

export const brand = {
  arabic: 'سافر إلى أذربيجان',
  transliteration: 'Safir ila Azerbaijan',
  english: 'Travel to Azerbaijan',
};

export const contact = {
  whatsapp: '994552072724',
  phone: '994552072724',
  instagram: '',
  snapchat: '',
};

const basePath = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;

export const locales = {
  en: { label: 'English', dir: 'ltr' as const, path: `${basePath}en/` },
  ar: { label: 'العربية', dir: 'ltr' as const, path: `${basePath}ar/` },
  az: { label: 'Azərbaycan', dir: 'ltr' as const, path: `${basePath}az/` },
};

export function whatsappHref(locale: Locale) {
  if (!contact.whatsapp) return '#contact';
  const message = locale === 'ar'
    ? 'مرحباً، أرغب في معرفة المزيد عن خدمات السفر في أذربيجان.'
    : 'Hello, I would like to learn more about travel services in Azerbaijan.';
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
