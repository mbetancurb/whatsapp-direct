export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const localePaths: Record<Locale, string> = { es: '/', en: '/en/' };

export function getLocale(lang: string): Locale {
  return lang.toLowerCase().split('-')[0] === 'en' ? 'en' : 'es';
}

/** Recognize only the two language routes; unknown routes belong to the 404 page. */
export function localeForPath(pathname: string): Locale | undefined {
  if (pathname === '/') return 'es';
  if (pathname === '/en/' || pathname === '/en') return 'en';
  return undefined;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

export const translations = {
  es: {
    languageName: 'Español',
    homeLabel: 'directo, inicio',
    headingFirst: 'Escribe por WhatsApp',
    headingAccent: 'sin guardar el número.',
    subtitle: 'Inicia una conversación sin agregar a nadie a tus contactos.',
    phoneLabel: 'Número de teléfono',
    countryLabel: 'País e indicativo internacional',
    addMessage: 'Agregar un mensaje',
    hideMessage: 'Ocultar mensaje',
    messageLabel: 'Mensaje',
    optional: '(opcional)',
    messagePlaceholder: 'Hola, ¿cómo estás?',
    openWhatsApp: 'Abrir WhatsApp',
    noScript: 'Activa JavaScript para abrir una conversación.',
    privacy: 'Sin registro. No almacenamos números ni mensajes.',
    america: 'América',
    otherCountries: 'Otros países',
    errors: {
      country: 'Selecciona un país.',
      required: 'Ingresa un número de teléfono.',
      characters: 'Usa únicamente números, espacios, guiones, puntos, paréntesis o un + inicial.',
      prefix: 'El indicativo del número no coincide con el país seleccionado.',
      invalid: 'Ingresa un número válido.',
      leadingZero: 'Omite el cero inicial después del indicativo internacional.',
      length: (country: string, lengths: readonly number[]) =>
        `El número para ${country} debe tener ${lengths.join(' o ')} dígitos, sin el indicativo.`,
      internationalLength: 'El número internacional no tiene una longitud válida (máximo 15 dígitos).',
      areaCodes: (country: string, areas: readonly string[]) =>
        `El número para ${country} debe incluir uno de estos códigos de área: ${areas.join(', ')}.`,
      nanp: 'Ingresa un número de 10 dígitos con un código de área válido.',
      colombia: 'En Colombia, usa un celular de 10 dígitos o un fijo con indicativo 60.',
      colombiaLandline: 'Los números fijos de Colombia comienzan con 60.',
    },
  },
  en: {
    languageName: 'English',
    homeLabel: 'directo, home',
    headingFirst: 'Chat on WhatsApp',
    headingAccent: 'without saving the number.',
    subtitle: 'Start a conversation without adding anyone to your contacts.',
    phoneLabel: 'Phone number',
    countryLabel: 'Country and international dialing code',
    addMessage: 'Add a message',
    hideMessage: 'Hide message',
    messageLabel: 'Message',
    optional: '(optional)',
    messagePlaceholder: 'Hi, how are you?',
    openWhatsApp: 'Open WhatsApp',
    noScript: 'Enable JavaScript to start a conversation.',
    privacy: 'No sign-up. We do not store phone numbers or messages.',
    america: 'Americas',
    otherCountries: 'Other countries',
    errors: {
      country: 'Select a country.',
      required: 'Enter a phone number.',
      characters: 'Use only numbers, spaces, hyphens, periods, parentheses, or a leading +.',
      prefix: 'The dialing code does not match the selected country.',
      invalid: 'Enter a valid phone number.',
      leadingZero: 'Omit the leading zero after the international dialing code.',
      length: (country: string, lengths: readonly number[]) =>
        `The number for ${country} must have ${lengths.join(' or ')} digits, excluding the country code.`,
      internationalLength: 'The international number has an invalid length (maximum 15 digits).',
      areaCodes: (country: string, areas: readonly string[]) =>
        `The number for ${country} must include one of these area codes: ${areas.join(', ')}.`,
      nanp: 'Enter a 10-digit number with a valid area code.',
      colombia: 'In Colombia, use a 10-digit mobile number or a landline starting with 60.',
      colombiaLandline: 'Colombian landline numbers start with 60.',
    },
  },
} as const;
