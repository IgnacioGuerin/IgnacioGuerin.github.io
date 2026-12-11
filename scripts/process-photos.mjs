// Procesa las fotos del sitio a partir de assets-raw/ (que no va al repo) con un tratamiento común:
// mismo grade cálido (leve desaturación + tono crema), mismos recortes por sección y AVIF/WebP.
// Uso: npm run images
//
// Fotos extra (Instagram, etc.): solo entran las que pasaron la curaduría (regla 6 del brief).
// Se listan en assets-raw/photos.json, por ejemplo:
//   [{ "src": "instagram/ig-tsp-01.jpg", "name": "tsp", "ratio": "4:5", "width": 800 }]
// y salen como public/img/photo-<name>-<width>.{avif,webp}.
import sharp from "sharp";
import { mkdir, access } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const raw = path.join(root, "assets-raw");
const out = path.join(root, "public", "img");
await mkdir(out, { recursive: true });

const src = path.join(raw, "nacho.jpg");
try {
  await access(src);
} catch {
  console.error("Falta assets-raw/nacho.jpg (foto original). Las imágenes de public/img ya generadas siguen sirviendo.");
  process.exit(0);
}

/** Grade común: leve desaturación y un toque cálido, para que todas las fotos se vean como una serie. */
const grade = (img) =>
  img
    .modulate({ saturation: 0.9, brightness: 1.01 })
    .recomb([
      [1.03, 0.02, 0],
      [0.01, 1.0, 0],
      [0, 0.02, 0.95],
    ]);

// Foto de perfil: la original es 400×400. Nunca se estira por encima de eso.
for (const size of [320, 400]) {
  const base = grade(sharp(src).resize(size, size, { fit: "cover" }));
  await base.clone().avif({ quality: 60 }).toFile(path.join(out, `nacho-${size}.avif`));
  await base.clone().webp({ quality: 80 }).toFile(path.join(out, `nacho-${size}.webp`));
}

// Imagen para compartir (Open Graph), una por idioma.
const og = {
  es: { title: "Menos carga manual.<br/>Más negocio.", tag: "Automatización · Agentes de IA · Webs con GEO" },
  en: { title: "Less manual work.<br/>More business.", tag: "Automation · AI agents · Websites with GEO" },
};
const photo = await grade(sharp(src).resize(400, 400)).png().toBuffer();
// El asterisco de ocho rayos (design/logo-mark.svg).
const MARK = [0, 45, 90, 135, 180, 225, 270, 315]
  .map((a) => `<polygon points="49.1,50 50.9,50 54.8,3 45.2,3" transform="rotate(${a} 50 50)"/>`)
  .join("");
for (const [lang, t] of Object.entries(og)) {
  const lines = t.title.split("<br/>");
  // Sistema "Lacre y alba" (DESIGN.md): papel, tinta, el asterisco y un único acento (lacre) en el botón.
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#FCF9F7"/>
    <g transform="translate(60 58) scale(0.32)" fill="#191211">${MARK}</g>
    <text x="106" y="83" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" letter-spacing="-0.9" fill="#191211">Nacho Guerin</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="60" y="${240 + i * 70}" font-family="Inter, Segoe UI Semibold, Segoe UI, Arial, sans-serif" font-size="60" font-weight="650" letter-spacing="-2.6" fill="#191211">${l}</text>`,
      )
      .join("")}
    <text x="60" y="${250 + lines.length * 70}" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="26" fill="#4B4341">${t.tag}</text>
    <rect x="60" y="500" width="240" height="64" rx="32" fill="#780116"/>
    <text x="180" y="541" text-anchor="middle" font-family="Inter, Segoe UI, Arial, sans-serif" font-size="25" font-weight="600" fill="#FCF9F7">${lang === "es" ? "Contame tu caso" : "Tell me your case"}</text>
    <rect x="804.5" y="194.5" width="343" height="383" rx="34" fill="#FFFEFD" stroke="rgba(25,18,17,0.10)"/>
  </svg>`;
  const mask = Buffer.from(`<svg width="336" height="376"><rect width="336" height="376" rx="30" fill="#fff"/></svg>`);
  const face = await sharp(photo).resize(376, 376).extract({ left: 20, top: 0, width: 336, height: 376 }).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: face, left: 808, top: 198 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(out, `og-${lang}.jpg`));
}
// Fotos curadas adicionales
const listPath = path.join(raw, "photos.json");
const list = await import("node:fs/promises").then((fs) => fs.readFile(listPath, "utf8").then(JSON.parse).catch(() => []));
for (const p of list) {
  const [rw, rh] = (p.ratio ?? "4:5").split(":").map(Number);
  const width = p.width ?? 800;
  const height = Math.round((width * rh) / rw);
  const base = grade(sharp(path.join(raw, p.src)).rotate().resize(width, height, { fit: "cover", position: "attention", withoutEnlargement: true }));
  await base.clone().avif({ quality: 55 }).toFile(path.join(out, `photo-${p.name}-${width}.avif`));
  await base.clone().webp({ quality: 78 }).toFile(path.join(out, `photo-${p.name}-${width}.webp`));
}
console.log(`Imágenes generadas en public/img (${list.length} fotos curadas extra)`);
