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
  es: { title: "Datos, automatización<br/>y web para tu negocio.", tag: "Desarrollo web · Martech · Datos · Automatización con IA" },
  en: { title: "Data, automation<br/>and web for your business.", tag: "Web development · Martech · Data · AI automation" },
};
const photo = await grade(sharp(src).resize(400, 400)).png().toBuffer();
for (const [lang, t] of Object.entries(og)) {
  const lines = t.title.split("<br/>");
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#95F9E3"/><stop offset="0.5" stop-color="#49D49D"/><stop offset="1" stop-color="#558564"/>
      </linearGradient>
      <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#49D49D" stop-opacity="0.35"/><stop offset="1" stop-color="#49D49D" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="#121010"/>
    <circle cx="980" cy="330" r="420" fill="url(#glow)"/>
    <circle cx="80" cy="0" r="300" fill="url(#glow)" opacity="0.6"/>
    <rect x="60" y="58" width="32" height="32" rx="10" fill="url(#g)"/>
    <text x="106" y="83" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="600" fill="#F4F1EE">Nacho Guerin</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="60" y="${240 + i * 70}" font-family="Segoe UI Semibold, Segoe UI, Arial, sans-serif" font-size="58" font-weight="600" fill="${i === lines.length - 1 ? "#69EBD0" : "#F4F1EE"}">${l}</text>`,
      )
      .join("")}
    <text x="60" y="${250 + lines.length * 70}" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#D4CDC9">${t.tag}</text>
    <rect x="60" y="500" width="200" height="64" rx="32" fill="url(#g)"/>
    <text x="160" y="541" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#10201A">${lang === "es" ? "Hablemos" : "Let’s talk"}</text>
    <rect x="804" y="194" width="344" height="384" rx="34" fill="url(#g)"/>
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
