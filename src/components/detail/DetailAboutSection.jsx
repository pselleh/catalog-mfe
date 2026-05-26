import React from 'react';

/**
 * Main description block below the hero banner.
 * @param {{ title: string, intro?: React.ReactNode, children: React.ReactNode }} props
 */
export default function DetailAboutSection({ title, intro, children }) {
  return (
    <section className="cba-catalog-page__detail-about" aria-labelledby="detail-about-heading">
      <h2 id="detail-about-heading" className="cba-catalog-page__detail-about-title">
        {title}
      </h2>
      {intro && <div className="cba-catalog-page__detail-about-intro">{intro}</div>}
      <div className="cba-catalog-page__detail-prose">{children}</div>
    </section>
  );
}
