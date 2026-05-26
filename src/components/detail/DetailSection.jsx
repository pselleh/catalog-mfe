import React from 'react';

/**
 * @param {{ title?: string, children: React.ReactNode, className?: string, plain?: boolean }} props
 */
export default function DetailSection({ title, children, className = '', plain = false }) {
  if (plain) {
    return (
      <section className={`cba-catalog-page__detail-content-section ${className}`.trim()}>
        {title && <h3 className="cba-catalog-page__detail-content-section-title">{title}</h3>}
        <div className="cba-catalog-page__detail-content-section-body">{children}</div>
      </section>
    );
  }

  return (
    <section className={`cba-catalog-page__detail-panel ${className}`.trim()}>
      {title && <h2 className="cba-catalog-page__detail-panel-title">{title}</h2>}
      <div className="cba-catalog-page__detail-panel-body">{children}</div>
    </section>
  );
}
