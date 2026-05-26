import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initAnalytics, trackPageView, trackEvent, AnalyticsEvents } from '../utils/analytics';

export function usePageTracking() {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const path = `${location.pathname}${location.search}`;
    trackPageView(path);

    if (location.pathname === '/catalog') {
      trackEvent(AnalyticsEvents.CATALOG_VIEWED);
    } else if (location.pathname.startsWith('/courses/')) {
      trackEvent(AnalyticsEvents.COURSE_DETAIL_VIEWED, { course_key: location.pathname.split('/').pop() });
    } else if (location.pathname.startsWith('/programs/')) {
      trackEvent(AnalyticsEvents.PROGRAM_DETAIL_VIEWED, { program_uuid: location.pathname.split('/').pop() });
    }
  }, [location.pathname, location.search]);
}
