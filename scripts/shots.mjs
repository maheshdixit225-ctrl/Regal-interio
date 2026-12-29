// Screenshots of every page. Usage: npm run build && npm start, then: npm run shots
// Options: URL=http://localhost:3000 PAGES=/,/kitchens SIZES=390,1440
import { mkdirSync } from "node:fs";
import { chromium } from "playwright-core";

const url = process.env.URL ?? "http://localhost:3000";
const pages = (process.env.PAGES ?? "/,/home-interiors,/kitchens,/wardrobes,/studio,/contact,/privacy,/image-credits,/missing").split(",");
const sizes = (process.env.SIZES ?? "390,1440").split(",").map(Number);
const heights = { 390: 844, 768: 1024, 1440: 900, 1920: 1080 };
mkdirSync("screenshots", { recursive: true });

const browser = await chromium.launch({ channel: "chrome" });
for (const width of sizes) {
  const page = await browser.newPage({ viewport: { width, height: heights[width] ?? 900 } });
  await page.addInitScript(() => sessionStorage.setItem("enquired", "1")); // keeps the pop-up out of the pictures
  for (const path of pages) {
    const errors = [];
    const log = (m) => m.type() === "error" && errors.push(m.text());
    page.on("console", log);
    await page.goto(url + path, { waitUntil: "load" });
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((top) => scrollTo(0, top), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(1500);
    const name = path === "/" ? "home" : path.slice(1).replace(/[^\w-]+/g, "-");
    await page.screenshot({ path: `screenshots/${name}-${width}.png`, fullPage: true });
    const report = await page.evaluate(() => ({
      sideways: document.documentElement.scrollWidth - innerWidth,
      broken: [...document.images].filter((i) => i.complete && !i.naturalWidth && i.currentSrc).map((i) => i.currentSrc),
    }));
    console.log(width, path, JSON.stringify(report), errors.length ? errors : "");
    page.off("console", log);
  }
  await page.close();
}
await browser.close();
