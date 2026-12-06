import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const data = await readFile(new URL("../src/components/shop/data.ts", import.meta.url), "utf8");
const shop = await readFile(new URL("../src/components/shop/Shop.tsx", import.meta.url), "utf8");

test("Independent Work is removed and Stok is listed", () => {
  assert.doesNotMatch(data, /id: "independent"/);
  assert.match(data, /id: "stok"/);
  assert.match(data, /https:\/\/ekip-nine\.vercel\.app/);
});

test("every project has a case-page gallery", () => {
  const ids = [...data.matchAll(/^\s{4}id: "([^"]+)"/gm)].map((m) => m[1]);
  const galleries = [...data.matchAll(/gallery: \[/g)].length;
  assert.equal(ids.length, 6);
  assert.equal(galleries, ids.length);
});

test("Ekip credits the campaign video", () => {
  assert.match(data, /Akif Akgun · Bashir Mohammed/);
});

test("checkout comes before the sign-off section", () => {
  assert.ok(shop.indexOf("<Checkout />") < shop.indexOf("<SignOff />"));
});

test("project images and gallery media exist", async () => {
  const paths = [
    ...[...data.matchAll(/(?:image|src|poster): "([^"]+)"/g)].map((m) => m[1]),
    ...[...data.matchAll(/c\("([^"]+)"\)/g)].map((m) => `/images/case/${m[1]}`),
  ];
  assert.ok(paths.length > 20);
  for (const p of paths) await access(new URL(`../public${p}`, import.meta.url));
});
