/**
 * Structural validation only. No carrier lookup or verification of WhatsApp
 * registration. Exact lengths are deliberately limited to familiar plans;
 * "Other country" accepts a valid international prefix and plausible length.
 */
export type Country = {
  id: string;
  name: string;
  flag: string;
  code: string;
  lengths?: readonly number[];
  example?: string;
};

export const countries: readonly Country[] = [
  { id: 'CO', name: 'Colombia', flag: '🇨🇴', code: '57', lengths: [10], example: '300 123 4567' },
  { id: 'AR', name: 'Argentina', flag: '🇦🇷', code: '54', lengths: [10, 11] },
  { id: 'AU', name: 'Australia', flag: '🇦🇺', code: '61', lengths: [9] },
  { id: 'BO', name: 'Bolivia', flag: '🇧🇴', code: '591', lengths: [8] },
  { id: 'BR', name: 'Brasil', flag: '🇧🇷', code: '55', lengths: [10, 11] },
  { id: 'CA', name: 'Canadá', flag: '🇨🇦', code: '1', lengths: [10] },
  { id: 'CL', name: 'Chile', flag: '🇨🇱', code: '56', lengths: [9] },
  { id: 'CR', name: 'Costa Rica', flag: '🇨🇷', code: '506', lengths: [8] },
  { id: 'EC', name: 'Ecuador', flag: '🇪🇨', code: '593', lengths: [8, 9] },
  { id: 'SV', name: 'El Salvador', flag: '🇸🇻', code: '503', lengths: [8] },
  { id: 'ES', name: 'España', flag: '🇪🇸', code: '34', lengths: [9] },
  { id: 'US', name: 'Estados Unidos', flag: '🇺🇸', code: '1', lengths: [10] },
  { id: 'FR', name: 'Francia', flag: '🇫🇷', code: '33', lengths: [9] },
  { id: 'GT', name: 'Guatemala', flag: '🇬🇹', code: '502', lengths: [8] },
  { id: 'HN', name: 'Honduras', flag: '🇭🇳', code: '504', lengths: [8] },
  { id: 'IT', name: 'Italia', flag: '🇮🇹', code: '39' },
  { id: 'MX', name: 'México', flag: '🇲🇽', code: '52', lengths: [10] },
  { id: 'NI', name: 'Nicaragua', flag: '🇳🇮', code: '505', lengths: [8] },
  { id: 'PA', name: 'Panamá', flag: '🇵🇦', code: '507', lengths: [7, 8] },
  { id: 'PY', name: 'Paraguay', flag: '🇵🇾', code: '595' },
  { id: 'PE', name: 'Perú', flag: '🇵🇪', code: '51', lengths: [8, 9] },
  { id: 'PT', name: 'Portugal', flag: '🇵🇹', code: '351', lengths: [9] },
  { id: 'GB', name: 'Reino Unido', flag: '🇬🇧', code: '44' },
  { id: 'DO', name: 'República Dominicana', flag: '🇩🇴', code: '1', lengths: [10] },
  { id: 'UY', name: 'Uruguay', flag: '🇺🇾', code: '598', lengths: [8] },
  { id: 'VE', name: 'Venezuela', flag: '🇻🇪', code: '58', lengths: [10] },
  { id: 'DE', name: 'Alemania', flag: '🇩🇪', code: '49' },
  { id: 'OTHER', name: 'Otro país', flag: '🌐', code: '' },
];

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
  if (value.startsWith('+') || digits.startsWith('00')) {
    const international = value.startsWith('+') ? digits : digits.slice(2);
    if (!international.startsWith(code)) {
      return invalid('El indicativo del número no coincide con el país seleccionado.');
    }
    national = international.slice(code.length);
  }

  if (!national || /^0+$/.test(national)) return invalid('Ingresa un número válido.');
  if (country.lengths && !country.lengths.includes(national.length)) {
    const lengths = country.lengths.join(' o ');
    return invalid(`El número para ${country.name} debe tener ${lengths} dígitos, sin el indicativo.`);
  }
  if (national.length < 4 || code.length + national.length > 15) {
    return invalid('El número internacional no tiene una longitud válida (máximo 15 dígitos).');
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
