import React from 'react';
import DetailEnrollCard from './DetailEnrollCard';
import DetailSidebarMedia from './DetailSidebarMedia';

/**
 * Sticky column: image, enroll CTA, and quick facts (CEU/PDU, schedule).
 * @param {{
 *   imageUrl?: string,
 *   imageTitle?: string,
 *   price?: number|null,
 *   priceText?: string|null,
 *   currency?: string|null,
 *   isAvailable?: boolean,
 *   waitlistEnabled?: boolean,
 *   availabilityText?: string,
 *   onWaitlist?: () => void,
 *   quickFacts?: { label: string, value: string }[],
 * }} props
 */
export default function DetailSidebar({
  imageUrl,
  imageTitle = '',
  price,
  priceText,
  currency,
  isAvailable,
  waitlistEnabled,
  availabilityText,
  onWaitlist,
  quickFacts = [],
}) {
  const hasQuickFacts = quickFacts.length > 0;

  return (
    <aside className="cba-catalog-page__detail-sidebar">
      <div className="cba-catalog-page__detail-sidebar-card">
        <DetailSidebarMedia imageUrl={imageUrl} title={imageTitle} />
        <DetailEnrollCard
          price={price}
          priceText={priceText}
          currency={currency}
          isAvailable={isAvailable}
          waitlistEnabled={waitlistEnabled}
          availabilityText={availabilityText}
          onWaitlist={onWaitlist}
        />
        {hasQuickFacts && (
          <div className="cba-catalog-page__detail-sidebar-body">
            <dl className="cba-catalog-page__detail-facts">
              {quickFacts.map((row) => (
                <div key={row.label} className="cba-catalog-page__detail-fact">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </aside>
  );
}
