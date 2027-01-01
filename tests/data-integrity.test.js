const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.join(__dirname, "..");
const logos = JSON.parse(fs.readFileSync(path.join(root, "data", "logos.json"), "utf8"));

test("logos.json is a non-empty array with unique ids", () => {
  assert.ok(Array.isArray(logos) && logos.length > 0);
  const ids = new Set(logos.map((l) => l.id));
  assert.equal(ids.size, logos.length, "duplicate logo ids");
});

test("every logo has required fields and existing files", () => {
  for (const l of logos) {
    for (const k of ["id", "name", "slug", "category", "categoryFa", "variant", "svg", "png"]) {
      assert.ok(l[k], `${l.id || "?"}: missing ${k}`);
    }
    assert.ok(fs.existsSync(path.join(root, l.svg)), `missing file: ${l.svg}`);
    assert.ok(fs.existsSync(path.join(root, l.png)), `missing file: ${l.png}`);
  }
});

test("service worker shell files and manifest icons exist", () => {
  const sw = fs.readFileSync(path.join(root, "sw.js"), "utf8");
  const m = sw.match(/const SHELL = (\[[^\]]*\])/);
  if (m) for (const f of JSON.parse(m[1].replace(/'/g, '"'))) {
    if (f === "./" || f === "/") continue;
    assert.ok(fs.existsSync(path.join(root, f.replace(/^\.?\//, ""))), `missing precached file: ${f}`);
  }
  const mf = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
  for (const i of mf.icons) assert.ok(fs.existsSync(path.join(root, i.src)), `missing icon ${i.src}`);
});

test("manifest is a valid RTL Persian PWA manifest", () => {
  const m = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
  assert.equal(m.dir, "rtl");
  assert.equal(m.lang, "fa");
  assert.ok(m.name && m.start_url && m.icons.length > 0);
});

test("README logo count matches data", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  const fa = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]);
  assert.ok(readme.includes(`${fa(logos.length)} فایل لوگو`), "README file count is stale");
  const names = new Set(logos.map((l) => `${l.category}/${l.slug}`));
  assert.ok(readme.includes(`${fa(names.size)} لوگو`), "README logo count is stale");
});

test("index.html declares RTL language and viewport", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /<html[^>]*lang="fa"[^>]*dir="rtl"/);
  assert.match(html, /name="viewport"/);
});

test("recorded svgSize/pngSize match the real files", () => {
  for (const l of logos) {
    assert.equal(fs.statSync(path.join(root, l.svg)).size, l.svgSize, `${l.id}: svgSize is stale`);
    assert.equal(fs.statSync(path.join(root, l.png)).size, l.pngSize, `${l.id}: pngSize is stale`);
  }
});

test("files are really SVG and PNG (signature check)", () => {
  const sig = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  for (const l of logos) {
    const png = fs.readFileSync(path.join(root, l.png));
    assert.ok(png.subarray(0, 8).equals(sig), `${l.png}: not a PNG`);
    const svg = fs.readFileSync(path.join(root, l.svg), "utf8");
    assert.ok(/<svg[\s>]/.test(svg), `${l.svg}: not an SVG`);
  }
});

test("every logo file on disk is listed in logos.json (no orphans)", () => {
  const listed = new Set(logos.flatMap((l) => [l.svg, l.png]));
  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [path.relative(root, p).split(path.sep).join("/")];
  });
  const orphans = walk(path.join(root, "logos")).filter((f) => !listed.has(f));
  assert.deepEqual(orphans, []);
});

test("no SVG contains scripts or event handlers", () => {
  for (const l of logos) {
    const svg = fs.readFileSync(path.join(root, l.svg), "utf8");
    assert.ok(!/<script[\s>]/i.test(svg), `${l.svg}: contains <script>`);
    assert.ok(!/\son[a-z]+\s*=/i.test(svg), `${l.svg}: contains an event handler`);
  }
});

test("index.html has a description meta tag and a non-empty title", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  assert.match(html, /<meta[^>]+name="description"[^>]+content="[^"]{20,}"/);
  assert.match(html, /<title>[^<]{3,}<\/title>/);
});

test("social preview tags are complete and og-image.png exists locally", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const tag of ['property="og:image"', 'name="twitter:image"', 'name="twitter:title"', 'name="twitter:description"', 'property="og:image:alt"']) {
    assert.ok(html.includes(tag), `missing meta ${tag}`);
  }
  assert.ok(fs.existsSync(path.join(root, "og-image.png")), "og-image.png missing");
});
