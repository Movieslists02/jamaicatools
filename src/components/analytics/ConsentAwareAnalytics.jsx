import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import tools from "../../data/tools.js";
import blogPosts from "../../data/blogPosts.js";
import { BUSINESS_ACTION_EVENT } from "../../utils/businessAnalytics.js";
import { createAnalyticsController } from "../../utils/analytics.js";
import {
  CONSENT_STORAGE_KEY,
  CONSENT_UPDATED_EVENT,
  readStoredConsent,
} from "../../utils/cookiePreferences.js";

const routes = new Map([
  ["/", "JamaicaTools"],
  ["/tools", "Tools"],
  ["/business", "Business Tools"],
  ["/blog", "Blog"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/faq", "FAQ"],
  ["/privacy", "Privacy Policy"],
  ["/terms", "Terms"],
  ["/cookies", "Cookie Policy"],
  ["/disclaimer", "Disclaimer"],
  ["/accessibility", "Accessibility"],
  ["/ai-policy", "AI Usage Policy"],
  ...tools.map((tool) => ["/tools/" + tool.slug, tool.title]),
  ...blogPosts.map((post) => ["/blog/" + post.slug, post.title]),
]);

let controller;
function getController() {
  if (controller === undefined) {
    controller = createAnalyticsController({
      browser: window,
      document,
      measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID,
      routes,
    });
  }
  return controller;
}

export default function ConsentAwareAnalytics() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    const analytics = getController();
    if (!analytics) return undefined;
    const syncConsent = () =>
      analytics.setConsent(readStoredConsent(window)?.analytics === true);
    const onConsent = (event) =>
      analytics.setConsent(event.detail?.analytics === true);
    const onStorage = (event) => {
      if (event.key === CONSENT_STORAGE_KEY || event.key === null) syncConsent();
    };

    const onBusinessAction = event => {
      syncConsent();
      analytics.trackBusinessAction(event.detail);
    };
    window.addEventListener(BUSINESS_ACTION_EVENT, onBusinessAction);
    window.addEventListener(CONSENT_UPDATED_EVENT, onConsent);
    window.addEventListener("storage", onStorage);
    syncConsent();
    return () => {
      window.removeEventListener(BUSINESS_ACTION_EVENT, onBusinessAction);
      window.removeEventListener(CONSENT_UPDATED_EVENT, onConsent);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    getController()?.navigate({ pathname, search, hash });
  }, [pathname, search, hash]);

  return null;
}
