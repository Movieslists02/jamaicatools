import { businessActionRoutes } from "./businessAnalytics.js";
// Explicit, first-party opt-in for the GA4 destination. This does not change
// the existing AdSense message or advertising consent choices.
const SITE_ORIGIN = "https://jamaicatools.com";
const ID_PATTERN = /^G-[A-Z0-9]{4,20}$/;

function safeReferrer(raw, routes) {
  try {
    const url = new URL(raw);
    if (!["https:", "http:"].includes(url.protocol)) return "";
    if (url.origin !== SITE_ORIGIN) return url.origin + "/";
    return routes.has(url.pathname) ? SITE_ORIGIN + url.pathname : SITE_ORIGIN + "/";
  } catch {
    return "";
  }
}

export function createAnalyticsController({ browser, document, measurementId, routes }) {
  if (
    !browser ||
    !document ||
    browser.location.origin !== SITE_ORIGIN ||
    !ID_PATTERN.test(measurementId || "") ||
    typeof browser.gtag !== "function"
  ) {
    return null;
  }

  const disableKey = "ga-disable-" + measurementId;
  let consented = false;
  let route = null;
  let script = null;
  let loaded = false;
  let configured = false;
  let lastPage = "";
  let previousPage = "";
  let pendingAttempt = 0;
  let sourceReferrer = safeReferrer(document.referrer, routes);

  // Even if Google Ads loads part of the shared tag runtime, GA4 remains off.
  browser[disableKey] = true;

  function clearAnalyticsCookies() {
    // Remove only the standard GA4 cookies created for this website/stream.
    const names = ["_ga", "_ga_" + measurementId.slice(2)];
    for (const name of names) {
      for (const domain of ["", "; Domain=jamaicatools.com"]) {
        try {
          document.cookie = name + "=; Max-Age=0; Path=/; Secure; SameSite=Lax" + domain;
        } catch {
          // Storage may be disabled by the browser.
        }
      }
    }
  }

  function pause() {
    browser[disableKey] = true;
    lastPage = "";
    if (script && !loaded) {
      pendingAttempt += 1;
      script.remove();
      script = null;
    }
  }

  function pageFields() {
    if (!route) return null;
    const title = routes.get(route.pathname);
    // Never measure unknown paths or pages containing arbitrary query/hash
    // values (search terms, form input, pasted private data, etc.).
    if (!title || route.search || route.hash) return null;
    return {
      page_location: SITE_ORIGIN + route.pathname,
      page_title: title,
      page_referrer: previousPage || sourceReferrer,
    };
  }

  function sendPage() {
    const fields = pageFields();
    if (!consented || !fields) {
      pause();
      return;
    }
    if (!loaded || lastPage === fields.page_location) return;

    browser[disableKey] = false;
    if (!configured) {
      browser.gtag("js", new Date());
      browser.gtag("config", measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        cookie_domain: "jamaicatools.com",
        ...fields,
      });
      configured = true;
    }
    browser.gtag("event", "page_view", {
      send_to: measurementId,
      ...fields,
    });
    lastPage = fields.page_location;
    previousPage = fields.page_location;
  }

  function sync() {
    if (!consented || !pageFields()) {
      pause();
      return;
    }
    if (loaded) {
      sendPage();
      return;
    }
    if (script) return;

    const attempt = ++pendingAttempt;
    const tag = document.createElement("script");
    tag.id = "jamaicatools-ga4";
    tag.async = true;
    tag.referrerPolicy = "no-referrer";
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    tag.onload = () => {
      if (attempt !== pendingAttempt || script !== tag) return;
      loaded = true;
      sendPage();
    };
    tag.onerror = () => {
      if (attempt !== pendingAttempt || script !== tag) return;
      tag.remove();
      script = null;
      browser[disableKey] = true;
    };
    script = tag;
    document.head.appendChild(tag);
  }

  return {
    setConsent(value) {
      const next = value === true;
      if (next === consented) return;
      consented = next;
      if (!consented) {
        pause();
        browser.gtag("consent", "update", { analytics_storage: "denied" });
        clearAnalyticsCookies();
        previousPage = "";
        sourceReferrer = "";
        return;
      }
      browser.gtag("consent", "update", { analytics_storage: "granted" });
      sync();
    },
    trackBusinessAction(action) {
      // Never queue an interaction for later delivery. It must occur on a
      // known canonical page while consent is active and the tag is ready.
      if (!Object.hasOwn(businessActionRoutes, action) || !consented || !loaded || !configured ||
          route?.pathname !== businessActionRoutes[action] || browser[disableKey]) return;
      const fields = pageFields();
      if (!fields || lastPage !== fields.page_location) return;
      browser.gtag("event", "business_action", { send_to: measurementId, action_name: action, ...fields });
    },
    navigate({ pathname, search = "", hash = "" }) {
      route = { pathname, search, hash };
      sync();
    },
  };
}
