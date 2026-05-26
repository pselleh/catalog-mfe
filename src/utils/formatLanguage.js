const LABELS = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
};

/**
 * @param {string|undefined|null} code
 * @returns {string}
 */
export function formatLanguage(code) {
  if (!code) {
    return '';
  }
  return LABELS[code] || code;
}
