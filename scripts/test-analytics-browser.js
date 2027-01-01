// Run against the production build, or set ANALYTICS_TEST_ID to match a test build.
// All website files and the Google tag are intercepted locally. No live data
// is sent to Google, AdSense, JamaicaTools, or any other site.
import { chromium } from "playwright";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname } from "node:path";
import assert from "node:assert/strict";

const root = resolve("dist"), site = "https://jamaicatools.com";
const id = process.env.ANALYTICS_TEST_ID || "G-TQ6XRGT74K";
const cookieKey = "jamaicatools-cookie-consent";
assert.match(id, /^G-[A-Z0-9]{4,20}$/);
const types = {
  ".html": "text/html", ".js": "text/javascript", ".css": "text/css",
  ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json",
};
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_EXECUTABLE || undefined,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu",
    ...(process.env.CHROMIUM_EXECUTABLE ? ["--single-process"] : [])],
});
try {
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 1280, height: 900 } });
  let requests = 0;
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin === "https://www.googletagmanager.com" &&
        url.pathname === "/gtag/js" && url.searchParams.get("id") === id) {
      requests += 1;
      return route.fulfill({ status: 200, contentType: "text/javascript", body: "void 0;" });
    }
    if (url.origin !== site) return route.abort();
    let file = resolve(root, "." + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + "/") && file !== root) return route.abort();
    if (url.pathname === "/") file = resolve(root, "index.html");
    if (!(await stat(file).catch(() => null))?.isFile()) file += ".html";
    if (!(await stat(file).catch(() => null))?.isFile()) {
      return route.fulfill({
        status: 404, contentType: "text/html", body: await readFile(resolve(root, "404.html")),
      });
    }
    return route.fulfill({ status: 200,
      contentType: types[extname(file)] || "application/octet-stream", body: await readFile(file) });
  });

  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  async function views(tab) {
    return tab.evaluate(() => (window.dataLayer || []).map((x) => Array.from(x))
      .filter((x) => x[0] === "event" && x[1] === "page_view").map((x) => x[2]));
  }
  async function waitForViews(tab, count) {
    await tab.waitForFunction((n) => (window.dataLayer || []).map((x) => Array.from(x))
      .filter((x) => x[0] === "event" && x[1] === "page_view").length === n, count);
  }
  const disabled = (tab) => tab.evaluate((measurementId) => window["ga-disable-" + measurementId], id);

  await page.goto(site);
  await page.getByRole("button", { name: "Reject Optional", exact: true }).waitFor();
  assert.equal(requests, 0);
  assert.equal((await views(page)).length, 0);
  await page.getByRole("button", { name: "Reject Optional", exact: true }).click();
  assert.equal(requests, 0);
  await page.getByRole("button", { name: "Cookie Settings", exact: true }).click();
  await page.getByRole("checkbox", { name: /Analytics/ }).check();
  await page.getByRole("button", { name: "Save Preferences", exact: true }).click();
  await waitForViews(page, 1);
  assert.equal(requests, 1);
  assert.equal((await views(page))[0].page_location, site + "/");
  const consent = await page.evaluate((key) => JSON.parse(localStorage.getItem(key)), cookieKey);
  assert.deepEqual(consent.preferences, { necessary: true, analytics: true, advertising: false });

  await page.locator('a[href="/tools/loan-calculator"]').first().click();
  await page.waitForURL(site + "/tools/loan-calculator");
  await waitForViews(page, 2);
  assert.equal(requests, 1);
  assert.equal((await views(page))[1].page_location, site + "/tools/loan-calculator");

  const second = await context.newPage();
  await second.goto(site + "/tools/nis-calculator");
  await waitForViews(second, 1);
  assert.equal(requests, 2);
  await page.getByRole("button", { name: "Cookie Settings", exact: true }).click();
  await page.getByRole("button", { name: "Reject Optional", exact: true }).click();
  await second.waitForFunction((measurementId) => window["ga-disable-" + measurementId] === true, id);
  assert.equal(await disabled(page), true);
  assert.equal(await disabled(second), true);
  assert.equal((await views(page)).length, 2);
  assert.equal((await views(second)).length, 1);
  await second.close();

  await page.goto(site + "/tools?category=Finance");
  await page.getByRole("button", { name: "Cookie Settings", exact: true }).click();
  await page.getByRole("checkbox", { name: /Analytics/ }).check();
  await page.getByRole("button", { name: "Save Preferences", exact: true }).click();
  await page.getByRole("button", { name: "Save Preferences", exact: true }).waitFor({state: "hidden"});
  assert.equal(requests, 2);
  assert.equal(await disabled(page), true);
  assert.equal((await views(page)).length, 0);

  await page.goto(site + "/tools/loan-calculator");
  await waitForViews(page, 1);
  assert.equal(requests, 3);
  assert.ok((await views(page)).every((event) => !event.page_location.includes("?")));
  const actions=tab=>tab.evaluate(()=>(window.dataLayer||[]).map(x=>Array.from(x)).filter(x=>x[0]==="event"&&x[1]==="business_action").map(x=>x[2]));
  await page.goto(site + "/business");
  await waitForViews(page,1);
  await page.getByRole("link",{name:"Share your interest",exact:true}).click();
  await page.waitForURL(site + "/contact?inquiry=premium-business");
  assert.equal((await actions(page)).length,1);
  assert.equal((await actions(page))[0].action_name,"premium_interest_opened");
  await page.goto(site+"/tools/tip-calculator");
  await waitForViews(page,1);
  await page.getByLabel("Bill amount",{exact:true}).fill("74.39");
  await page.getByRole("button",{name:"Calculate tip and split",exact:true}).click();
  await page.getByTestId("tip-total").waitFor();
  assert.equal((await actions(page)).length,1);
  assert.equal((await actions(page))[0].action_name,"bill_split_calculated");
  assert.ok(!JSON.stringify(await actions(page)).includes("74.39"));
  await page.getByRole("button",{name:"Cookie Settings",exact:true}).click();
  await page.getByRole("button",{name:"Reject Optional",exact:true}).click();
  await page.getByRole("button",{name:"Calculate tip and split",exact:true}).click();
  assert.equal((await actions(page)).length,1);
  assert.deepEqual(errors, []);
  console.log("PASS no GA tag before consent, reject, optional-only grant, SPA page views, cross-tab withdrawal, query exclusion and reload persistence.");
} finally {
  await browser.close();
}
