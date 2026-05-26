import React, { useEffect, useRef, useState } from 'react';

const PORTAL_ID = process.env.REACT_APP_HUBSPOT_PORTAL_ID;
const FORM_ID = process.env.REACT_APP_HUBSPOT_FORM_ID;

/**
 * Lightweight modal (Paragon 23+ has no legacy Modal export).
 * @param {{ isOpen: boolean, onClose: () => void, onSubmitted?: () => void, hubspotContext?: object }} props
 */
export default function HubspotWaitlistModal({ isOpen, onClose, onSubmitted, hubspotContext }) {
  const containerRef = useRef(null);
  const dialogRef = useRef(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !PORTAL_ID || !FORM_ID || !containerRef.current) {
      return undefined;
    }
    setLoadError(false);
    const targetId = 'cba-hubspot-waitlist-form';
    containerRef.current.innerHTML = `<div id="${targetId}"></div>`;

    const script = document.createElement('script');
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.src = 'https://js.hsforms.net/forms/embed/v2.js';
    script.onload = () => {
      try {
        if (window.hbspt?.forms?.create) {
          window.hbspt.forms.create({
            portalId: PORTAL_ID,
            formId: FORM_ID,
            target: `#${targetId}`,
            onFormSubmitted: () => {
              onSubmitted?.();
            },
          });
        } else {
          setLoadError(true);
        }
      } catch (_e) {
        setLoadError(true);
      }
    };
    script.onerror = () => setLoadError(true);
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, [isOpen, onSubmitted]);

  if (!isOpen) {
    return null;
  }

  const missingConfig = !PORTAL_ID || !FORM_ID;

  return (
    <div className="catalog-modal" role="presentation">
      <button
        type="button"
        className="catalog-modal__backdrop"
        aria-label="Close waitlist dialog"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        className="catalog-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="catalog-waitlist-title"
        tabIndex={-1}
      >
        <header className="catalog-modal__header">
          <h2 id="catalog-waitlist-title" className="catalog-modal__title">
            Join waitlist
          </h2>
          <button type="button" className="catalog-modal__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </header>
        <div className="catalog-modal__body">
          {missingConfig && (
            <p className="cba-catalog-page__empty">
              Waitlist form is not configured yet. Add REACT_APP_HUBSPOT_PORTAL_ID and
              REACT_APP_HUBSPOT_FORM_ID to your environment, or contact us to join the waitlist for{' '}
              <strong>{hubspotContext?.itemTitle || 'this offering'}</strong>.
            </p>
          )}
          {!missingConfig && loadError && (
            <p className="cba-catalog-page__empty" role="alert">
              Unable to load the waitlist form. Please try again later or contact us.
            </p>
          )}
          {!missingConfig && !loadError && <div ref={containerRef} />}
          {hubspotContext?.itemTitle && (
            <p className="catalog-waitlist-context">
              <strong>{hubspotContext.itemTitle}</strong>
            </p>
          )}
        </div>
        <footer className="catalog-modal__footer">
          <button type="button" className="cba-catalog-page__reset" onClick={onClose}>
            Close
          </button>
        </footer>
      </div>
    </div>
  );
}
