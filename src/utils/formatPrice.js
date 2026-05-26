/**
 * Display price per spec: priceText wins; 0 → FREE*; numeric → currency.
 * @param {{ price?: number|null, priceText?: string|null, currency?: string|null }} item
 * @returns {string|null}
 */
export function formatDisplayPrice({ price, priceText, currency = 'USD' }) {
  if (priceText) {
    return priceText;
  }
  if (price === 0) {
    return 'FREE*';
  }
  if (price == null || Number.isNaN(Number(price))) {
    return null;
  }
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  } catch (_e) {
    return `$${price}`;
  }
}
