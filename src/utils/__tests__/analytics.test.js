import { describe, expect, it } from "vitest";
import { createAnalyticsController } from "../analytics.js";
import {
  CONSENT_STORAGE_KEY, CONSENT_VERSION, readStoredConsent,
} from "../cookiePreferences.js";

const measurementId = "G-TEST123456";
const routes = new Map([["/", "JamaicaTools"], ["/tools/loan-calculator", "Loan Calculator"], ["/business","Business Tools"], ["/tools/invoice-generator","Invoice Generator"]]);

function setup(options = {}) {
  const tags = [], commands = [], cookies = [];
  const browser = {
    location: { origin: options.origin || "https://jamaicatools.com" },
    gtag: (...args) => commands.push(args),
  };
  const document = {
    referrer: options.referrer ?? "https://example.org/path?email=secret@example.org#private",
    head: { appendChild: (tag) => tags.push(tag) },
    createElement: () => ({ remove() { this.removed = true; } }),
    set cookie(value) { cookies.push(value); },
  };
  const controller = createAnalyticsController({
    browser, document, measurementId: options.id ?? measurementId, routes,
  });
  const events = () => commands.filter((c) => c[0] === "event");
  const configs = () => commands.filter((c) => c[0] === "config");
  return { controller, browser, tags, commands, cookies, events, configs };
}

describe("consent-aware GA4", () => {
  it("does not load on preview, localhost or missing/malformed IDs", () => {
    for (const origin of ["http://localhost:5173", "https://anything.netlify.app", "https://www.jamaicatools.com"]) {
      expect(setup({ origin }).controller).toBeNull();
    }
    expect(setup({ id: "" }).controller).toBeNull();
    expect(setup({ id: "G-bad" }).controller).toBeNull();
  });
  it("does not load or send commands before explicit grant, including reject", () => {
    const { controller, tags, commands, browser } = setup();
    controller.navigate({ pathname: "/" });
    controller.setConsent(false);
    controller.setConsent("true");
    expect(tags).toEqual([]);
    expect(commands).toEqual([]);
    expect(browser["ga-disable-" + measurementId]).toBe(true);
  });
  it("loads once after explicit consent, configures once, sends one page view per change", () => {
    const { controller, tags, configs, events, browser } = setup();
    controller.navigate({ pathname: "/" });
    controller.setConsent(true);
    controller.setConsent(true);
    expect(tags).toHaveLength(1);
    expect(events()).toHaveLength(0);
    expect(browser["ga-disable-" + measurementId]).toBe(true);
    tags[0].onload();
    expect(configs()).toHaveLength(1);
    expect(configs()[0][2]).toMatchObject({
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: "https://jamaicatools.com/",
      page_referrer: "https://example.org/",
    });
    controller.navigate({ pathname: "/" });
    controller.navigate({ pathname: "/tools/loan-calculator" });
    expect(events()).toHaveLength(2);
    expect(events()[1][2]).toMatchObject({
      send_to: measurementId,
      page_location: "https://jamaicatools.com/tools/loan-calculator",
      page_referrer: "https://jamaicatools.com/",
      page_title: "Loan Calculator",
    });
    expect(tags).toHaveLength(1);
  });
  it("tracks only the safe current page and never queues refused browsing", () => {
    const { controller, tags, events } = setup();
    controller.navigate({ pathname: "/" });
    controller.navigate({ pathname: "/tools/loan-calculator" });
    controller.setConsent(true);
    tags[0].onload();
    expect(events()).toHaveLength(1);
    expect(events()[0][2].page_location).toBe("https://jamaicatools.com/tools/loan-calculator");
  });
  it("excludes unknown, query, and hash routes before and after grant", () => {
    const { controller, tags, events, browser } = setup();
    controller.navigate({ pathname: "/private-secret", search: "?email=user@example.com" });
    controller.setConsent(true);
    expect(tags).toHaveLength(0);
    controller.navigate({ pathname: "/", hash: "#private" });
    expect(tags).toHaveLength(0);
    controller.navigate({ pathname: "/" });
    tags[0].onload();
    controller.navigate({ pathname: "/tools/loan-calculator", search: "?amount=123" });
    expect(browser["ga-disable-" + measurementId]).toBe(true);
    expect(events()).toHaveLength(1);
    controller.navigate({ pathname: "/tools/loan-calculator" });
    expect(events()).toHaveLength(2);
    expect(JSON.stringify(events())).not.toMatch(/private|amount=123|@example/);
  });
  it("revokes permission, disables collection, clears GA cookies and regrants without duplicate config", () => {
    const { controller, tags, configs, events, commands, cookies, browser } = setup();
    controller.navigate({ pathname: "/" });
    controller.setConsent(true);
    tags[0].onload();
    controller.setConsent(false);
    expect(browser["ga-disable-" + measurementId]).toBe(true);
    expect(cookies).toHaveLength(4);
    expect(cookies.every((c) => c.includes("Max-Age=0"))).toBe(true);
    expect(commands.at(-1)).toEqual(["consent", "update", { analytics_storage: "denied" }]);
    controller.navigate({ pathname: "/tools/loan-calculator" });
    expect(events()).toHaveLength(1);
    controller.setConsent(true);
    expect(tags).toHaveLength(1);
    expect(configs()).toHaveLength(1);
    expect(events()).toHaveLength(2);
  });
  it("ignores a delayed tag load after withdrawal, and safely retries after regrant", () => {
    const { controller, tags, configs, events } = setup();
    controller.navigate({ pathname: "/" });
    controller.setConsent(true);
    controller.setConsent(false);
    expect(tags[0].removed).toBe(true);
    tags[0].onload();
    expect(events()).toHaveLength(0);
    expect(configs()).toHaveLength(0);
    controller.setConsent(true);
    expect(tags).toHaveLength(2);
    tags[1].onload();
    expect(events()).toHaveLength(1);
  });
  it("recovers from script errors on a later navigation without recording failed views", () => {
    const { controller, tags, events } = setup();
    controller.navigate({ pathname: "/" });
    controller.setConsent(true);
    tags[0].onerror();
    expect(events()).toHaveLength(0);
    controller.navigate({ pathname: "/tools/loan-calculator" });
    tags[1].onload();
    expect(events()).toHaveLength(1);
  });
});

describe("versioned consent storage", () => {
  const valid = { necessary: true, analytics: true, advertising: false };
  const read = (value) => readStoredConsent({
    localStorage: { getItem: (key) => key === CONSENT_STORAGE_KEY ? JSON.stringify(value) : null },
  });
  it("requires version 2 with explicit boolean choices", () => {
    expect(read({ version: CONSENT_VERSION, preferences: valid })).toEqual(valid);
    expect(read({ version: 1, preferences: valid })).toBeNull();
    expect(read({ version: CONSENT_VERSION, preferences: { ...valid, analytics: "true" } })).toBeNull();
    expect(read({ version: CONSENT_VERSION, preferences: {} })).toBeNull();
  });
  it("fails closed on blocked or invalid storage", () => {
    expect(readStoredConsent({ localStorage: { getItem: () => { throw new Error("blocked"); } } })).toBeNull();
    expect(readStoredConsent({ localStorage: { getItem: () => "<invalid>" } })).toBeNull();
  });
});

describe("business action measurement", () => {
  it("counts only static permitted actions on the matching canonical page after opt-in", () => {
    const {controller,tags,events}=setup();
    controller.navigate({pathname:"/tools/invoice-generator"});
    controller.trackBusinessAction("invoice_calculated");
    controller.setConsent(true);
    controller.trackBusinessAction("invoice_calculated");
    expect(events()).toHaveLength(0);
    tags[0].onload();
    controller.trackBusinessAction("invoice_calculated");
    controller.trackBusinessAction("premium_interest_opened");
    controller.trackBusinessAction("private customer name");
    controller.trackBusinessAction({action:"invoice_calculated",amount:123});
    controller.trackBusinessAction("toString");
    const actions=events().filter(event=>event[1]==="business_action");
    expect(actions).toHaveLength(1);
    expect(actions[0][2]).toEqual({send_to:measurementId,action_name:"invoice_calculated",page_location:"https://jamaicatools.com/tools/invoice-generator",page_title:"Invoice Generator",page_referrer:"https://jamaicatools.com/tools/invoice-generator"});
  });
  it("drops actions on query/hash routes and immediately stops after withdrawal",()=>{
    const {controller,tags,events}=setup();
    controller.navigate({pathname:"/business",search:"?private=secret"});
    controller.setConsent(true);
    controller.trackBusinessAction("premium_interest_opened");
    expect(tags).toHaveLength(0);
    controller.navigate({pathname:"/business"});
    tags[0].onload();
    controller.trackBusinessAction("premium_interest_opened");
    controller.navigate({pathname:"/business",hash:"#private"});
    controller.trackBusinessAction("premium_interest_opened");
    controller.navigate({pathname:"/business"});
    controller.setConsent(false);
    controller.trackBusinessAction("premium_interest_opened");
    expect(events().filter(event=>event[1]==="business_action")).toHaveLength(1);
    expect(JSON.stringify(events())).not.toMatch(/private|secret/);
  });
});
