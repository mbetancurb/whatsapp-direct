/**
 * Structural validation only. No carrier lookup or verification of WhatsApp
 * registration. Ordinary fixed/mobile lengths and area codes are based on
 * https://www.itu.int/ITU-T/inr/nnp/ and
 * https://www.nanpa.com/resources/area-code-map/territories (2026-12).
 */
export type Country = {
  id: string;
  name: string;
  flag: string;
  code: string;
  lengths?: readonly number[];
  example?: string;
  areaCodes?: readonly string[];
  nationalZero?: boolean;
};

export const americanCountries: readonly Country[] = [
  { id: 'CO', name: 'Colombia', flag: '🇨🇴', code: '57', lengths: [10], example: '300 123 4567' },
  { id: 'AG', name: 'Antigua y Barbuda', flag: '🇦🇬', code: '1', lengths: [10], areaCodes: ['268'] },
  { id: 'AR', name: 'Argentina', flag: '🇦🇷', code: '54', lengths: [10, 11] },
  { id: 'BS', name: 'Bahamas', flag: '🇧🇸', code: '1', lengths: [10], areaCodes: ['242'] },
  { id: 'BB', name: 'Barbados', flag: '🇧🇧', code: '1', lengths: [10], areaCodes: ['246'] },
  { id: 'BZ', name: 'Belice', flag: '🇧🇿', code: '501', lengths: [7] },
  { id: 'BO', name: 'Bolivia', flag: '🇧🇴', code: '591', lengths: [8] },
  { id: 'BR', name: 'Brasil', flag: '🇧🇷', code: '55', lengths: [10, 11] },
  { id: 'CA', name: 'Canadá', flag: '🇨🇦', code: '1', lengths: [10] },
  { id: 'CL', name: 'Chile', flag: '🇨🇱', code: '56', lengths: [9] },
  { id: 'CR', name: 'Costa Rica', flag: '🇨🇷', code: '506', lengths: [8] },
  { id: 'CU', name: 'Cuba', flag: '🇨🇺', code: '53', lengths: [8] },
  { id: 'DM', name: 'Dominica', flag: '🇩🇲', code: '1', lengths: [10], areaCodes: ['767'] },
  { id: 'EC', name: 'Ecuador', flag: '🇪🇨', code: '593', lengths: [8, 9] },
  { id: 'SV', name: 'El Salvador', flag: '🇸🇻', code: '503', lengths: [8] },
  { id: 'US', name: 'Estados Unidos', flag: '🇺🇸', code: '1', lengths: [10] },
  { id: 'GD', name: 'Granada', flag: '🇬🇩', code: '1', lengths: [10], areaCodes: ['473'] },
  { id: 'GT', name: 'Guatemala', flag: '🇬🇹', code: '502', lengths: [8] },
  { id: 'GY', name: 'Guyana', flag: '🇬🇾', code: '592', lengths: [7] },
  { id: 'HT', name: 'Haití', flag: '🇭🇹', code: '509', lengths: [8] },
  { id: 'HN', name: 'Honduras', flag: '🇭🇳', code: '504', lengths: [8] },
  { id: 'JM', name: 'Jamaica', flag: '🇯🇲', code: '1', lengths: [10], areaCodes: ['658', '876'] },
  { id: 'MX', name: 'México', flag: '🇲🇽', code: '52', lengths: [10] },
  { id: 'NI', name: 'Nicaragua', flag: '🇳🇮', code: '505', lengths: [8] },
  { id: 'PA', name: 'Panamá', flag: '🇵🇦', code: '507', lengths: [7, 8] },
  { id: 'PY', name: 'Paraguay', flag: '🇵🇾', code: '595', lengths: [8, 9] },
  { id: 'PE', name: 'Perú', flag: '🇵🇪', code: '51', lengths: [8, 9] },
  { id: 'DO', name: 'República Dominicana', flag: '🇩🇴', code: '1', lengths: [10], areaCodes: ['809', '829', '849'] },
  { id: 'KN', name: 'San Cristóbal y Nieves', flag: '🇰🇳', code: '1', lengths: [10], areaCodes: ['869'] },
  { id: 'LC', name: 'Santa Lucía', flag: '🇱🇨', code: '1', lengths: [10], areaCodes: ['758'] },
  { id: 'VC', name: 'San Vicente y las Granadinas', flag: '🇻🇨', code: '1', lengths: [10], areaCodes: ['784'] },
  { id: 'SR', name: 'Surinam', flag: '🇸🇷', code: '597', lengths: [6, 7] },
  { id: 'TT', name: 'Trinidad y Tobago', flag: '🇹🇹', code: '1', lengths: [10], areaCodes: ['868'] },
  { id: 'UY', name: 'Uruguay', flag: '🇺🇾', code: '598', lengths: [8] },
  { id: 'VE', name: 'Venezuela', flag: '🇻🇪', code: '58', lengths: [10] },
];

export const americanTerritories: readonly Country[] = [
  { id: 'AI', name: 'Anguila', flag: '🇦🇮', code: '1', lengths: [10], areaCodes: ['264'] },
  { id: 'AW', name: 'Aruba', flag: '🇦🇼', code: '297', lengths: [7] },
  { id: 'BM', name: 'Bermudas', flag: '🇧🇲', code: '1', lengths: [10], areaCodes: ['441'] },
  { id: 'BQ', name: 'Bonaire, San Eustaquio y Saba', flag: '🇧🇶', code: '599', lengths: [7], areaCodes: ['3', '4', '7'] },
  { id: 'CW', name: 'Curazao', flag: '🇨🇼', code: '599', lengths: [8], areaCodes: ['9'] },
  { id: 'GL', name: 'Groenlandia', flag: '🇬🇱', code: '299', lengths: [6] },
  { id: 'GP', name: 'Guadalupe', flag: '🇬🇵', code: '590', lengths: [9], nationalZero: true },
  { id: 'GF', name: 'Guayana Francesa', flag: '🇬🇫', code: '594', lengths: [9], nationalZero: true },
  { id: 'KY', name: 'Islas Caimán', flag: '🇰🇾', code: '1', lengths: [10], areaCodes: ['345'] },
  { id: 'FK', name: 'Islas Malvinas (Falkland)', flag: '🇫🇰', code: '500', lengths: [5] },
  { id: 'TC', name: 'Islas Turcas y Caicos', flag: '🇹🇨', code: '1', lengths: [10], areaCodes: ['649'] },
  { id: 'VG', name: 'Islas Vírgenes Británicas', flag: '🇻🇬', code: '1', lengths: [10], areaCodes: ['284'] },
  { id: 'VI', name: 'Islas Vírgenes de EE. UU.', flag: '🇻🇮', code: '1', lengths: [10], areaCodes: ['340'] },
  { id: 'MQ', name: 'Martinica', flag: '🇲🇶', code: '596', lengths: [9], nationalZero: true },
  { id: 'MS', name: 'Montserrat', flag: '🇲🇸', code: '1', lengths: [10], areaCodes: ['664'] },
  { id: 'PR', name: 'Puerto Rico', flag: '🇵🇷', code: '1', lengths: [10], areaCodes: ['787', '939'] },
  { id: 'BL', name: 'San Bartolomé', flag: '🇧🇱', code: '590', lengths: [9], nationalZero: true },
  { id: 'MF', name: 'San Martín (parte francesa)', flag: '🇲🇫', code: '590', lengths: [9], nationalZero: true },
  { id: 'SX', name: 'San Martín (parte neerlandesa)', flag: '🇸🇽', code: '1', lengths: [10], areaCodes: ['721'] },
  { id: 'PM', name: 'San Pedro y Miquelón', flag: '🇵🇲', code: '508', lengths: [6] },
];

const requestedEurope: readonly Country[] = [
  { id: 'ES', name: 'España', flag: '🇪🇸', code: '34', lengths: [9] },
  { id: 'GB', name: 'Reino Unido', flag: '🇬🇧', code: '44', lengths: [9, 10], nationalZero: true, example: '07700 900123' },
];

// Preserve all previously available choices.
const otherCountries: readonly Country[] = [
  { id: 'DE', name: 'Alemania', flag: '🇩🇪', code: '49' },
  { id: 'AU', name: 'Australia', flag: '🇦🇺', code: '61', lengths: [9] },
  { id: 'FR', name: 'Francia', flag: '🇫🇷', code: '33', lengths: [9] },
  { id: 'IT', name: 'Italia', flag: '🇮🇹', code: '39' },
  { id: 'PT', name: 'Portugal', flag: '🇵🇹', code: '351', lengths: [9] },
];

export const countryGroups = [
  { label: 'América', countries: americanCountries },
  { label: 'Territorios de América', countries: americanTerritories },
  { label: 'España y Reino Unido', countries: requestedEurope },
  { label: 'Otros países', countries: otherCountries },
] as const;

export const customCountry: Country = { id: 'OTHER', name: 'Otro país', flag: '🌐', code: '' };
export const countries: readonly Country[] = [...countryGroups.flatMap(group => group.countries), customCountry];

/** List area codes without treating them as E.164 country codes. */
export function countryOptionLabel(country: Country): string {
  const prefix = country.areaCodes ? `+${country.code} ${country.areaCodes.join(' / ')}` : `+${country.code}`;
  return `${country.flag} ${country.name}${country.code ? ` (${prefix})` : ''}`;
}

export type PhoneResult =
  | { ok: true; international: string }
  | { ok: false; error: string; field: 'phone' | 'code' };

function invalid(error: string, field: 'phone' | 'code' = 'phone'): PhoneResult {
  return { ok: false, error, field };
}

/** Remove whitespace and non-printing formatting marks found in copied numbers.
 * Keep all other characters so validation can still reject unexpected input.
 */
export function normalizePhoneInput(raw: string): string {
  return raw.replace(/[\p{White_Space}\u061c\u200b\u200e\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/gu, '');
}

export function validatePhone(raw: string, countryId: string, customCode = ''): PhoneResult {
  const country = countries.find((item) => item.id === countryId);
  if (!country) return invalid('Selecciona un país.', 'code');

  const code = country.id === 'OTHER'
    ? customCode.trim().replace(/^\+/, '')
    : country.code;
  if (!/^[1-9]\d{0,2}$/.test(code)) {
    return invalid('Ingresa un indicativo internacional de 1 a 3 dígitos.', 'code');
  }

  const value = normalizePhoneInput(raw);
  if (!value) return invalid('Ingresa un número de teléfono.');
  if (!/^\+?[0-9().-]+$/.test(value)) {
    return invalid('Usa únicamente números, espacios, guiones, puntos, paréntesis o un + inicial.');
  }

  const digits = value.replace(/[^0-9]/g, '');
  if (!digits) return invalid('Ingresa un número de teléfono.');

  let national = digits;
  const isInternational = value.startsWith('+') || digits.startsWith('00');
  if (isInternational) {
    const international = value.startsWith('+') ? digits : digits.slice(2);
    if (!international.startsWith(code)) {
      return invalid('El indicativo del número no coincide con el país seleccionado.');
    }
    national = international.slice(code.length);
  }

  if (!national || /^0+$/.test(national)) return invalid('Ingresa un número válido.');

  // Accept domestic dialling forms without adding the country code twice.
  if (!isInternational && country.code === '1' && national.length === 11 && national.startsWith('1')) {
    national = national.slice(1);
  }
  if (country.nationalZero && national.startsWith('0')) {
    if (isInternational) return invalid('Omite el cero inicial después del indicativo internacional.');
    national = national.slice(1);
  }
  // Complete a local subscriber number only if its area code is unambiguous.
  if (!isInternational && country.areaCodes?.length === 1) {
    const area = country.areaCodes[0]!;
    if (country.lengths?.includes(area.length + national.length)) national = area + national;
  }
  if (country.lengths && !country.lengths.includes(national.length)) {
    const lengths = country.lengths.join(' o ');
    return invalid(`El número para ${country.name} debe tener ${lengths} dígitos, sin el indicativo.`);
  }
  if (national.length < 4 || code.length + national.length > 15) {
    return invalid('El número internacional no tiene una longitud válida (máximo 15 dígitos).');
  }
  if (country.areaCodes && !country.areaCodes.some(area => national.startsWith(area))) {
    return invalid(`El número para ${country.name} debe incluir uno de estos códigos de área: ${country.areaCodes.join(', ')}.`);
  }
  if (country.code === '1' && !/^[2-9]\d{2}[2-9]\d{6}$/.test(national)) {
    return invalid('Ingresa un número de 10 dígitos con un código de área válido.');
  }
  if (country.id === 'CO' && !/^[36]\d{9}$/.test(national)) {
    return invalid('En Colombia, usa un celular de 10 dígitos o un fijo con indicativo 60.');
  }
  if (country.id === 'CO' && national.startsWith('6') && !national.startsWith('60')) {
    return invalid('Los números fijos de Colombia comienzan con 60.');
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
