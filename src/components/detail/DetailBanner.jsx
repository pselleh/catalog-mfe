import React from 'react';

/**
 * Left column: meta pills, title, availability, short description (no image).
 * @param {{
 *   title: string,
 *   subtitle?: string,
 *   availabilityText?: string,
 *   isAvailable?: boolean,
 *   children?: React.ReactNode,
 * }} props
 */
export default function DetailBanner({
  title,
  subtitle,
  availabilityText,
  isAvailable,
  children,
}) {
  const availabilityClass = isAvailable
    ? 'cba-catalog-page__detail-availability--open'
    : 'cba-catalog-page__detail-availability--waitlist';

  return (
    <section className="cba-catalog-page__detail-banner" aria-labelledby="detail-page-title">
      {children}
      <h1 id="detail-page-title" className="cba-catalog-page__detail-title">
        {title}
      </h1>
      {availabilityText && (
        <p className={`cba-catalog-page__detail-availability ${availabilityClass}`}>
          {availabilityText}
        </p>
      )}
      {subtitle && <p className="cba-catalog-page__detail-lead">{subtitle}</p>}
    </section>
  );
}
