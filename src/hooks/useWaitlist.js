import { useCallback, useState } from 'react';
import { AnalyticsEvents, trackEvent } from '../utils/analytics';

/**
 * @param {object} [hubspotContext]
 */
export function useWaitlist(hubspotContext) {
  const [open, setOpen] = useState(false);

  const openWaitlist = useCallback((ctxOverride) => {
    setOpen(true);
    const ctx = ctxOverride || hubspotContext;
    trackEvent(AnalyticsEvents.WAITLIST_OPENED, {
      item_type: ctx?.itemType,
      item_id: ctx?.itemId,
      source: ctx?.source,
    });
  }, [hubspotContext]);

  const closeWaitlist = useCallback(() => {
    setOpen(false);
  }, []);

  const onSubmitted = useCallback(() => {
    trackEvent(AnalyticsEvents.WAITLIST_SUBMITTED, {
      item_type: hubspotContext?.itemType,
      item_id: hubspotContext?.itemId,
    });
    setOpen(false);
  }, [hubspotContext]);

  return { open, openWaitlist, closeWaitlist, onSubmitted };
}
