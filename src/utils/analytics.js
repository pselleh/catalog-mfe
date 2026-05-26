const MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID;

function gtagReady() {
  return typeof window !== 'undefined' && typeof window.gtag === 'function';
}

/**
 * Initialize GA4 once (idempotent).
 */
export function initAnalytics() {
  if (!MEASUREMENT_ID || typeof document === 'undefined') {
    return;
  }
  if (document.getElementById('cba-ga4-script')) {
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args) => {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { send_page_view: false });

  const script = document.createElement('script');
  script.id = 'cba-ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

/**
 * @param {string} name
 * @param {Record<string, unknown>} [params]
 */
export function trackEvent(name, params = {}) {
  if (!MEASUREMENT_ID || !gtagReady()) {
    return;
  }
  window.gtag('event', name, params);
}

export function trackPageView(path) {
  if (!MEASUREMENT_ID || !gtagReady()) {
    return;
  }
  window.gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
  });
}

export const AnalyticsEvents = {
  CATALOG_VIEWED: 'catalog_viewed',
  CATALOG_TAB_CHANGED: 'catalog_tab_changed',
  COURSE_CLICKED: 'course_clicked',
  PROGRAM_CLICKED: 'program_clicked',
  COURSE_DETAIL_VIEWED: 'course_detail_viewed',
  PROGRAM_DETAIL_VIEWED: 'program_detail_viewed',
  WAITLIST_OPENED: 'waitlist_opened',
  WAITLIST_SUBMITTED: 'waitlist_submitted',
  PAGINATION_CLICKED: 'pagination_clicked',
};
