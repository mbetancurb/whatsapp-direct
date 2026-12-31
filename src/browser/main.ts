import { buildWhatsAppUrl, countries, normalizePhoneInput, validatePhone } from './phone.js';

function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing element: ${id}`);
  return element as T;
}

const form = getElement<HTMLFormElement>('chat-form');
const country = getElement<HTMLSelectElement>('country');
const phone = getElement<HTMLInputElement>('phone');
const customCode = getElement<HTMLInputElement>('custom-code');
const customRow = getElement<HTMLDivElement>('custom-code-row');
const countryDisplay = getElement<HTMLSpanElement>('country-display');
const phoneField = getElement<HTMLDivElement>('phone-field');
const toggle = getElement<HTMLButtonElement>('message-toggle');
const messageWrap = getElement<HTMLDivElement>('message-wrap');
const message = getElement<HTMLTextAreaElement>('message');
const error = getElement<HTMLParagraphElement>('error');
const submit = getElement<HTMLButtonElement>('submit');

function clearError(): void {
  error.hidden = true;
  error.textContent = '';
  phone.removeAttribute('aria-invalid');
  customCode.removeAttribute('aria-invalid');
  phoneField.classList.remove('invalid');
}

function updateCountry(): void {
  const selected = countries.find(({ id }) => id === country.value);
  if (!selected) return;
  const isOther = selected.id === 'OTHER';
  countryDisplay.textContent = isOther ? '🌐 Otro' : `${selected.flag} +${selected.code}`;
  country.title = selected.name;
  customRow.hidden = !isOther;
  customCode.disabled = !isOther;
  phone.placeholder = selected.example || (selected.code === '1' && selected.areaCodes ? `${selected.areaCodes[0]} 555 0123` : 'Número de teléfono');
  clearError();
}

country.addEventListener('change', updateCountry);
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
customCode.addEventListener('input', clearError);
message.addEventListener('input', clearError);

toggle.addEventListener('click', () => {
  const opening = messageWrap.hidden;
  messageWrap.hidden = !opening;
  toggle.setAttribute('aria-expanded', String(opening));
  const label = toggle.querySelector('span');
  if (label) label.textContent = opening ? 'Ocultar mensaje' : 'Agregar un mensaje';
  if (opening) message.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearError();
  const result = validatePhone(phone.value, country.value, customCode.value);
  if (!result.ok) {
    const target = result.field === 'phone' ? phone : customCode.disabled ? country : customCode;
    target.setAttribute('aria-invalid', 'true');
    if (result.field === 'phone') phoneField.classList.add('invalid');
    error.textContent = result.error;
    error.hidden = false;
    target.focus();
    return;
  }

  // No storage, API calls, or analytics: only the explicit user action navigates.
  window.location.assign(buildWhatsAppUrl(result.international, message.value));
});

updateCountry();
submit.disabled = false;
