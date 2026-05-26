import React from 'react';

/**
 * Lower detail page sections (video, outcomes, syllabus, …).
 * @param {{ title?: string, children: React.ReactNode }} props
 */
export default function DetailBlocks({ title, children }) {
  return (
    <div className="cba-catalog-page__detail-blocks">
      {title && <h2 className="cba-catalog-page__detail-blocks-title">{title}</h2>}
      <div className="cba-catalog-page__detail-blocks-inner">{children}</div>
    </div>
  );
}
