// QA visual: capturas por sección en desktop (1440) y mobile (390), ES y EN, modo claro y oscuro.
// Páginas: home, "Sobre mí" (con estados de la línea de tiempo: inicio, mitad, fin), un caso de estudio,
// el menú mobile y la 404. Reporta errores de consola, requests fallidos y desbordes horizontales.
// Uso: npm run build && npm start (en otra terminal) && npm run shots
//   [-- --base=URL] [--only=es-desktop-light,en-mobile-dark] [--sections=no]
import { chromium } from "playwright";
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = (args.base ?? "http://localhost:4173").replace(/\/$/, "");
const OUT = path.resolve(import.meta.dirname, "..", args.out ?? "docs/screenshots");
const ONLY = args.only;
const SECTIONS = args.sections !== "no";
await mkdir(OUT, { recursive: true });
// Borra solo las capturas de las combinaciones que se van a regenerar.
for (const f of await readdir(OUT)) {
  if (f.endsWith(".png") && (!ONLY || ONLY.split(",").some((t) => f.startsWith(t + "-")))) await rm(path.join(OUT, f));
}

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};
const PAGES = {
  es: { home: "/", about: "/sobre-mi/", case: "/proyectos/mozart/" },
  en: { home: "/en/", about: "/en/about/", case: "/en/projects/toolflip/" },
};
const THEMES = ["light", "dark"];

const browser = await chromium.launch();
const report = [];

async function walk(page, vp) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < total; y += vp.height * 0.6) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(110);
  }
  await page.waitForTimeout(700);
}

async function overflowOf(page) {
  return page.evaluate(() => {
    const w = document.documentElement.clientWidth;
    const offenders = [...document.querySelectorAll("body *")]
      .filter((el) => {
        const r = el.getBoundingClientRect();
        return r.right > w + 1 && getComputedStyle(el).position !== "fixed" && r.width > 0 && !el.closest("[aria-hidden=true]");
      })
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
    return { scrollW: document.documentElement.scrollWidth, w, offenders };
  });
}

async function sections(page, tag, prefix) {
  const els = await page.$$("main > section, footer");
  let i = 1;
  for (const s of els) {
    const name = (await s.getAttribute("id")) ?? (await s.getAttribute("aria-labelledby")) ?? `s${i}`;
    await s.scrollIntoViewIfNeeded();
    await page.waitForTimeout(name === "proyectos" ? 4000 : name === "impacto" ? 2200 : 1100);
    const box = await s.boundingBox();
    if (!box) continue;
    const file = `${tag}-${prefix}${String(i).padStart(2, "0")}-${name.replace(/[^a-z0-9-]/gi, "")}`;
    if (name === "trayectoria") {
      // Estados intermedios del scroll: inicio, mitad y fin de la línea.
      const top = await page.evaluate(() => document.querySelector("#trayectoria").getBoundingClientRect().top + window.scrollY);
      for (const [k, f] of [["inicio", 0.22], ["mitad", 0.5], ["fin", 0.85]]) {
        await page.evaluate(([t, h, ff]) => window.scrollTo(0, t + h * ff - innerHeight / 2), [top, box.height, f]);
        await page.waitForTimeout(1300);
        await page.screenshot({ path: `${OUT}/${file}-${k}.png` });
      }
    } else {
      await s.screenshot({ path: `${OUT}/${file}.png` });
    }
    i++;
  }
}

for (const [lang, P] of Object.entries(PAGES)) {
  for (const [device, vp] of Object.entries(VIEWPORTS)) {
    for (const theme of THEMES) {
      const tag = `${lang}-${device}-${theme}`;
      if (ONLY && !ONLY.split(",").includes(tag)) continue;
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.deviceScaleFactor,
        isMobile: vp.isMobile,
        hasTouch: vp.hasTouch,
        colorScheme: theme,
      });
      const page = await ctx.newPage();
      const errors = [];
      let expect404 = false; // la visita a /no-existe/ es intencional
      page.on("console", (m) => m.type() === "error" && !expect404 && errors.push(`console: ${m.text()}`));
      page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
      page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()}`));
      page.on("response", (r) => r.status() >= 400 && !expect404 && errors.push(`${r.status()}: ${r.url()}`));

      // Home
      await page.goto(BASE + P.home, { waitUntil: "networkidle" });
      await page.waitForTimeout(1400);
      const applied = await page.evaluate(() => document.documentElement.getAttribute("data-theme"));
      if (applied !== theme) errors.push(`tema: esperaba ${theme} y quedó ${applied}`);
      await page.screenshot({ path: `${OUT}/${tag}-00-first-view.png` });
      await walk(page, vp);
      const overflowHome = await overflowOf(page);
      if (SECTIONS) {
        await sections(page, tag, "");
        // Servicios en "Antes"
        await page.locator("#servicios").scrollIntoViewIfNeeded();
        await page.waitForTimeout(2200);
        for (const btn of await page.locator("#servicios [role=group] button:first-child").all()) {
          await btn.scrollIntoViewIfNeeded();
          await btn.click();
        }
        await page.waitForTimeout(1100);
        const first = page.locator("#servicios article").first();
        await first.scrollIntoViewIfNeeded();
        await first.screenshot({ path: `${OUT}/${tag}-03b-servicio-antes.png` });
      }

      // Sobre mí
      await page.goto(BASE + P.about, { waitUntil: "networkidle" });
      await page.waitForTimeout(1400);
      await page.screenshot({ path: `${OUT}/${tag}-50-about-first-view.png` });
      await walk(page, vp);
      const overflowAbout = await overflowOf(page);
      if (SECTIONS) await sections(page, tag, "5");

      // Caso de estudio
      await page.goto(BASE + P.case, { waitUntil: "networkidle" });
      await page.waitForTimeout(2200);
      await page.screenshot({ path: `${OUT}/${tag}-90-caso.png`, fullPage: device !== "mobile" });

      // 404 propia
      expect404 = true;
      await page.goto(BASE + "/no-existe/", { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}/${tag}-92-404.png` });
      expect404 = false;

      // Menú mobile abierto
      if (device === "mobile") {
        await page.goto(BASE + P.home, { waitUntil: "networkidle" });
        await page.click('button[aria-controls="menu-mobile"]');
        await page.waitForTimeout(500);
        await page.screenshot({ path: `${OUT}/${tag}-91-menu.png` });
      }

      report.push({ tag, overflow: [overflowHome, overflowAbout], errors: [...new Set(errors)] });
      await ctx.close();
    }
  }
}
await browser.close();
for (const r of report) {
  const ov = r.overflow
    .map((o, i) => (o.scrollW > o.w ? `OVERFLOW(${i ? "about" : "home"}) ${o.scrollW}>${o.w} ${o.offenders.join(", ")}` : null))
    .filter(Boolean);
  console.log(`${r.tag}: ${ov.length ? ov.join(" ; ") : "sin desborde"} · ${r.errors.length ? r.errors.join(" | ") : "sin errores"}`);
}
