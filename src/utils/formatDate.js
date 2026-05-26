/**
 * @param {string|undefined|null} iso
 * @returns {string}
 */
export function formatDate(iso) {
  if (!iso) {
    return '';
  }
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) {
      return iso;
    }
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch (_e) {
    return iso;
  }
}
