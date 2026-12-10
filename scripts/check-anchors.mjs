// Verifica que cada ancla del nav (desktop y menú mobile) deje la sección justo debajo del nav (88 px).
// Uso: node scripts/check-anchors.mjs [base]   (por defecto http://localhost:4173)
import { chromium } from "playwright";
const base = process.argv[2] ?? "http://localhost:4173";
const b = await chromium.launch();
for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  for (const id of ["servicios", "historia", "proyectos", "contacto"]) {
    const p = await b.newPage({ viewport: vp });
    await p.goto(base + "/", { waitUntil: "networkidle" });
    await p.mouse.wheel(0, 10); // activa Lenis como un usuario real
    await p.waitForTimeout(400);
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(300);
    if (vp.width < 1000) {
      await p.click('button[aria-controls="menu-mobile"]');
      await p.waitForTimeout(300);
      await p.click(`#menu-mobile a[href$="#${id}"]`);
    } else {
      await p.click(`header nav a[href$="#${id}"]`);
    }
    await p.waitForTimeout(2500);
    const top = await p.evaluate((i) => Math.round(document.getElementById(i).getBoundingClientRect().top), id);
    console.log(vp.width, id, top);
    await p.close();
  }
}
await b.close();
