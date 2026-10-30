import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3114";
const out = "/tmp/shots";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });

const consoleErrors = [];
page.on("console", (msg) => {
  if (msg.type() === "error") consoleErrors.push(msg.text());
});
page.on("pageerror", (err) => consoleErrors.push(`pageerror: ${err.message}`));

await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(1800);

await page.screenshot({ path: `${out}/01-hero.png` });

for (const [name, id] of [
  ["02-about", "about"],
  ["03-skills", "skills"],
  ["04-work", "work"],
  ["05-experience", "experience"],
  ["06-services", "services"],
  ["07-testimonials", "testimonials"],
  ["08-insights", "insights"],
  ["09-contact", "contact"],
]) {
  await page.evaluate((sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "instant", block: "start" });
  }, id);
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${out}/${name}.png` });
}

// Mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(base, { waitUntil: "networkidle" });
await mobile.waitForTimeout(1500);
await mobile.screenshot({ path: `${out}/10-mobile-hero.png` });

// Mobile nav open
await mobile.getByLabel("Open navigation menu").click();
await mobile.waitForTimeout(700);
await mobile.screenshot({ path: `${out}/11-mobile-nav.png` });

// Horizontal overflow check
const overflow = await mobile.evaluate(
  () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
);

// Accessibility-ish checks
const checks = await page.evaluate(() => {
  const headings = [...document.querySelectorAll("h1,h2,h3")].map((h) => h.tagName);
  return {
    h1Count: headings.filter((t) => t === "H1").length,
    h2Count: headings.filter((t) => t === "H2").length,
    imgAltMissing: [...document.querySelectorAll("img")].filter((i) => !i.alt).length,
    buttonsNoLabel: [...document.querySelectorAll("button")].filter(
      (b) => !b.textContent?.trim() && !b.getAttribute("aria-label"),
    ).length,
    linksNoText: [...document.querySelectorAll("a")].filter(
      (a) => !a.textContent?.trim() && !a.getAttribute("aria-label"),
    ).length,
    lang: document.documentElement.lang,
  };
});

console.log(JSON.stringify({ consoleErrors, overflow, checks }, null, 2));

await browser.close();
