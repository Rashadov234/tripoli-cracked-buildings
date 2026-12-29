/*
 * The page comes in two languages, chosen by the first part of the address:
 *   /en/   English (also the fallback for any other address)
 *   /ar/   Arabic, written right to left
 *
 * The language is fixed for the life of the page; switching reloads at the other address.
 */
export const languages = ['en', 'ar'];

const firstPart = window.location.pathname.split('/')[1];
export const lang = languages.includes(firstPart) ? firstPart : 'en';
export const isArabic = lang === 'ar';
export const otherLang = isArabic ? 'en' : 'ar';

/** Picks the text for the current language: t('Close', 'إغلاق'). */
export const t = (en, ar) => (isArabic ? ar : en);

/** Address of this page in the other language, keeping the part after "#". */
export const otherLangHref = () => `/${otherLang}/${window.location.hash}`;

/** "مبنى واحد", "مبنيان", "3 مبانٍ", "25 مبنى": in Arabic the word changes with the number. */
export function buildingsInArabic(count) {
  if (count === 1) return 'مبنى واحد';
  if (count === 2) return 'مبنيان';
  if (count >= 3 && count <= 10) return `${count} مبانٍ`;
  return `${count} مبنى`;
}
