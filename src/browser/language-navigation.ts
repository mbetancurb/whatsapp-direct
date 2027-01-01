import { localeForPath, localePaths, otherLocale, type Locale } from './i18n.ts';

/**
 * Enhance the real language link when History API is available.
 * Keep ordinary navigation for modified clicks, disabled JavaScript or a failed history update.
 * History contains only the locale URL, never any form data.
 */
export function installLanguageNavigation(
  link: HTMLAnchorElement,
  currentLocale: () => Locale,
  render: (locale: Locale) => void,
  browser: Pick<Window, 'location' | 'history' | 'addEventListener'> = window,
): void {
  link.addEventListener('click', (event) => {
    if (
      event.defaultPrevented || event.button !== 0 || event.metaKey ||
      event.ctrlKey || event.shiftKey || event.altKey
    ) return;

    const next = otherLocale(currentLocale());
    try {
      browser.history.pushState(null, '', localePaths[next]);
    } catch {
      // The original anchor still works if History API is unavailable.
      return;
    }
    event.preventDefault();
    render(next);
  });

  browser.addEventListener('popstate', () => {
    const next = localeForPath(browser.location.pathname);
    if (next && next !== currentLocale()) render(next);
  });
}
