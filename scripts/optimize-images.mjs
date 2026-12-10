// Genera las imágenes optimizadas del sitio a partir de assets-raw/ (que no va al repo).
// Uso: npm run images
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

// Foto de perfil: la original es 400×400. Nunca se estira por encima de eso.
for (const size of [320, 400]) {
  const base = sharp(src).resize(size, size, { fit: "cover" });
  await base.clone().avif({ quality: 60 }).toFile(path.join(out, `nacho-${size}.avif`));
  await base.clone().webp({ quality: 80 }).toFile(path.join(out, `nacho-${size}.webp`));
}

// Imagen para compartir (Open Graph), una por idioma.
const og = {
  es: { title: "Datos, automatización<br/>y web para tu negocio.", tag: "Desarrollo web · Martech · Datos · Automatización con IA" },
  en: { title: "Data, automation<br/>and web for your business.", tag: "Web development · Martech · Data · AI automation" },
};
const photo = await sharp(src).resize(400, 400).png().toBuffer();
for (const [lang, t] of Object.entries(og)) {
  const lines = t.title.split("<br/>");
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#F6F2E9"/>
    <circle cx="1010" cy="120" r="260" fill="#EEE7DB"/>
    <rect x="60" y="64" width="18" height="18" rx="9" fill="#FF4300"/>
    <text x="92" y="80" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#201F0F">Nacho Guerin</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="60" y="${240 + i * 70}" font-family="Segoe UI Black, Arial Black, sans-serif" font-size="58" font-weight="900" fill="#201F0F">${l}</text>`,
      )
      .join("")}
    <text x="60" y="${250 + lines.length * 70}" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="#4A4636">${t.tag}</text>
    <rect x="60" y="500" width="200" height="64" rx="32" fill="#0466E8"/>
    <text x="160" y="541" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="700" fill="#fff">${lang === "es" ? "Hablemos" : "Let’s talk"}</text>
    <rect x="806" y="196" width="340" height="380" rx="170" fill="#FFFCF7" stroke="#201F0F" stroke-width="3"/>
  </svg>`;
  const mask = Buffer.from(`<svg width="336" height="376"><rect width="336" height="376" rx="168" fill="#fff"/></svg>`);
  const face = await sharp(photo).resize(376, 376).extract({ left: 20, top: 0, width: 336, height: 376 }).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  await sharp(Buffer.from(svg))
    .composite([{ input: face, left: 808, top: 198 }])
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join(out, `og-${lang}.jpg`));
}
console.log("Imágenes generadas en public/img");
