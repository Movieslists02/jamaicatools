// Re-request consent when introducing a new analytics provider.
export const CONSENT_STORAGE_KEY = "jamaicatools-cookie-consent";
export const CONSENT_VERSION = 2;
export const CONSENT_UPDATED_EVENT = "jamaicatools:consent-updated";

export function readStoredConsent(browser) {
  try {
    const raw = browser.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const value = JSON.parse(raw);
    const preferences = value?.preferences;
    if (
      value?.version !== CONSENT_VERSION ||
      preferences?.necessary !== true ||
      typeof preferences.analytics !== "boolean" ||
      typeof preferences.advertising !== "boolean"
    ) {
      return null;
    }
    return preferences;
  } catch {
    return null;
  }
}
