import { cpSync, mkdirSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pinVersion } from "./npm-version.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const registry = join(__dirname, "..", "..", "registry");
const publicDir = join(__dirname, "..", "public");

// Mirror registry/css -> public/css and registry/js -> public/js so previews
// use the real source of truth (both are gitignored, regenerated each build).
for (const kind of ["css", "js"]) {
  const src = join(registry, kind);
  if (!existsSync(src)) continue;
  const dest = join(publicDir, kind);
  mkdirSync(dest, { recursive: true });
  cpSync(src, dest, { recursive: true });
}

// Mirror registry/examples -> public/examples/preview. The example HTML is the
// jsDelivr-served source of truth (registry/); this copy lets the docs embed it
// (Preview iframe) and serve it full-screen at /examples/preview/<name>.html.
// The nested /preview/ path keeps it clear of the /examples/<name> doc pages so
// the two never collide.
{
  const src = join(registry, "examples");
  if (existsSync(src)) {
    const dest = join(publicDir, "examples", "preview");
    mkdirSync(dest, { recursive: true });
    cpSync(src, dest, { recursive: true });
  }
}

// Also write public/examples/download/<name>.html, the copy readers save. It has to
// open anywhere, so its local /css and /js links point at the CDN and the parts that
// only serve the docs preview are dropped.
{
  const src = join(registry, "examples");
  const dest = join(publicDir, "examples", "download");
  const cdn = pinVersion("https://cdn.jsdelivr.net/gh/jarooda/jlds@%VERSION%/registry");
  mkdirSync(dest, { recursive: true });
  for (const file of readdirSync(src).filter((f) => f.endsWith(".html"))) {
    const html = readFileSync(join(src, file), "utf8")
      .replace(/(href|src)="\/(css|js)\//g, `$1="${cdn}/$2/`)
      .replace(/^[ \t]*<script src="\/preview\/resize\.js"><\/script>\r?\n/gm, "")
      .replace(/^[ \t]*Swap the local [\s\S]*?(?=^[ \t]*-->)/m, "");
    const local = html.match(/(?:href|src)="\/[^"]*"/);
    if (local) throw new Error(`${file}: ${local[0]} would break in the downloaded copy`);
    writeFileSync(join(dest, file), html);
  }
}
