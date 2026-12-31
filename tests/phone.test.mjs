import assert from 'node:assert/strict';
import test from 'node:test';
import { americanCountries, countryGroups, countries, countryOptionLabel, validatePhone, buildWhatsAppUrl, normalizePhoneInput } from '../src/browser/phone.ts';

const valid = (raw, country, expected) =>
  assert.deepEqual(validatePhone(raw, country), { ok: true, international: expected });

test('Colombia: local phone, whitespace and international paste', () => {
  valid('300 123 4567', 'CO', '573001234567');
  valid('+57 (300) 123-4567', 'CO', '573001234567');
  valid('0057 300 123 4567', 'CO', '573001234567');
  valid('604 123 4567', 'CO', '576041234567');
});

test('remove whitespace and invisible clipboard formatting without changing digits', () => {
  for (const separator of [' ', '\t', '\r\n', '\u00a0', '\u2007', '\u202f', '\u200b', '\u2060', '\ufeff', '\u200e', '\u200f', '\u202c']) {
    const raw = `300${separator}123${separator}4567`;
    assert.equal(normalizePhoneInput(raw), '3001234567');
    valid(raw, 'CO', '573001234567');
  }
  assert.equal(normalizePhoneInput(' +57\u202f(300)\u200b123-4567 '), '+57(300)123-4567');
  valid(' +57\u202f(300)\u200b123-4567 ', 'CO', '573001234567');
});

test('normalization does not silently discard invalid characters or mismatched prefixes', () => {
  assert.equal(normalizePhoneInput('300 abc/1234567'), '300abc/1234567');
  assert.equal(validatePhone('300 abc/1234567', 'CO').ok, false);
  assert.equal(validatePhone('+1\u202f202 555 0123', 'CO').ok, false);
});

test('reject invalid Colombian lengths and non-telephone characters', () => {
  for (const phone of ['', '123', '30012345678', 'hello', '300/1234567', '300abc4567', '1001234567', '6111234567', '0000000000', '++573001234567']) {
    assert.equal(validatePhone(phone, 'CO').ok, false, phone);
  }
});

test('do not silently change a mismatched international prefix', () => {
  assert.equal(validatePhone('+1 202 555 0123', 'CO').ok, false);
});

test('country-specific lengths and optional formatting', () => {
  valid('(202) 555-0123', 'US', '12025550123');
  valid('612 345 678', 'ES', '34612345678');
  valid('5512345678', 'MX', '525512345678');
  valid('02 12345678', 'IT', '390212345678');
  assert.equal(validatePhone('12345678', 'US').ok, false);
});

test('all 35 countries of the Americas have their assigned country code', () => {
  const expected = {
    AG: '1', AR: '54', BS: '1', BB: '1', BZ: '501', BO: '591', BR: '55', CA: '1', CL: '56', CO: '57',
    CR: '506', CU: '53', DM: '1', EC: '593', SV: '503', US: '1', GD: '1', GT: '502', GY: '592', HT: '509',
    HN: '504', JM: '1', MX: '52', NI: '505', PA: '507', PY: '595', PE: '51', DO: '1', KN: '1', LC: '1',
    VC: '1', SR: '597', TT: '1', UY: '598', VE: '58',
  };
  assert.deepEqual(Object.fromEntries(americanCountries.map(country => [country.id, country.code])), expected);
  assert.equal(americanCountries.length, 35);
  assert.equal(new Set(countries.map(country => country.id)).size, countries.length);
  assert.equal(countries[0].id, 'CO');
});

test('the selector contains exactly América and Otros países with all 42 supported countries', () => {
  assert.deepEqual(countryGroups.map(group => group.label), ['América', 'Otros países']);
  assert.deepEqual(countryGroups[1].countries.map(country => country.id), ['DE', 'AU', 'ES', 'FR', 'IT', 'PT', 'GB']);
  assert.equal(countries.length, 42);
  assert.deepEqual(countries, countryGroups.flatMap(group => group.countries));
  assert.ok(countries.every(country => /^[1-9]\d{0,2}$/.test(country.code)));
});

test('every listed country accepts a complete national and international number', () => {
  for (const country of countries) {
    const area = country.areaCodes?.[0] || (country.code === '1' ? '202' : '');
    const national = country.id === 'CO' ? '3001234567'
      : country.code === '1' ? area + '5550123'
      : area + '2'.repeat((country.lengths?.[0] ?? 9) - area.length);
    valid(national, country.id, country.code + national);
    valid('+' + country.code + ' ' + national, country.id, country.code + national);
    assert.equal(validatePhone('+' + country.code + national + '123456789012345', country.id).ok, false, country.id);
  }
});

test('NANP: local numbers for single-area countries and overlay area codes', () => {
  valid('555 0123', 'AG', '12685550123');
  valid('1 268 555 0123', 'AG', '12685550123');
  valid('+1 268 555 0123', 'AG', '12685550123');
  valid('001 242 555 0123', 'BS', '12425550123');
  for (const area of ['658', '876']) valid(area + '5550123', 'JM', '1' + area + '5550123');
  for (const area of ['809', '829', '849']) valid(area + '5550123', 'DO', '1' + area + '5550123');
  assert.equal(validatePhone('5550123', 'JM').ok, false);
  assert.equal(validatePhone('+1 242 555 0123', 'AG').ok, false);
  assert.equal(validatePhone('+1 555 0123', 'AG').ok, false);
  assert.equal(validatePhone('268 055 0123', 'AG').ok, false);
  assert.match(countryOptionLabel(countries.find(country => country.id === 'DO')), /\+1 809 \/ 829 \/ 849/);
});

test('country-specific lengths in the Caribbean and Central and South America', () => {
  valid('51234567', 'CU', '5351234567');
  valid('6123456', 'BZ', '5016123456');
  valid('6123456', 'GY', '5926123456');
  valid('34123456', 'HT', '50934123456');
  valid('212345', 'SR', '597212345');
  valid('8123456', 'SR', '5978123456');
});

test('Spain and UK: country codes, normal lengths and UK domestic zero', () => {
  valid('612 345 678', 'ES', '34612345678');
  valid('07700 900123', 'GB', '447700900123');
  valid('+44 7700 900123', 'GB', '447700900123');
  valid('0044 20 7946 0958', 'GB', '442079460958');
  assert.equal(validatePhone('+44 07700 900123', 'GB').ok, false);
  assert.equal(validatePhone('7700', 'GB').ok, false);
});

test('removed territory identifiers and manual country option cannot be selected', () => {
  for (const id of ['AI', 'AW', 'BM', 'BQ', 'CW', 'GL', 'GP', 'GF', 'KY', 'FK', 'TC', 'VG', 'VI', 'MQ', 'MS', 'PR', 'BL', 'MF', 'SX', 'PM', 'OTHER', 'UNKNOWN', '']) {
    assert.equal(countries.some(country => country.id === id), false, id);
    assert.deepEqual(validatePhone('123456789', id), { ok: false, error: 'Selecciona un país.', field: 'country' }, id);
  }
});

test('fixed WhatsApp origin and encoded optional message', () => {
  assert.equal(buildWhatsAppUrl('573001234567'), 'https://wa.me/573001234567');
  const message = 'Hola, ¿cómo estás? & # / 😊';
  const url = new URL(buildWhatsAppUrl('573001234567', message));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/573001234567');
  assert.equal(url.searchParams.get('text'), message);
  assert.throws(() => buildWhatsAppUrl('123/../../evil?x=1'));
  assert.throws(() => buildWhatsAppUrl('javascript:alert(1)'));
  assert.throws(() => buildWhatsAppUrl('0123456789'));
});
