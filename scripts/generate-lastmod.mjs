// Gera data/lastmod.json com a data de cada página:
// - páginas de ferramenta (/ferramentas/*): data em que a página foi subida (commit que
//   criou page.tsx). Ela não muda quando a página é editada depois; é a mesma data do
//   datePublished/dateModified no JSON-LD. Página ainda não commitada recebe a data de hoje.
// - home e categorias: data do último commit que tocou a pasta (alterações ainda não
//   commitadas recebem a data de hoje).
// Roda antes do build (prebuild). Em clones rasos (ex.: Vercel) o histórico do git
// não é confiável, então o script não faz nada e o JSON commitado é usado.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
// As páginas ficam no grupo de rotas (site); antes de 29/12/2026 ficavam direto em app/.
const SITE = "app/(site)";
const appDir = path.join(root, SITE);
const oldPath = (rel) => rel.replace(`${SITE}/`, "app/");
const outFile = path.join(root, "data", "lastmod.json");
const gitRaw = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" });
const git = (...args) => gitRaw(...args).trim();

try {
  if (git("rev-parse", "--is-shallow-repository") === "true") {
    console.log("[lastmod] clone raso: mantendo data/lastmod.json commitado.");
    process.exit(0);
  }
} catch {
  console.log("[lastmod] sem git: mantendo data/lastmod.json commitado.");
  process.exit(0);
}

// Data local (formato YYYY-MM-DD), a mesma base usada pelo git em %cs.
const today = new Date().toLocaleDateString("sv-SE");
const dirty = gitRaw("status", "--porcelain", "--untracked-files=all", "--", "app")
  .split("\n").filter(Boolean)
  // Arquivo só movido de pasta ("R  antigo -> novo") não conta como alteração.
  .filter((l) => !l.startsWith("R  "))
  .map((l) => l.slice(3).split(" -> ").pop().replace(/^"|"$/g, ""));
const isDirty = (p) => dirty.some((d) => d === p || d.startsWith(p.endsWith("/") ? p : p + "/"));

function dateFor(rel) {
  if (isDirty(rel)) return today;
  const d = git("log", "-1", "-M100%", "--diff-filter=AMDT", "--format=%cs", "--", rel, oldPath(rel));
  return d || today;
}

function creationDateFor(relPage) {
  const d = git("log", "--diff-filter=A", "--format=%cs", "--", relPage, oldPath(relPage)).split("\n").filter(Boolean);
  return d.length ? d[d.length - 1] : today;
}

const EXCLUDED = new Set(["ferramentas", "blog"]);
const dirsWithPage = (base) =>
  fs.readdirSync(base, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(base, e.name, "page.tsx")))
    .map((e) => e.name);

const out = { "/": dateFor(`${SITE}/page.tsx`) };
for (const s of dirsWithPage(appDir).filter((s) => !EXCLUDED.has(s))) out[`/${s}`] = dateFor(`${SITE}/${s}/`);
for (const s of dirsWithPage(path.join(appDir, "ferramentas"))) out[`/ferramentas/${s}`] = creationDateFor(`${SITE}/ferramentas/${s}/page.tsx`);

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(sorted, null, 2) + "\n");
console.log(`[lastmod] ${Object.keys(sorted).length} páginas gravadas em data/lastmod.json`);
