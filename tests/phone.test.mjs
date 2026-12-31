import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePhone, buildWhatsAppUrl, normalizePhoneInput } from '../src/browser/phone.ts';

const valid = (raw, country, expected, code = '') =>
  assert.deepEqual(validatePhone(raw, country, code), { ok: true, international: expected });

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

test('custom country validates structural limits', () => {
  valid('123456789', 'OTHER', '81123456789', '+81');
  assert.equal(validatePhone('123456789', 'OTHER', '0').ok, false);
  assert.equal(validatePhone('123456789012345', 'OTHER', '81').ok, false);
  assert.equal(validatePhone('123456789', 'OTHER', '1234').ok, false);
  assert.equal(validatePhone('123456789', 'UNKNOWN').ok, false);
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
