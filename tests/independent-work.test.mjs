import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const data = await readFile(new URL("../src/components/shop/data.ts", import.meta.url), "utf8");
const shop = await readFile(new URL("../src/components/shop/Shop.tsx", import.meta.url), "utf8");

test("all three independent projects expose the correct destinations", () => {
  assert.match(data, /https:\/\/esatcesur74\.github\.io\/Concept-Restaurant\//);
  assert.match(data, /https:\/\/esatcesur74\.github\.io\/gsap_training\//);
  assert.match(data, /https:\/\/github\.com\/esatcesur74\/scout/);
});

test("external project links have contextual cursor labels", () => {
  assert.match(data, /label: "Visit concept"/);
  assert.match(data, /label: "Open gallery"/);
  assert.match(data, /label: "View on GitHub"/);
});

test("eScout is identified as work in progress with verified scope figures", () => {
  assert.match(data, /Work in progress/);
  assert.match(data, /230/);
  assert.match(data, /462/);
});

test("checkout comes before the sign-off section", () => {
  assert.ok(shop.indexOf("<Checkout />") < shop.indexOf("<SignOff />"));
});

test("project images referenced in data exist", async () => {
  for (const m of data.matchAll(/image: "([^"]+)"/g)) {
    await access(new URL(`../public${m[1]}`, import.meta.url));
  }
});
