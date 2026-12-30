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
