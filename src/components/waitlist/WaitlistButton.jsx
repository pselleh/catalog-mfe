import React from 'react';

/**
 * @param {{ label?: string, onClick: () => void, className?: string }} props
 */
export default function WaitlistButton({ label = 'Join waitlist', onClick, className = '' }) {
  return (
    <button
      type="button"
      className={`cba-catalog-page__detail-enroll-btn ${className}`.trim()}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
    >
      {label}
    </button>
  );
}
