export type ConsentChoice = {
  analytics: boolean
  marketing: boolean
}

export const CONSENT_STORAGE_KEY = "dr_consent_v1"
export const CONSENT_OPEN_EVENT = "dr:open-consent"
export const CONSENT_CHANGE_EVENT = "dr:consent-change"

type GtagConsentValue = "granted" | "denied"

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "analytics" in parsed &&
      "marketing" in parsed &&
      typeof parsed.analytics === "boolean" &&
      typeof parsed.marketing === "boolean"
    ) {
      return { analytics: parsed.analytics, marketing: parsed.marketing }
    }
    return null
  } catch {
    return null
  }
}

export function hasMarketingConsent(): boolean {
  return readConsent()?.marketing === true
}

function toGtag(value: boolean): GtagConsentValue {
  return value ? "granted" : "denied"
}

export function applyConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(choice))
  } catch {
    // Storage can be unavailable (private mode); consent still applies to this page view.
  }

  window.gtag?.("consent", "update", {
    analytics_storage: toGtag(choice.analytics),
    ad_storage: toGtag(choice.marketing),
    ad_user_data: toGtag(choice.marketing),
    ad_personalization: toGtag(choice.marketing),
  })

  window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT))

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: "consent_update",
    consent_analytics: choice.analytics,
    consent_marketing: choice.marketing,
  })
}

// Runs before GTM loads: sets Consent Mode v2 defaults and restores a saved choice.
export const consentDefaultScript = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  functionality_storage: 'granted',
  security_storage: 'granted',
  wait_for_update: 500
});
gtag('set', 'ads_data_redaction', true);
gtag('set', 'url_passthrough', true);
try {
  var saved = JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}'));
  if (saved && typeof saved.analytics === 'boolean' && typeof saved.marketing === 'boolean') {
    var a = saved.analytics ? 'granted' : 'denied';
    var m = saved.marketing ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m });
    dataLayer.push({ event: 'consent_update', consent_analytics: saved.analytics, consent_marketing: saved.marketing });
  }
} catch (e) {}
`
