// Behaviour checks. URL = the site.
import { chromium } from "playwright-core";
const url = process.env.URL ?? "http://localhost:3000";
const b = await chromium.launch({ channel: "chrome" });
let failed = 0;
const ok = (name, pass, extra = "") => { if (!pass) failed++; console.log(pass ? "pass" : "FAIL", name, extra); };
// Most checks begin as someone who has already enquired, so the pop-up stays away; it has its own check below
const fresh = async ({ popup, ...o } = {}) => {
  const context = await b.newContext({ viewport: { width: 1440, height: 900 }, ...o });
  if (!popup) await context.addInitScript(() => { try { sessionStorage.setItem("enquired", "1"); } catch {} });
  return context.newPage();
};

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
  await p.locator("#how-it-works ol > li").nth(i).evaluate((e) => { const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2); });
  await p.waitForTimeout(1500);
  seen.push(await p.locator("[data-step]").first().getAttribute("data-step"));
  await p.screenshot({ path: `screenshots/process-${i + 1}.png` });
}
ok("process drawing develops", seen.join() === "0,1,2,3,4", seen.join());

// Questions
await p.locator("#questions summary").nth(1).focus(); await p.keyboard.press("Enter");
ok("question opens by keyboard", await p.locator("#questions details").nth(1).evaluate((d) => d.open));

// Short form, empty then unsendable
const lower = (page) => page.getByRole("region", { name: "Tell us about your home" }); // the form at the foot of the page
await lower(p).getByRole("button", { name: "Book a consultation" }).click();
await p.waitForTimeout(200); // focus moves on the next frame
ok("empty form shows errors and moves focus", (await p.getByText("Please choose at least one.").isVisible()) && (await p.evaluate(() => document.activeElement.name)) === "needs");
const fillShort = async (page) => {
  await page.getByRole("checkbox", { name: "Kitchen" }).check(); await page.getByRole("checkbox", { name: "Wardrobe" }).check();
  await page.getByLabel("Name").fill("Test Person"); await page.getByLabel("Phone").fill("98765 43210"); await page.getByLabel("City").fill("Pune"); await page.getByLabel("PIN code").fill("411001");
  await page.getByRole("button", { name: "Book a consultation" }).click();
};
// The form service is always imitated here, so running the checks never sends a real enquiry
const sent = [];
const answer = (page, status, body) => page.route("https://api.web3forms.com/**", (r) => {
  sent.push(r.request().postDataJSON());
  return status ? r.fulfill({ status, json: body }) : r.abort();
});
for (const [status, words] of [[400, "it has not reached us"], [429, "Too many requests"], [0, "could not confirm"]]) {
  const f = await fresh(); await answer(f, status, { success: false }); await f.goto(url); await fillShort(lower(f));
  await f.getByText(words).waitFor({ timeout: 15000 });
  ok(`form answer ${status || "none"}: honest message, answers kept`, (await lower(f).getByLabel("Name").inputValue()) === "Test Person" && await lower(f).getByRole("checkbox", { name: "Wardrobe" }).isChecked());
  await f.context().close();
}

// Long form
const fillLong = async (page) => {
  const next = () => page.getByRole("button", { name: "Continue" }).click();
  await next();
  ok("long form: step 1 checked", await page.getByText("which city the home is in").isVisible());
  await page.getByRole("radio", { name: "Villa" }).check(); await page.getByLabel("City").fill("Jaipur"); await page.getByLabel("PIN code").fill("3020"); await next();
  ok("bad PIN code is caught", await page.getByText("It has 6 digits").isVisible());
  await page.getByLabel("PIN code").fill("302 001"); await page.keyboard.press("Enter");
  await page.getByLabel(/Anything we should know/).waitFor({ state: "visible" });
  await next();
  ok("long form: step 2 checked", await page.getByText("Please choose at least one.").isVisible());
  await page.getByRole("checkbox", { name: "Full home" }).check(); await page.getByRole("checkbox", { name: "Other rooms" }).check();
  await page.getByLabel(/Anything we should know/).fill("Loft over the door"); await next();
  await page.getByRole("button", { name: "Back" }).click(); await page.getByRole("button", { name: "Back" }).click();
  ok("long form: going back keeps answers", (await page.getByLabel("City").inputValue()) === "Jaipur" && await page.getByRole("radio", { name: "Villa" }).isChecked());
  await next(); await next();
  await page.getByLabel("Name").fill("Asha"); await page.getByLabel("Phone").fill("12");
  await page.locator("form").getByRole("button", { name: "Book a consultation" }).click();
  ok("bad phone is caught", await page.getByText("10 digits after").isVisible());
  await page.getByLabel("Phone").fill("098765 43210");
  await page.locator("form").getByRole("button", { name: "Book a consultation" }).click();
};
const m1 = await fresh(); await answer(m1, 200, { success: true }); await m1.goto(`${url}/contact`); await fillLong(m1);
await m1.getByText("Your request has reached us").waitFor({ timeout: 15000 });
const last = sent.at(-1);
ok("form accepted: success shown, all details sent", last.name === "Asha" && last.City === "Jaipur" && last["PIN code"] === "302001" && last.Needs === "Full home, Other rooms" && last.Phone === "+91 98765 43210" && last.Home === "Villa" && last.Notes === "Loft over the door" && !!last.access_key);
const before = sent.length;
const trap = await fresh(); await answer(trap, 200, { success: true }); await trap.goto(url);
await lower(trap).locator("[name=botcheck]").evaluate((e) => (e.checked = true)); await fillShort(lower(trap));
await trap.getByText("it has not reached us").waitFor({ timeout: 15000 });
ok("honeypot stops the request", sent.length === before);

// Banner: on wide screens its own form is used and the pop-up does not cover the pictures
const h1 = await fresh({ popup: true }); await answer(h1, 200, { success: true }); await h1.goto(url); await h1.waitForTimeout(4000);
const banner = h1.getByRole("region", { name: "Rooms worth the threshold." }), covered = await h1.locator("dialog[open]").count();
await fillShort(banner); await banner.getByText("Your request has reached us").waitFor();
ok("banner form sends, and no pop-up covers the banner", covered === 0 && sent.at(-1).name === "Test Person");
// Pop-up: opens on load and on reload, not when moving between pages; closes by keyboard; the tab reopens it
for (const [width, height] of [[1440, 900], [390, 844]]) {
  const q = await fresh({ popup: true, viewport: { width, height } }); await answer(q, 200, { success: true }); await q.goto(width > 1000 ? `${url}/kitchens` : url);
  const box = q.getByRole("dialog", { name: "Your dream interior is just a click away" });
  await box.waitFor({ timeout: 6000 }); await q.waitForTimeout(400); await q.screenshot({ path: `screenshots/popup-${width}.png` });
  await q.keyboard.press("Escape"); const closed = !(await box.isVisible());
  await q.locator("footer").getByRole("link", { name: "The studio" }).click(); await q.waitForURL("**/studio"); await q.waitForTimeout(3300);
  const quiet = !(await box.isVisible());
  await q.reload(); await box.waitFor({ timeout: 6000 }); await box.getByRole("button", { name: "Close the form" }).click();
  await q.getByRole("link", { name: "Enquire now" }).click(); await box.waitFor();
  await box.getByRole("checkbox", { name: "Full home" }).check(); await box.getByLabel("Name").fill("Asha"); await box.getByLabel("Phone").fill("9876543210"); await box.getByLabel("City").fill("Pune"); await box.getByLabel("PIN code").fill("411001");
  await box.getByRole("button", { name: "Book a consultation" }).click(); await box.getByText("Your request has reached us").waitFor();
  await q.reload(); await q.waitForTimeout(3500);
  ok(`pop-up at ${width}: load, Escape, page change, reload, tab, send, then stays away`, closed && quiet && !(await box.isVisible()), JSON.stringify({ closed, quiet }));
  await q.context().close();
}
const wa = await p.getByRole("link", { name: /WhatsApp \(opens/ }).getAttribute("href");
ok("WhatsApp button", wa.startsWith("https://wa.me/918307112868"));

// Floor plan by keyboard and by touch
await p.goto(`${url}/home-interiors`); await p.locator("[data-plan]").getByRole("button", { name: "Pooja" }).focus(); await p.keyboard.press("Enter");
ok("floor plan by keyboard", await p.locator("#room-detail").getByRole("heading", { name: "Pooja room" }).isVisible());
const touch = await fresh({ viewport: { width: 390, height: 844 }, hasTouch: true }); await touch.goto(`${url}/home-interiors`);
await touch.getByRole("group", { name: "Rooms", exact: true }).getByRole("button", { name: "Study" }).tap();
ok("floor plan by touch", await touch.locator("#room-detail").getByRole("heading", { name: "Study", exact: true }).isVisible());

// Wardrobe
const w = await fresh(); await w.goto(`${url}/wardrobes`); await w.waitForTimeout(2300);
await w.getByRole("button", { name: "Jewellery" }).click();
ok("wardrobe section selects", await w.getByText("divided for bangles").isVisible());
await w.screenshot({ path: "screenshots/wardrobe-open.png" });
await w.getByRole("button", { name: "Close the doors" }).click(); await w.waitForTimeout(700); await w.screenshot({ path: "screenshots/wardrobe-mid.png" });
await w.waitForTimeout(1300); await w.screenshot({ path: "screenshots/wardrobe-closed.png" });

// Front banner: changes by itself even under the pointer, carries on after a choice, stops when paused; the gallery moves by its arrows
await p.goto(url); await p.mouse.move(900, 400);
const shown = () => p.locator('[aria-label="Pictures"] [aria-pressed="true"]').textContent();
const pictures = p.getByRole("group", { name: "Pictures" });
const start = await shown(); await p.waitForTimeout(5000);
ok("banner changes by itself with the pointer on it", (await shown()) !== start);
await pictures.getByRole("button", { name: "Bedrooms" }).click(); await p.waitForTimeout(2500); const held = await shown(); await p.waitForTimeout(2500);
ok("banner holds a chosen picture, then carries on", held === "Bedrooms" && (await shown()) !== "Bedrooms");
await pictures.getByRole("button", { name: "Pause the pictures" }).click(); const paused = await shown(); await p.waitForTimeout(6500);
ok("banner stops when paused", (await shown()) === paused && await p.getByRole("button", { name: "Play the pictures" }).isVisible());
const behind = await fresh({ popup: true }); await behind.goto(url); await behind.getByRole("link", { name: "Enquire now" }).click(); await behind.locator("dialog[open]").waitFor();
const first = await behind.locator('[aria-label="Pictures"] [aria-pressed="true"]').textContent(); await behind.waitForTimeout(5000);
ok("banner keeps changing behind the pop-up", (await behind.locator('[aria-label="Pictures"] [aria-pressed="true"]').textContent()) !== first && await behind.locator("dialog[open]").isVisible());
const row = p.getByRole("list", { name: "Wardrobes, five ways" });
await row.evaluate((e) => scrollTo(0, scrollY + e.getBoundingClientRect().top - 120)); await row.hover();
const spot = await row.evaluate((e) => e.scrollLeft); await p.waitForTimeout(5500);
ok("gallery moves by itself with the pointer on it", (await row.evaluate((e) => e.scrollLeft)) > spot + 100);
await row.evaluate((e) => e.scrollTo({ left: 0, behavior: "instant" }));
await p.getByRole("button", { name: "Next: Wardrobes" }).click(); await p.waitForTimeout(1200);
ok("gallery moves by its arrow", (await row.evaluate((e) => e.scrollLeft)) > 100);
for (const [width, height] of [[320, 568], [360, 560], [375, 553], [390, 664], [768, 1024], [1024, 600], [1366, 600], [1440, 900]]) {
  const small = await fresh({ popup: true, viewport: { width, height } }); await answer(small, 400, { success: false }); await small.goto(width > 1000 ? `${url}/kitchens` : url);
  const box = small.getByRole("dialog"); await box.waitFor({ timeout: 6000 }); await small.waitForTimeout(600);
  const over = () => box.evaluate((e) => Math.max(e.scrollHeight - e.clientHeight, e.scrollWidth - e.clientWidth));
  const book = box.getByRole("button", { name: "Book a consultation" });
  await small.screenshot({ path: `screenshots/popup-${width}x${height}.png` });
  const plain = await over(); await book.click(); await small.waitForTimeout(200);
  await small.screenshot({ path: `screenshots/popup-${width}x${height}-errors.png` });
  const errors = await over(); await fillShort(box); await box.getByText("it has not reached us").waitFor(); const refused = await over();
  ok(`pop-up fits ${width} by ${height} without scrolling: empty, with errors, not sent`, Math.max(plain, errors, refused) <= 1, [plain, errors, refused].join());
  await small.context().close();
}

// Phone menu
const m = await fresh({ viewport: { width: 390, height: 844 } }); await m.goto(url);
await m.getByRole("button", { name: "Menu" }).click(); await m.getByRole("dialog").getByRole("link", { name: "Wardrobes" }).click();
await m.waitForURL("**/wardrobes"); ok("phone menu navigates and closes", !(await m.locator("dialog").first().evaluate((d) => d.open)));

// Without JavaScript
const n = await fresh({ javaScriptEnabled: false }); await n.goto(`${url}/contact`);
ok("no JavaScript: whole form visible", (await n.getByLabel("City").isVisible()) && await n.getByLabel("Name").isVisible());

// Header: the button and links must never move sideways while scrolling
for (const width of [320, 390, 768, 1024, 1199, 1200, 1280, 1440, 1920]) {
  const h = await fresh({ viewport: { width, height: 900 } }); await h.goto(url);
  const at = async (y) => { await h.evaluate((v) => scrollTo(0, v), y); await h.waitForTimeout(600); return h.evaluate(() => {
    const box = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, w: r.width, h: r.height, c: r.top + r.height / 2 }; };
    const button = box(document.querySelector('header [class*="actions"] a')), links = [...document.querySelectorAll("header nav a")].filter((a) => a.offsetWidth).map(box), logo = box(document.querySelector("header img"));
    return { button, links, logo };
  }); };
  const first = await at(0); let moved = 0, off = 0;
  for (const y of [30, 60, 80, 400, 900, 2500, 5000, 1e6, 0]) {
    const now = await at(y); moved = Math.max(moved, Math.abs(now.button.l - first.button.l), Math.abs(now.button.w - first.button.w), Math.abs(now.button.h - first.button.h), ...now.links.map((l, i) => Math.abs(l.l - first.links[i].l)));
    off = Math.max(off, ...[now.logo, ...now.links].map((l) => Math.abs(l.c - now.button.c)));
  }
  const n = first.links.length, centre = n ? (first.links[0].l + first.links[n - 1].r) / 2 - width / 2 : 0, gap = n ? Math.min(first.links[0].l - first.logo.r, first.button.l - first.links[n - 1].r) : first.button.l - first.logo.r;
  ok(`header at ${width}: nothing moves sideways, one centre line, no overlap`, moved < 0.5 && off < 1 && Math.abs(centre) < 1 && gap >= 12, `moved ${moved.toFixed(1)} off ${off.toFixed(1)} centre ${centre.toFixed(1)} gap ${gap.toFixed(0)}`);
  await h.context().close();
}

// Every page: headings, links, sideways scroll, touch targets
const links = new Set();
for (const path of ["/", "/home-interiors", "/kitchens", "/wardrobes", "/studio", "/contact", "/privacy", "/image-credits"]) {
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
