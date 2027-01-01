import assert from 'node:assert/strict';
import test from 'node:test';
import { locales, localePaths, otherLocale, getLocale, translations } from '../src/browser/i18n.ts';
import { countries, localizedCountryGroups, countryOptionLabel, validatePhone, countryName } from '../src/browser/phone.ts';

test('language routes and fallback remain explicit', () => {
  assert.deepEqual(localePaths, { es: '/', en: '/en/' });
  assert.equal(getLocale('en-US'), 'en');
  assert.equal(getLocale('es-CO'), 'es');
  assert.equal(getLocale(''), 'es');
  assert.equal(otherLocale('es'), 'en');
  assert.equal(otherLocale('en'), 'es');
  assert.deepEqual(Object.keys(translations.es), Object.keys(translations.en));
  assert.deepEqual(Object.keys(translations.es.errors), Object.keys(translations.en.errors));
});

test('both languages offer the same 42 countries and localized group and country names', () => {
  for (const locale of locales) {
    const groups = localizedCountryGroups(locale);
    const localized = groups.flatMap(group => group.countries);
    assert.equal(localized.length, 42);
    assert.deepEqual(new Set(localized.map(country => country.id)), new Set(countries.map(country => country.id)));
    assert.equal(localized[0].id, 'CO');
    for (const country of localized) {
      assert.ok(countryName(country, locale));
      assert.ok(countryOptionLabel(country, locale).includes(`+${country.code}`));
    }
  }
  assert.deepEqual(localizedCountryGroups('en').map(group => group.label), ['Americas', 'Other countries']);
  const country = id => countries.find(country => country.id === id);
  assert.equal(countryOptionLabel(country('ES'), 'en'), '🇪🇸 Spain (+34)');
  assert.equal(countryOptionLabel(country('GB'), 'en'), '🇬🇧 United Kingdom (+44)');
  assert.equal(countryOptionLabel(country('US'), 'en'), '🇺🇸 United States (+1)');
  assert.equal(countryOptionLabel(country('DE'), 'en'), '🇩🇪 Germany (+49)');
});

test('the same number produces the same WhatsApp destination in English and Spanish', () => {
  for (const [raw, id] of [['(202) 555-0123', 'US'], ['07700 900123', 'GB'], ['+57 300 123 4567', 'CO'], ['612 345 678', 'ES']]) {
    const es = validatePhone(raw, id, 'es');
    assert.equal(es.ok, true);
    assert.deepEqual(validatePhone(raw, id, 'en'), es);
  }
});

test('all validation errors are localized without changing validation rules', () => {
  const cases = [
    ['', 'OTHER', 'Select a country.'],
    ['', 'US', 'Enter a phone number.'],
    ['abc', 'US', 'Use only numbers, spaces, hyphens, periods, parentheses, or a leading +.'],
    ['+57 3001234567', 'US', 'The dialing code does not match the selected country.'],
    ['+1 0000000000', 'US', 'Enter a valid phone number.'],
    ['+44 07700900123', 'GB', 'Omit the leading zero after the international dialing code.'],
    ['123', 'GB', 'The number for United Kingdom must have 9 or 10 digits, excluding the country code.'],
    ['123456789012345678', 'DE', 'The international number has an invalid length (maximum 15 digits).'],
    ['2025550123', 'AG', 'The number for Antigua and Barbuda must include one of these area codes: 268.'],
    ['2020550123', 'US', 'Enter a 10-digit number with a valid area code.'],
    ['1001234567', 'CO', 'In Colombia, use a 10-digit mobile number or a landline starting with 60.'],
    ['6111234567', 'CO', 'Colombian landline numbers start with 60.'],
  ];
  for (const [raw, id, expected] of cases) {
    const es = validatePhone(raw, id, 'es');
    const en = validatePhone(raw, id, 'en');
    assert.equal(es.ok, false, `Spanish: ${raw}, ${id}`);
    assert.equal(en.ok, false, `English: ${raw}, ${id}`);
    assert.equal(en.error, expected);
    assert.notEqual(es.error, en.error);
    assert.equal(es.field, en.field);
  }
});
