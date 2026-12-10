// Servidor estático mínimo para previsualizar out/ (como GitHub Pages: /ruta/ → /ruta/index.html, 404.html).
// Lee cada archivo entero y lo suelta, así `npm run build` puede reescribir out/ con el servidor andando.
// Uso: npm start  (puerto 4173, o PORT=xxxx)
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = path.resolve(import.meta.dirname, "..", "out");
const port = Number(process.env.PORT ?? 4173);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json",
  ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".ico": "image/x-icon",
};

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
  let file = path.join(root, url);
  if (!file.startsWith(root)) return res.writeHead(403).end();
  if (url.endsWith("/")) file = path.join(file, "index.html");
  try {
    const body = await readFile(file);
    const type = TYPES[path.extname(file)] ?? "application/octet-stream";
    // gzip como GitHub Pages, para que Lighthouse local sea comparable.
    if (/text|javascript|json|xml|svg/.test(type) && /gzip/.test(String(req.headers["accept-encoding"]))) {
      return res.writeHead(200, { "content-type": type, "content-encoding": "gzip", vary: "accept-encoding" }).end(gzipSync(body));
    }
    res.writeHead(200, { "content-type": type }).end(body);
  } catch {
    try {
      // Sin barra final: probar como carpeta (redirige como Pages).
      await readFile(path.join(root, url, "index.html"));
      res.writeHead(301, { location: url + "/" }).end();
    } catch {
      const nf = await readFile(path.join(root, "404.html")).catch(() => Buffer.from("404"));
      res.writeHead(404, { "content-type": "text/html; charset=utf-8" }).end(nf);
    }
  }
}).listen(port, () => console.log(`Sirviendo out/ en http://localhost:${port}`));
