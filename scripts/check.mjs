// Behaviour checks. URL = the site; MAIL_URL (optional) = an instance with working mail settings.
import { chromium } from "playwright-core";
const url = process.env.URL ?? "http://localhost:3000";
const mail = process.env.MAIL_URL;
const b = await chromium.launch({ channel: "chrome" });
let failed = 0;
const ok = (name, pass, extra = "") => { if (!pass) failed++; console.log(pass ? "pass" : "FAIL", name, extra); };
const fresh = async (o = {}) => (await b.newContext({ viewport: { width: 1440, height: 900 }, ...o })).newPage();

// Door
let p = await fresh();
await p.goto(url);
ok("door plays on first visit", await p.evaluate(() => document.getAnimations().length > 0));
await p.waitForTimeout(3300);
await p.reload();
ok("door opens again on reload", await p.evaluate(() => document.documentElement.dataset.door !== "open" && document.getAnimations().some((a) => a instanceof CSSAnimation)));
await p.waitForTimeout(3300);
ok("door ends open", await p.evaluate(() => document.documentElement.dataset.door === "open"));
const calm = await fresh({ reducedMotion: "reduce" });
await calm.goto(url);
ok("reduced motion: no animation", await calm.evaluate(() => document.getAnimations().length === 0));

// Materials by keyboard
const marble = p.getByRole("button", { name: "Marble" });
await marble.focus(); await p.keyboard.press("Enter");
ok("material changes by keyboard", (await marble.getAttribute("aria-pressed")) === "true" && await p.getByText("Seal it regularly").isVisible());

// Process drawing follows the scroll
const seen = [];
for (let i = 0; i < 5; i++) {
  await p.locator("ol > li").nth(i).evaluate((e) => { const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); });
  await p.waitForTimeout(1500);
  seen.push(await p.locator("[data-step]").first().getAttribute("data-step"));
  await p.screenshot({ path: `screenshots/process-${i + 1}.png` });
}
ok("process drawing develops", seen.join() === "0,1,2,3,4", seen.join());

// Questions
await p.locator("summary").first().focus(); await p.keyboard.press("Enter");
ok("question opens by keyboard", await p.locator("details").first().evaluate((d) => d.open));

// Short form, empty then unsendable
await p.getByRole("button", { name: "Book a consultation" }).click();
ok("empty form shows errors and moves focus", (await p.getByText("Please choose a room.").isVisible()) && (await p.evaluate(() => document.activeElement.name)) === "room");
const fillShort = async (page) => {
  await page.getByRole("radio", { name: "Both" }).check();
  await page.getByLabel("Name").fill("Test Person"); await page.getByLabel("Phone").fill("98765 43210"); await page.getByLabel("City").fill("Pune");
  await page.getByRole("button", { name: "Book a consultation" }).click();
};
await fillShort(p);
await p.getByText("it has not reached us").waitFor({ timeout: 15000 });
ok("no mail settings: honest failure, answers kept", (await p.getByLabel("Name").inputValue()) === "Test Person" && await p.getByLabel("Both").isChecked());

// Long form
const fillLong = async (page) => {
  await page.getByRole("button", { name: "Continue" }).click();
  ok("long form: step 1 checked", await page.getByText("Please choose a room.").isVisible());
  await page.getByRole("radio", { name: "Wardrobe" }).check(); await page.getByLabel(/Anything we should know/).fill("Loft over the door");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("City").fill("Jaipur"); await page.keyboard.press("Enter");
  await page.getByLabel("Name").waitFor({ state: "visible" });
  await page.getByRole("button", { name: "Back" }).click(); await page.getByRole("button", { name: "Back" }).click();
  ok("long form: going back keeps answers", (await page.getByLabel(/Anything we should know/).inputValue()) === "Loft over the door" && await page.getByLabel("Wardrobe").isChecked());
  await page.getByRole("button", { name: "Continue" }).click(); await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Name").fill("Asha"); await page.getByLabel("Phone").fill("12");
  await page.getByRole("button", { name: "Book a consultation" }).click();
  ok("bad phone is caught", await page.getByText("at least 10 digits").isVisible());
  await page.getByLabel("Phone").fill("+91 98765 43210");
  await page.getByRole("button", { name: "Book a consultation" }).click();
};
if (mail) {
  const m = await fresh(); await m.goto(`${mail}/contact`); await fillLong(m);
  await m.getByText("Your request has reached us").waitFor({ timeout: 15000 });
  ok("mail settings present: success shown", true);
  const trap = await fresh(); await trap.goto(mail); await trap.locator("#website").evaluate((e) => (e.value = "spam")); await fillShort(trap);
  await trap.getByText("it has not reached us").waitFor({ timeout: 15000 });
  ok("honeypot stops the request", true);
  let limited = false;
  for (let i = 0; i < 6 && !limited; i++) {
    const r = await fresh(); await r.goto(mail); await fillShort(r);
    await r.getByText(/has reached us|wait ten minutes/).waitFor({ timeout: 15000 });
    limited = await r.getByText("wait ten minutes").isVisible(); await r.context().close();
  }
  ok("rate limit applies", limited);
}

// Wardrobe
const w = await fresh(); await w.goto(`${url}/wardrobes`); await w.waitForTimeout(2300);
await w.getByRole("button", { name: "Jewellery" }).click();
ok("wardrobe section selects", await w.getByText("divided for bangles").isVisible());
await w.screenshot({ path: "screenshots/wardrobe-open.png" });
await w.getByRole("button", { name: "Close the doors" }).click(); await w.waitForTimeout(700); await w.screenshot({ path: "screenshots/wardrobe-mid.png" });
await w.waitForTimeout(1300); await w.screenshot({ path: "screenshots/wardrobe-closed.png" });

// Two rooms hover
await p.locator("article").first().scrollIntoViewIfNeeded(); await p.locator("article").first().hover(); await p.waitForTimeout(1000);
await p.screenshot({ path: "screenshots/rooms-hover.png" });

// Phone menu
const m = await fresh({ viewport: { width: 390, height: 844 } }); await m.goto(url);
await m.getByRole("button", { name: "Menu" }).click(); await m.getByRole("dialog").getByRole("link", { name: "Wardrobes" }).click();
await m.waitForURL("**/wardrobes"); ok("phone menu navigates and closes", !(await m.locator("dialog").evaluate((d) => d.open)));

// Without JavaScript
const n = await fresh({ javaScriptEnabled: false }); await n.goto(`${url}/contact`);
ok("no JavaScript: whole form visible", (await n.getByLabel("City").isVisible()) && await n.getByLabel("Name").isVisible());

// Every page: headings, links, sideways scroll, touch targets
const links = new Set();
for (const path of ["/", "/kitchens", "/wardrobes", "/studio", "/contact", "/privacy", "/image-credits"]) {
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1024, 768], [1920, 1080]]) {
    await m.setViewportSize({ width, height }); await m.goto(url + path);
    const r = await m.evaluate(() => ({
      over: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll("h1").length,
      small: [...document.querySelectorAll("button, nav a, footer a, .button, .text-link, summary")].filter((e) => { const x = e.getBoundingClientRect(); return x.width > 1 && x.height < 43.5; }).map((e) => e.textContent),
      hrefs: [...document.querySelectorAll('a[href^="/"]')].map((a) => a.getAttribute("href")),
    }));
    r.hrefs.forEach((h) => links.add(h));
    if (r.over || r.h1 !== 1 || r.small.length) ok(`${path} at ${width}`, false, JSON.stringify({ ...r, hrefs: undefined }));
  }
}
for (const href of links) { const s = (await m.request.get(url + href)).status(); if (s !== 200) ok(`link ${href}`, false, s); }
ok(`internal links work (${links.size})`, true);
ok("hidden Projects page returns 404", (await m.request.get(`${url}/projects`)).status() === 404);
console.log(failed ? `${failed} failed` : "all passed");
await b.close();
