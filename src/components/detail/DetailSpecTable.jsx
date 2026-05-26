import React from 'react';

/**
 * Rounded border wrapper — tables use collapse inside so radius clips correctly.
 * @param {{ caption?: string, className?: string, children: React.ReactNode }} props
 */
export default function DetailSpecTable({ caption, className = '', children }) {
  return (
    <div className={`cba-catalog-page__detail-spec-table-wrap ${className}`.trim()}>
      <table className="cba-catalog-page__detail-spec-table">
        {caption && (
          <caption className="cba-catalog-page__detail-spec-caption">{caption}</caption>
        )}
        {children}
      </table>
    </div>
  );
}
