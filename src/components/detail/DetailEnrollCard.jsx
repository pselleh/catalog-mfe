import React from 'react';
import { getLmsOrigin } from '../../utils/lmsOrigin';
import { formatDisplayPrice } from '../../utils/formatPrice';
import WaitlistButton from '../waitlist/WaitlistButton';

/**
 * @param {{
 *   price?: number|null,
 *   priceText?: string|null,
 *   currency?: string|null,
 *   isAvailable?: boolean,
 *   waitlistEnabled?: boolean,
 *   availabilityText?: string,
 *   onWaitlist?: () => void,
 * }} props
 */
export default function DetailEnrollCard({
  price,
  priceText,
  currency,
  isAvailable,
  waitlistEnabled,
  availabilityText,
  onWaitlist,
}) {
  const lms = getLmsOrigin();
  const priceLabel = formatDisplayPrice({ price, priceText, currency });
  const showWaitlist = waitlistEnabled && !isAvailable && onWaitlist;
  const showEnroll = isAvailable && !showWaitlist && lms;

  if (!priceLabel && !showWaitlist && !showEnroll && !availabilityText) {
    return null;
  }

  return (
    <div className="cba-catalog-page__detail-sidebar-enroll">
      {priceLabel && (
        <p className="cba-catalog-page__detail-enroll-price">
          <span className="cba-catalog-page__detail-enroll-price-label">Tuition</span>
          <span className="cba-catalog-page__detail-enroll-price-value">{priceLabel}</span>
        </p>
      )}
      {showEnroll && (
        <a className="cba-catalog-page__detail-enroll-btn" href={`${lms}/register`}>
          Enroll now
        </a>
      )}
      {showWaitlist && (
        <WaitlistButton
          label="Join waitlist"
          onClick={onWaitlist}
          className="cba-catalog-page__detail-enroll-btn cba-catalog-page__detail-enroll-btn--outline"
        />
      )}
      {!showEnroll && !showWaitlist && availabilityText && (
        <p className="cba-catalog-page__detail-enroll-status">{availabilityText}</p>
      )}
    </div>
  );
}
