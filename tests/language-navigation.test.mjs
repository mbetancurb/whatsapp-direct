import assert from 'node:assert/strict';
import test from 'node:test';
import { localeForPath } from '../src/browser/i18n.ts';
import { installLanguageNavigation } from '../src/browser/language-navigation.ts';

function fixture({ initial = 'es', failPush = false } = {}) {
  let locale = initial;
  const link = new EventTarget();
  const browser = new EventTarget();
  const location = { pathname: initial === 'es' ? '/' : '/en/' };
  const visited = [];
  const renders = [];
  browser.location = location;
  browser.history = {
    pushState(state, title, path) {
      if (failPush) throw new Error('History unavailable');
      visited.push({ state, title, path });
      location.pathname = path;
    },
  };
  installLanguageNavigation(link, () => locale, next => {
    locale = next;
    renders.push(next);
  }, browser);

  function click(overrides = {}) {
    const event = Object.assign(new Event('click', { cancelable: true }), {
      button: 0, metaKey: false, ctrlKey: false, shiftKey: false, altKey: false, ...overrides,
    });
    link.dispatchEvent(event);
    return event.defaultPrevented;
  }
  function pop(pathname) {
    location.pathname = pathname;
    browser.dispatchEvent(new Event('popstate'));
  }
  return { link, browser, visited, renders, click, pop, current: () => locale };
}

test('only the two supported locale routes are recognized', () => {
  assert.equal(localeForPath('/'), 'es');
  assert.equal(localeForPath('/en/'), 'en');
  assert.equal(localeForPath('/en'), 'en');
  assert.equal(localeForPath('/en/unknown'), undefined);
  assert.equal(localeForPath('/other'), undefined);
});

test('switches languages using history instead of document navigation, without storing form data', () => {
  const app = fixture();
  assert.equal(app.click(), true);
  assert.equal(app.current(), 'en');
  assert.equal(app.click(), true);
  assert.equal(app.current(), 'es');
  assert.deepEqual(app.renders, ['en', 'es']);
  assert.deepEqual(app.visited, [
    { state: null, title: '', path: '/en/' },
    { state: null, title: '', path: '/' },
  ]);
});

test('back and forward restore the associated language without creating extra entries', () => {
  const app = fixture({ initial: 'en' });
  app.click();
  app.pop('/en/');
  assert.equal(app.current(), 'en');
  app.pop('/');
  assert.equal(app.current(), 'es');
  app.pop('/');
  app.pop('/nonexistent');
  assert.deepEqual(app.renders, ['es', 'en', 'es']);
  assert.equal(app.visited.length, 1);
});

test('modified or non-primary clicks retain the native anchor behavior', () => {
  const app = fixture();
  for (const overrides of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true }, { altKey: true }, { button: 1 }, { button: 2 }]) {
    assert.equal(app.click(overrides), false);
  }
  assert.equal(app.current(), 'es');
  assert.deepEqual(app.renders, []);
  assert.deepEqual(app.visited, []);
});

test('if the History API fails, the real language link still navigates normally', () => {
  const app = fixture({ failPush: true });
  assert.equal(app.click(), false);
  assert.equal(app.current(), 'es');
  assert.deepEqual(app.renders, []);
});
