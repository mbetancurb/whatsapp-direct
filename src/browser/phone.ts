/**
 * Structural validation only. No carrier lookup or verification of WhatsApp
 * registration. Ordinary fixed/mobile lengths and area codes are based on
 * https://www.itu.int/ITU-T/inr/nnp/ and
 * https://www.nanpa.com/resources/area-code-map/territories (2026-12).
 */
import { translations, type Locale } from './i18n.ts';

export type Country = {
  id: string;
  name: string;
  nameEn: string;
  flag: string;
  code: string;
  lengths?: readonly number[];
  example?: string;
  areaCodes?: readonly string[];
  nationalZero?: boolean;
};

export const americanCountries: readonly Country[] = [
  { id: 'CO', name: 'Colombia', nameEn: 'Colombia', flag: '🇨🇴', code: '57', lengths: [10], example: '300 123 4567' },
  { id: 'AG', name: 'Antigua y Barbuda', nameEn: 'Antigua and Barbuda', flag: '🇦🇬', code: '1', lengths: [10], areaCodes: ['268'] },
  { id: 'AR', name: 'Argentina', nameEn: 'Argentina', flag: '🇦🇷', code: '54', lengths: [10, 11] },
  { id: 'BS', name: 'Bahamas', nameEn: 'Bahamas', flag: '🇧🇸', code: '1', lengths: [10], areaCodes: ['242'] },
  { id: 'BB', name: 'Barbados', nameEn: 'Barbados', flag: '🇧🇧', code: '1', lengths: [10], areaCodes: ['246'] },
  { id: 'BZ', name: 'Belice', nameEn: 'Belize', flag: '🇧🇿', code: '501', lengths: [7] },
  { id: 'BO', name: 'Bolivia', nameEn: 'Bolivia', flag: '🇧🇴', code: '591', lengths: [8] },
  { id: 'BR', name: 'Brasil', nameEn: 'Brazil', flag: '🇧🇷', code: '55', lengths: [10, 11] },
  { id: 'CA', name: 'Canadá', nameEn: 'Canada', flag: '🇨🇦', code: '1', lengths: [10] },
  { id: 'CL', name: 'Chile', nameEn: 'Chile', flag: '🇨🇱', code: '56', lengths: [9] },
  { id: 'CR', name: 'Costa Rica', nameEn: 'Costa Rica', flag: '🇨🇷', code: '506', lengths: [8] },
  { id: 'CU', name: 'Cuba', nameEn: 'Cuba', flag: '🇨🇺', code: '53', lengths: [8] },
  { id: 'DM', name: 'Dominica', nameEn: 'Dominica', flag: '🇩🇲', code: '1', lengths: [10], areaCodes: ['767'] },
  { id: 'EC', name: 'Ecuador', nameEn: 'Ecuador', flag: '🇪🇨', code: '593', lengths: [8, 9] },
  { id: 'SV', name: 'El Salvador', nameEn: 'El Salvador', flag: '🇸🇻', code: '503', lengths: [8] },
  { id: 'US', name: 'Estados Unidos', nameEn: 'United States', flag: '🇺🇸', code: '1', lengths: [10] },
  { id: 'GD', name: 'Granada', nameEn: 'Grenada', flag: '🇬🇩', code: '1', lengths: [10], areaCodes: ['473'] },
  { id: 'GT', name: 'Guatemala', nameEn: 'Guatemala', flag: '🇬🇹', code: '502', lengths: [8] },
  { id: 'GY', name: 'Guyana', nameEn: 'Guyana', flag: '🇬🇾', code: '592', lengths: [7] },
  { id: 'HT', name: 'Haití', nameEn: 'Haiti', flag: '🇭🇹', code: '509', lengths: [8] },
  { id: 'HN', name: 'Honduras', nameEn: 'Honduras', flag: '🇭🇳', code: '504', lengths: [8] },
  { id: 'JM', name: 'Jamaica', nameEn: 'Jamaica', flag: '🇯🇲', code: '1', lengths: [10], areaCodes: ['658', '876'] },
  { id: 'MX', name: 'México', nameEn: 'Mexico', flag: '🇲🇽', code: '52', lengths: [10] },
  { id: 'NI', name: 'Nicaragua', nameEn: 'Nicaragua', flag: '🇳🇮', code: '505', lengths: [8] },
  { id: 'PA', name: 'Panamá', nameEn: 'Panama', flag: '🇵🇦', code: '507', lengths: [7, 8] },
  { id: 'PY', name: 'Paraguay', nameEn: 'Paraguay', flag: '🇵🇾', code: '595', lengths: [8, 9] },
  { id: 'PE', name: 'Perú', nameEn: 'Peru', flag: '🇵🇪', code: '51', lengths: [8, 9] },
  { id: 'DO', name: 'República Dominicana', nameEn: 'Dominican Republic', flag: '🇩🇴', code: '1', lengths: [10], areaCodes: ['809', '829', '849'] },
  { id: 'KN', name: 'San Cristóbal y Nieves', nameEn: 'Saint Kitts and Nevis', flag: '🇰🇳', code: '1', lengths: [10], areaCodes: ['869'] },
  { id: 'LC', name: 'Santa Lucía', nameEn: 'Saint Lucia', flag: '🇱🇨', code: '1', lengths: [10], areaCodes: ['758'] },
  { id: 'VC', name: 'San Vicente y las Granadinas', nameEn: 'Saint Vincent and the Grenadines', flag: '🇻🇨', code: '1', lengths: [10], areaCodes: ['784'] },
  { id: 'SR', name: 'Surinam', nameEn: 'Suriname', flag: '🇸🇷', code: '597', lengths: [6, 7] },
  { id: 'TT', name: 'Trinidad y Tobago', nameEn: 'Trinidad and Tobago', flag: '🇹🇹', code: '1', lengths: [10], areaCodes: ['868'] },
  { id: 'UY', name: 'Uruguay', nameEn: 'Uruguay', flag: '🇺🇾', code: '598', lengths: [8] },
  { id: 'VE', name: 'Venezuela', nameEn: 'Venezuela', flag: '🇻🇪', code: '58', lengths: [10] },
];

const otherCountries: readonly Country[] = [
  { id: 'DE', name: 'Alemania', nameEn: 'Germany', flag: '🇩🇪', code: '49' },
  { id: 'AU', name: 'Australia', nameEn: 'Australia', flag: '🇦🇺', code: '61', lengths: [9] },
  { id: 'ES', name: 'España', nameEn: 'Spain', flag: '🇪🇸', code: '34', lengths: [9] },
  { id: 'FR', name: 'Francia', nameEn: 'France', flag: '🇫🇷', code: '33', lengths: [9] },
  { id: 'IT', name: 'Italia', nameEn: 'Italy', flag: '🇮🇹', code: '39' },
  { id: 'PT', name: 'Portugal', nameEn: 'Portugal', flag: '🇵🇹', code: '351', lengths: [9] },
  { id: 'GB', name: 'Reino Unido', nameEn: 'United Kingdom', flag: '🇬🇧', code: '44', lengths: [9, 10], nationalZero: true, example: '07700 900123' },
];

export const countryGroups = [
  { label: 'América', countries: americanCountries },
  { label: 'Otros países', countries: otherCountries },
] as const;

export const countries: readonly Country[] = countryGroups.flatMap(group => group.countries);

/** List area codes without treating them as E.164 country codes. */
export function countryName(country: Country, locale: Locale = 'es'): string {
  return locale === 'en' ? country.nameEn : country.name;
}

/** Keep the default country first, and sort the English choices by their translated names. */
export function localizedCountryGroups(locale: Locale) {
  if (locale === 'es') return countryGroups;
  const sort = (items: readonly Country[]) =>
    [...items].sort((a, b) => a.id === 'CO' ? -1 : b.id === 'CO' ? 1 : a.nameEn.localeCompare(b.nameEn, 'en'));
  return [
    { label: translations.en.america, countries: sort(americanCountries) },
    { label: translations.en.otherCountries, countries: sort(otherCountries) },
  ];
}

export function countryOptionLabel(country: Country, locale: Locale = 'es'): string {
  const prefix = country.areaCodes ? `+${country.code} ${country.areaCodes.join(' / ')}` : `+${country.code}`;
  return `${country.flag} ${countryName(country, locale)} (${prefix})`;
}

export type PhoneResult =
  | { ok: true; international: string }
  | { ok: false; error: string; field: 'phone' | 'country' };

function invalid(error: string, field: 'phone' | 'country' = 'phone'): PhoneResult {
  return { ok: false, error, field };
}

/** Remove whitespace and non-printing formatting marks found in copied numbers.
 * Keep all other characters so validation can still reject unexpected input.
 */
export function normalizePhoneInput(raw: string): string {
  return raw.replace(/[\p{White_Space}\u061c\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/gu, '');
}

export function validatePhone(raw: string, countryId: string, locale: Locale = 'es'): PhoneResult {
  const errors = translations[locale].errors;
  const country = countries.find((item) => item.id === countryId);
  if (!country) return invalid(errors.country, 'country');
  const code = country.code;

  const value = normalizePhoneInput(raw);
  if (!value) return invalid(errors.required);
  if (!/^\+?[0-9().-]+$/.test(value)) {
    return invalid(errors.characters);
  }

  const digits = value.replace(/[^0-9]/g, '');
  if (!digits) return invalid(errors.required);

  let national = digits;
  const isInternational = value.startsWith('+') || digits.startsWith('00');
  if (isInternational) {
    const international = value.startsWith('+') ? digits : digits.slice(2);
    if (!international.startsWith(code)) {
      return invalid(errors.prefix);
    }
    national = international.slice(code.length);
  }

  if (!national || /^0+$/.test(national)) return invalid(errors.invalid);

  // Accept domestic dialling forms without adding the country code twice.
  if (!isInternational && country.code === '1' && national.length === 11 && national.startsWith('1')) {
    national = national.slice(1);
  }
  if (country.nationalZero && national.startsWith('0')) {
    if (isInternational) return invalid(errors.leadingZero);
    national = national.slice(1);
  }
  // Complete a local subscriber number only if its area code is unambiguous.
  if (!isInternational && country.areaCodes?.length === 1) {
    const area = country.areaCodes[0]!;
    if (country.lengths?.includes(area.length + national.length)) national = area + national;
  }
  if (country.lengths && !country.lengths.includes(national.length)) {
    return invalid(errors.length(countryName(country, locale), country.lengths));
  }
  if (national.length < 4 || code.length + national.length > 15) {
    return invalid(errors.internationalLength);
  }
  if (country.areaCodes && !country.areaCodes.some(area => national.startsWith(area))) {
    return invalid(errors.areaCodes(countryName(country, locale), country.areaCodes));
  }
  if (country.code === '1' && !/^[2-9]\d{2}[2-9]\d{6}$/.test(national)) {
    return invalid(errors.nanp);
  }
  if (country.id === 'CO' && !/^[36]\d{9}$/.test(national)) {
    return invalid(errors.colombia);
  }
  if (country.id === 'CO' && national.startsWith('6') && !national.startsWith('60')) {
    return invalid(errors.colombiaLandline);
  }
  return { ok: true, international: code + national };
}

/** Construct a fixed-origin link; caller input never controls its host or protocol. */
export function buildWhatsAppUrl(international: string, message = ''): string {
  if (!/^[1-9]\d{4,14}$/.test(international)) {
    throw new TypeError('Invalid international phone number');
  }
  const url = new URL(`https://wa.me/${international}`);
  const text = message.trim();
  if (text) url.searchParams.set('text', text);
  return url.toString();
}
