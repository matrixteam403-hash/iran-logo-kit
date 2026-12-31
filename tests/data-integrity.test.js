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
