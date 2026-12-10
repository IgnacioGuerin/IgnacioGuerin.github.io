// QA visual: capturas por sección en desktop (1440) y mobile (390), ES y EN,
// más estados intermedios de la línea de tiempo (inicio, mitad, fin).
// Uso: npm run build && npx serve out -l 4173 (en otra terminal) && npm run shots [-- --base=URL] [--only=es-desktop]
// Reporta errores de consola, requests fallidos y desbordes horizontales.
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
const LANGS = { es: "/", en: "/en/" };
const CASES = { es: "/proyectos/mozart/", en: "/en/projects/toolflip/" };

const browser = await chromium.launch();
const report = [];

for (const [lang, home] of Object.entries(LANGS)) {
  for (const [device, vp] of Object.entries(VIEWPORTS)) {
    const tag = `${lang}-${device}`;
    if (ONLY && !ONLY.split(",").includes(tag)) continue;
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch });
    const page = await ctx.newPage();
    const errors = [];
    let expect404 = false; // la visita a /no-existe/ es intencional
    page.on("console", (m) => m.type() === "error" && !expect404 && errors.push(`console: ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
    page.on("requestfailed", (r) => errors.push(`requestfailed: ${r.url()}`));
    page.on("response", (r) => r.status() >= 400 && !expect404 && errors.push(`${r.status()}: ${r.url()}`));

    await page.goto(BASE + home, { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}/${tag}-00-first-view.png` });

    // Recorre toda la página para disparar las animaciones de entrada.
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < total; y += vp.height * 0.6) {
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(800);

    const overflow = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const offenders = [...document.querySelectorAll("body *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.right > w + 1 && getComputedStyle(el).position !== "fixed" && r.width > 0;
        })
        .slice(0, 5)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)}`);
      return { scrollW: document.documentElement.scrollWidth, w, offenders };
    });

    if (SECTIONS) {
      const sections = await page.$$("main > section, main > article > *, footer");
      let i = 1;
      for (const s of sections) {
        const name = (await s.getAttribute("id")) ?? (await s.getAttribute("aria-labelledby")) ?? `s${i}`;
        await s.scrollIntoViewIfNeeded();
        await page.waitForTimeout(name === "proyectos" ? 4500 : 1300);
        const box = await s.boundingBox();
        if (!box) continue;
        if (name === "historia") {
          // Estados intermedios del scroll: inicio, mitad y fin de la línea.
          const top = await page.evaluate(() => document.querySelector("#historia")?.getBoundingClientRect().top + window.scrollY);
          for (const [k, f] of [["inicio", 0.18], ["mitad", 0.5], ["fin", 0.86]]) {
            await page.evaluate(([t, h, ff]) => window.scrollTo(0, t + h * ff - innerHeight / 2), [top, box.height, f]);
            await page.waitForTimeout(1400);
            await page.screenshot({ path: `${OUT}/${tag}-${String(i).padStart(2, "0")}-historia-${k}.png` });
          }
        } else {
          await s.screenshot({ path: `${OUT}/${tag}-${String(i).padStart(2, "0")}-${name.replace(/[^a-z0-9-]/gi, "")}.png` });
        }
        i++;
      }
    }

    // Estados extra: servicios en "Antes" e ilustraciones de la línea de tiempo.
    if (SECTIONS) {
      await page.locator("#servicios").scrollIntoViewIfNeeded();
      await page.waitForTimeout(2500);
      for (const btn of await page.locator("#servicios [role=group] button:first-child").all()) {
        await btn.scrollIntoViewIfNeeded();
        await btn.click();
      }
      await page.waitForTimeout(1200);
      const first = page.locator("#servicios article").first();
      await first.scrollIntoViewIfNeeded();
      await first.screenshot({ path: `${OUT}/${tag}-03b-servicio-antes.png` });
      for (const [k, sel] of [["tsp", "figure:has(svg[aria-label*='Las Vegas'])"], ["lanin", "figure:has(svg[aria-label*='Lan'])"]]) {
        const el = page.locator(sel).first();
        const y = await el.evaluate((e) => e.getBoundingClientRect().top + scrollY);
        await page.evaluate((yy) => scrollTo(0, yy - 300), y);
        await page.waitForTimeout(2800);
        await el.screenshot({ path: `${OUT}/${tag}-04b-${k}.png` });
      }
    }

    // Caso de estudio
    await page.goto(BASE + CASES[lang], { waitUntil: "networkidle" });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `${OUT}/${tag}-90-caso.png`, fullPage: device === "mobile" ? false : true });

    // Página 404 propia
    expect404 = true;
    await page.goto(BASE + "/no-existe/", { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${OUT}/${tag}-92-404.png` });
    expect404 = false;

    // Menú mobile abierto
    if (device === "mobile") {
      await page.goto(BASE + home, { waitUntil: "networkidle" });
      await page.click('button[aria-controls="menu-mobile"]');
      await page.waitForTimeout(500);
      await page.screenshot({ path: `${OUT}/${tag}-91-menu.png` });
    }

    report.push({ tag, overflow, errors: [...new Set(errors)] });
    await ctx.close();
  }
}
await browser.close();
for (const r of report) {
  const ov = r.overflow.scrollW > r.overflow.w ? `OVERFLOW ${r.overflow.scrollW}>${r.overflow.w} ${r.overflow.offenders.join(", ")}` : "sin desborde";
  console.log(`${r.tag}: ${ov} · ${r.errors.length ? r.errors.join(" | ") : "sin errores"}`);
}
