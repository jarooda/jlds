import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pinVersion } from "./npm-version.mjs";

// Generates llms.txt (curated index) and llms-full.txt (all docs concatenated)
// into public/, mirroring the sync-css build-step pattern. Both are gitignored
// and regenerated on every dev/build. Spec: https://llmstxt.org
//
// With --pages (run after `vitepress build`) it instead writes a clean .md copy
// of every page into dist/, next to the HTML. They can't go through public/:
// VitePress would pick the .md files up as pages of their own.
const __dirname = dirname(fileURLToPath(import.meta.url));
const docsDir = join(__dirname, "..");
const publicDir = join(docsDir, "public");
const registryJson = join(__dirname, "..", "..", "registry", "registry.json");

const HOST = "https://jlds.jaluwibowo.id";
const SUMMARY =
  "Design system for rapid prototyping. Components are copied into your project " +
  "as plain source files (React, Vue, or framework-free HTML) built on .jl-* CSS " +
  "classes and CSS-variable design tokens — no runtime dependency, no Tailwind required.";

// Component name -> description, from the registry (source of truth).
const registryDescriptions = (() => {
  if (!existsSync(registryJson)) return {};
  const { components = [] } = JSON.parse(readFileSync(registryJson, "utf8"));
  return Object.fromEntries(components.map((c) => [c.name, c.description]));
})();

// Map a docs-relative .md path to its published URL path (VitePress rules).
function toUrlPath(relPath) {
  const noExt = relPath.replace(/\.md$/, "");
  return "/" + noExt.replace(/(^|\/)index$/, "$1");
}

// The published plain-Markdown copy of a page, e.g. /components/tooltip.md.
function toMdUrl(relPath) {
  return `${HOST}/${relPath}`;
}

// Site-relative links mean nothing outside the site, so make them absolute, and
// point doc pages at their .md copy.
function absoluteLinks(text) {
  return text
    .replace(/\]\(\/([^)#\s]*)(#[^)\s]*)?\)/g, (_, path, hash = "") => {
      const relPath = path === "" || path.endsWith("/") ? `${path}index.md` : `${path}.md`;
      const isPage = path !== "" && existsSync(join(docsDir, relPath));
      return `](${isPage ? toMdUrl(relPath) : `${HOST}/${path}`}${hash})`;
    })
    .replace(/(\]\([^)\s]*\))\{[^}\n]*\}/g, "$1"); // VitePress link attributes
}

function frontmatterStripped(raw) {
  return raw.replace(/^---\n[\s\S]*?\n---\n/, "");
}

function firstHeading(body) {
  const m = body.match(/^#\s+(.+)$/m);
  return m ? m[1].trim() : null;
}

// First prose paragraph (skip headings, code, components), collapsed to one line.
function firstParagraph(body) {
  const afterTitle = body.replace(/^#\s+.+$/m, "");
  for (const block of afterTitle.split(/\n\s*\n/)) {
    const t = block.trim();
    if (!t || t.startsWith("#") || t.startsWith("```") || t.startsWith("<") || t.startsWith(":::")) continue;
    return t.replace(/\s+/g, " ");
  }
  return "";
}

// Strip VitePress-only markup so the full dump is clean plain text.
function cleanForFull(body) {
  return absoluteLinks(body)
    .replace(/^<Preview\b[^>]*\/>\s*$/gm, "") // preview iframes have no text value
    .replace(/^:::\s*code-group\s*$/gm, "")
    .replace(/^:::\s*(tip|info|warning|danger|details)\b.*$/gm, "") // container openers
    .replace(/^:::\s*$/gm, "") // container closers
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function read(relPath) {
  const body = frontmatterStripped(
    pinVersion(readFileSync(join(docsDir, relPath), "utf8")).replace(/\r\n/g, "\n"),
  );
  return { relPath, url: HOST + toUrlPath(relPath), body };
}

function componentName(relPath) {
  return relPath.replace(/^components\//, "").replace(/\.md$/, "");
}

// Ordered sections. Components are read straight from the folder, alphabetised,
// with index.md (Overview) pinned first.
const uiRules = "guide/ui-rules.md";
const guide = ["guide/what-is-jlds.md", "guide/getting-started.md", uiRules, "guide/theming.md", "guide/responsive.md", "guide/vanilla-html.md"];
const cli = ["cli/index.md", "cli/init.md", "cli/add.md", "cli/update.md", "cli/list.md"];
const registry = ["registry/index.md", "registry/self-hosting.md"];
const components = readdirSync(join(docsDir, "components"))
  .filter((f) => f.endsWith(".md"))
  .sort((a, b) => (a === "index.md" ? -1 : b === "index.md" ? 1 : a.localeCompare(b)))
  .map((f) => `components/${f}`);

const examples = [
  "examples/index.md",
  ...readdirSync(join(docsDir, "examples"))
    .filter((f) => f.endsWith(".md") && f !== "index.md")
    .sort()
    .map((f) => `examples/${f}`),
];

// Registry docs are self-hosting internals (folder layout, raw jsDelivr URLs,
// meta.json schema). Left out of the curated index on purpose: they read as a
// "fetch the source files yourself" guide and lead agents to copy raw registry
// files — bypassing `jlds add`, which inlines shared files, strips Vue exports,
// and installs deps. Still included in llms-full.txt below for completeness.
const curatedSections = [
  { title: "Guide", files: guide },
  { title: "Components", files: components },
  { title: "Examples", files: examples },
  { title: "CLI", files: cli },
];

const sections = [...curatedSections, { title: "Registry", files: registry }];

if (process.argv.includes("--pages")) {
  const distDir = join(docsDir, ".vitepress", "dist");
  const files = sections.flatMap((s) => s.files);
  for (const relPath of files) {
    const dest = join(distDir, relPath);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, `${cleanForFull(read(relPath).body)}\n`);
  }
  console.log(`Generated ${files.length} .md pages in dist`);
  process.exit(0);
}

// ---- llms.txt (curated index) ----
let index = `# JLDS\n\n> ${SUMMARY}\n\n`;
index += `Install: \`npx @jarooda/jlds init\` then \`npx @jarooda/jlds add <component>\`. ` +
  `Use the CLI to add components — do not copy source files from the registry directly. ` +
  `\`jlds add\` inlines shared files, strips Vue \`<script setup>\` exports, and installs npm ` +
  `dependencies; raw registry files skip those steps and won't compile as-is. ` +
  `The only supported no-CLI path is plain HTML: link the CSS from jsDelivr — see the HTML ` +
  `examples on any component page.\n\n` +
  `Before building a screen: follow the UI rules below, pick from the component list, and read ` +
  `the page of each component you use. Everything in one file: ${HOST}/llms-full.txt\n`;

// The rules are inlined, not just linked, so they apply without another fetch.
// Headings drop one level to nest under this file's own title.
index += `\n${cleanForFull(read(uiRules).body).replace(/^#(?=#* )/gm, "##")}\n`;

for (const { title, files } of curatedSections) {
  index += `\n## ${title}\n\n`;
  for (const relPath of files) {
    const { body } = read(relPath);
    const name = firstHeading(body) ?? relPath;
    const desc =
      (relPath.startsWith("components/") && registryDescriptions[componentName(relPath)]) ||
      absoluteLinks(firstParagraph(body));
    index += `- [${name}](${toMdUrl(relPath)})${desc ? `: ${desc}` : ""}\n`;
  }
}

writeFileSync(join(publicDir, "llms.txt"), index);

// ---- llms-full.txt (everything, one fetch) ----
let full = `# JLDS — full documentation\n\n> ${SUMMARY}\n\nSource: ${HOST}\n`;
for (const { title, files } of sections) {
  for (const relPath of files) {
    const { url, body } = read(relPath);
    full += `\n\n---\n\n<!-- ${url} -->\n\n${cleanForFull(body)}\n`;
  }
}

writeFileSync(join(publicDir, "llms-full.txt"), full);

const total = sections.reduce((n, s) => n + s.files.length, 0);
console.log(`Generated llms.txt + llms-full.txt (${total} pages)`);
