// Client-side analytics event helper
declare global {
  interface Window {
    gtag: (...args: any[]) => void
    clarity: (...args: any[]) => void
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined') return

  // GA4
  if (window.gtag) {
    window.gtag('event', eventName, params)
  }

  // Clarity custom event
  if (window.clarity) {
    window.clarity('event', eventName)
  }
}

// Pre-defined event helpers
export const analytics = {
  ctaClick: (ctaLabel: string, page: string) =>
    trackEvent('cta_click', { cta_label: ctaLabel, page }),

  formStart: (formName: string) =>
    trackEvent('form_start', { form_name: formName }),

  formSubmit: (formName: string) =>
    trackEvent('form_submit', { form_name: formName }),

  formError: (formName: string, error: string) =>
    trackEvent('form_error', { form_name: formName, error }),

  pricingToggle: (billing: 'monthly' | 'annual') =>
    trackEvent('pricing_toggle', { billing }),

  planView: (planName: string) =>
    trackEvent('plan_view', { plan_name: planName }),

  bookingOpen: () =>
    trackEvent('booking_open'),

  resourceDownload: (resourceId: string) =>
    trackEvent('resource_download', { resource_id: resourceId }),

  industryPageView: (industry: string) =>
    trackEvent('industry_page_view', { industry }),
}
