// Revisión de datos sensibles antes de publicar (corre en CI y con `npm run check:sensitive`).
//
// 1) Ningún nombre de cliente de la agencia ni número interno: la lista negra está guardada
//    como hashes SHA-256 (16 caracteres) de cada término en minúscula, para no publicar los
//    nombres en el propio repo. Se comparan palabras sueltas y pares de palabras.
//    Para agregar un término: node -e "console.log(require('crypto').createHash('sha256').update('termino').digest('hex').slice(0,16))"
// 2) El email y el teléfono no pueden aparecer en texto plano en el sitio exportado (out/).
import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const BLOCK = new Set([
  "419c510d977a9be8", "8322b1b9c0e9eb93", "8d2a6a7c54c75353", "2b4b2eadf7b2aece", "543ed2ff052fe0cd", "0cd11b515e3e725d",
  "c7358d9272d7f101", "f7b9b33d161603c9", "eacd2cee3620d607", "bccd423c4d393f55", "487b57dd835898fc", "aaf03349ffaac3ab",
  "99ae689f2aa6826f", "96ab142b306ca536", "b180e0777dbfaf4a", "46225587ce84c0d1", "d7c9321d52e7301c", "2ac980551e66313f",
  "dc446ec1a4f8bf3a", "c4d557b3512aa43e", "e0ae44059ca54a63", "a677f9cc62c09b12", "c404387e0984e3d5", "b775a2a213906996",
]);
const h = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);

// Contacto en texto plano: se arma con códigos para que este script tampoco lo publique.
const PLAIN = [
  [105, 103, 110, 97, 103, 117, 101, 114, 105, 110, 64],
  [51, 55, 54, 52, 55, 51, 49, 54, 51, 52],
  [51, 55, 54, 52, 32, 55, 51, 49, 54, 51, 52],
].map((c) => String.fromCharCode(...c));

const TEXT = /\.(tsx?|mjs|js|css|md|html|txt|json|xml|svg|ya?ml)$/i;
const SKIP = new Set(["node_modules", ".git", ".next", "assets-raw", "test-results", "playwright-report", ".lighthouse", "screenshots"]);
const SKIP_FILES = new Set(["BRIEF.md", "package-lock.json", "check-sensitive.mjs"]);

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (TEXT.test(e.name) && !SKIP_FILES.has(e.name)) yield p;
  }
}

const problems = [];
for await (const file of walk(root)) {
  if ((await stat(file)).size > 3_000_000) continue;
  const rel = path.relative(root, file);
  const raw = await readFile(file, "utf8");
  const txt = raw.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const words = txt.match(/[a-z0-9$%=/.-]+/g) ?? [];
  const clean = words.map((w) => w.replace(/^[.\-/]+|[.\-/]+$/g, ""));
  for (let i = 0; i < clean.length; i++) {
    const w = clean[i];
    if (w && BLOCK.has(h(w))) problems.push(`${rel}: término bloqueado (palabra ${i})`);
    const pair = `${clean[i]} ${clean[i + 1] ?? ""}`;
    if (clean[i + 1] && BLOCK.has(h(pair))) problems.push(`${rel}: término bloqueado (par ${i})`);
  }
  if (rel.startsWith("out")) {
    for (const p of PLAIN) if (raw.includes(p)) problems.push(`${rel}: contacto en texto plano`);
  }
}

if (problems.length) {
  console.error(`✗ ${problems.length} problema(s) de datos sensibles:\n` + [...new Set(problems)].join("\n"));
  process.exit(1);
}
console.log("✓ Sin nombres de clientes, números internos ni contacto en texto plano.");
