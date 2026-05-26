import React from 'react';

/**
 * @param {{ creditText?: string|null }} props
 */
export default function DetailCreditHighlight({ creditText }) {
  if (!creditText) {
    return null;
  }

  return (
    <p className="cba-catalog-page__detail-credit-highlight">
      <span className="cba-catalog-page__detail-credit-highlight-label">Continuing education</span>
      {creditText}
    </p>
  );
}
