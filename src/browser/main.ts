import { buildWhatsAppUrl, countries, countryName, countryOptionLabel, localizedCountryGroups, normalizePhoneInput, validatePhone, type PhoneResult } from './phone.ts';
import { getLocale, localePaths, otherLocale, translations, type Locale } from './i18n.ts';
import { homeSeo } from './seo.ts';
import { installLanguageNavigation } from './language-navigation.ts';

let locale = getLocale(document.documentElement.lang);

function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing element: ${id}`);
  return element as T;
}

const form = getElement<HTMLFormElement>('chat-form');
const country = getElement<HTMLSelectElement>('country');
const phone = getElement<HTMLInputElement>('phone');
const countryDisplay = getElement<HTMLSpanElement>('country-display');
const phoneField = getElement<HTMLDivElement>('phone-field');
const toggle = getElement<HTMLButtonElement>('message-toggle');
const toggleLabel = getElement<HTMLSpanElement>('message-toggle-label');
const messageWrap = getElement<HTMLDivElement>('message-wrap');
const message = getElement<HTMLTextAreaElement>('message');
const error = getElement<HTMLParagraphElement>('error');
const submit = getElement<HTMLButtonElement>('submit');
const brandHome = getElement<HTMLAnchorElement>('brand-home');
const languageLink = document.querySelector<HTMLAnchorElement>('.language-switch')!;
const languageName = getElement<HTMLSpanElement>('language-name');
const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')!;
const site = new URL(canonical.href);

function clearError(): void {
  error.hidden = true;
  error.textContent = '';
  phone.removeAttribute('aria-invalid');
  country.removeAttribute('aria-invalid');
  phoneField.classList.remove('invalid');
}

function showError(result: Extract<PhoneResult, { ok: false }>, focus: boolean): void {
  clearError();
  const target = result.field === 'phone' ? phone : country;
  target.setAttribute('aria-invalid', 'true');
  if (result.field === 'phone') phoneField.classList.add('invalid');
  error.textContent = result.error;
  error.hidden = false;
  if (focus) target.focus();
}

function syncCountry(): void {
  const selected = countries.find(({ id }) => id === country.value);
  if (!selected) return;
  countryDisplay.textContent = `${selected.flag} +${selected.code}`;
  country.title = countryName(selected, locale);
  phone.placeholder = selected.example || (selected.code === '1' && selected.areaCodes ? `${selected.areaCodes[0]} 555 0123` : translations[locale].phoneLabel);
}

function localizeCountryOptions(): void {
  const selectedId = country.value;
  const fragment = document.createDocumentFragment();
  for (const group of localizedCountryGroups(locale)) {
    const optgroup = document.createElement('optgroup');
    optgroup.label = group.label;
    for (const item of group.countries) {
      const option = document.createElement('option');
      option.value = item.id;
      option.textContent = countryOptionLabel(item, locale);
      optgroup.append(option);
    }
    fragment.append(optgroup);
  }
  country.replaceChildren(fragment);
  country.value = selectedId;
  syncCountry();
}

const textKeys = [
  'headingFirst', 'headingAccent', 'subtitle', 'phoneLabel',
  'messageLabel', 'optional', 'openWhatsApp', 'privacy',
] as const;

function syncMessageLabel(): void {
  const text = translations[locale];
  toggleLabel.textContent = messageWrap.hidden ? text.addMessage : text.hideMessage;
}

/** Keep the active document metadata in sync with its new URL. */
function syncSeo(): void {
  const seo = homeSeo(site, locale);
  document.title = seo.title;
  canonical.href = seo.canonical;
  const meta = (attribute: 'name' | 'property', name: string, content: string) => {
    document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`)?.setAttribute('content', content);
  };
  meta('name', 'description', seo.description);
  meta('property', 'og:locale', seo.ogLocale);
  meta('property', 'og:locale:alternate', seo.alternateOgLocale);
  meta('property', 'og:title', seo.title);
  meta('property', 'og:description', seo.description);
  meta('property', 'og:url', seo.canonical);
  meta('property', 'og:image', seo.image);
  meta('property', 'og:image:alt', seo.imageAlt);
  meta('name', 'twitter:title', seo.title);
  meta('name', 'twitter:description', seo.description);
  meta('name', 'twitter:image', seo.image);
  meta('name', 'twitter:image:alt', seo.imageAlt);
  const structured = document.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (structured) structured.textContent = JSON.stringify(seo.structuredData).replace(/</g, '\\u003c');
  // hreflang alternate links are reciprocal and identical on both static pages.
}

function renderLocale(next: Locale): void {
  const hadError = !error.hidden;
  locale = next;
  const text = translations[locale];
  const alternate = otherLocale(locale);
  document.documentElement.lang = locale;
  for (const key of textKeys) {
    const element = document.querySelector<HTMLElement>(`[data-i18n="${key}"]`);
    if (element) element.textContent = text[key];
  }
  brandHome.href = localePaths[locale];
  brandHome.setAttribute('aria-label', text.homeLabel);
  languageLink.href = localePaths[alternate];
  languageLink.hreflang = alternate;
  languageLink.lang = alternate;
  languageName.textContent = translations[alternate].languageName;
  country.setAttribute('aria-label', text.countryLabel);
  message.placeholder = text.messagePlaceholder;
  syncMessageLabel();
  localizeCountryOptions();
  syncSeo();

  // The number, message, selected country and expanded state stay in this document.
  // An existing validation error is re-translated without moving the user's focus.
  if (hadError) {
    const result = validatePhone(phone.value, country.value, locale);
    if (!result.ok) showError(result, false);
    else clearError();
  }
}

country.addEventListener('change', () => {
  syncCountry();
  clearError();
});
phone.addEventListener('input', () => {
  const raw = phone.value;
  const normalized = normalizePhoneInput(raw);
  if (normalized !== raw) {
    const start = phone.selectionStart ?? raw.length;
    const end = phone.selectionEnd ?? start;
    const direction = phone.selectionDirection ?? 'none';
    phone.value = normalized;
    phone.setSelectionRange(
      normalizePhoneInput(raw.slice(0, start)).length,
      normalizePhoneInput(raw.slice(0, end)).length,
      direction,
    );
  }
  clearError();
});
message.addEventListener('input', clearError);

toggle.addEventListener('click', () => {
  const opening = messageWrap.hidden;
  messageWrap.hidden = !opening;
  toggle.setAttribute('aria-expanded', String(opening));
  syncMessageLabel();
  if (opening) message.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearError();
  const result = validatePhone(phone.value, country.value, locale);
  if (!result.ok) {
    showError(result, true);
    return;
  }

  // No storage, API calls, or analytics: only the explicit user action navigates.
  window.location.assign(buildWhatsAppUrl(result.international, message.value));
});

syncCountry();
installLanguageNavigation(languageLink, () => locale, renderLocale);
submit.disabled = false;
