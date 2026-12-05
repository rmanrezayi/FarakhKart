import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../mvp/index.html", import.meta.url), "utf8");
const svg = readFileSync(new URL("../mvp/world.svg", import.meta.url), "utf8");

test("new world SVG keeps the approved 2:1 world plane", () => {
  assert.match(svg, /width="4096" height="2048" viewBox="0 0 4096 2048"/);
});

test("new world SVG contains exactly four continents and eight islands", () => {
  const ids = [...svg.matchAll(/data-id="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.filter((id) => id.startsWith("continent_")).length, 4);
  assert.equal(ids.filter((id) => id.startsWith("island_arch_")).length, 8);
  assert.equal(new Set(ids).size, 12);
});

test("MVP has all twelve selectable destinations and versioned local save", () => {
  for (const id of [
    "capital", "north_port", "southwest_port", "southeast_port",
    "island_w1", "island_w2", "island_w3", "island_w4",
    "island_e1", "island_e2", "island_e3", "island_e4"
  ]) assert.match(html, new RegExp('id:"' + id + '"'));
  assert.match(html, /fk_new_world_mvp_v1/);
  assert.match(html, /function travelTo/);
  assert.match(html, /function settleTravel/);
});

test("MVP inline JavaScript parses without syntax errors", () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  assert.doesNotThrow(() => new vm.Script(scripts[0][1], { filename: "mvp/index.html" }));
});

test("MVP references its colocated world map asset", () => {
  assert.match(html, /src="\.\.\/mvp\/world\.svg"|src="\.\/world\.svg"/);
});

test("MVP exposes original command cards and map-target drag interaction", () => {
  for (const cardName of ["ترسیم گذرگاه", "پویش ساحلی", "کاروان تدارکات", "استقرار فانوس دریایی"]) {
    assert.ok(html.includes(cardName), "missing command card: " + cardName);
  }
  assert.match(html, /function playCard/);
  assert.match(html, /function consumeCard/);
  assert.match(html, /dataTransfer\.setData/);
  assert.match(html, /addEventListener\("drop"/);
  assert.match(html, /fk_meridian_mvp_v2/);
});

test("arriving at an unowned location does not grant instant ownership", () => {
  assert.match(html, /برای پیوستن این موقعیت به شبکه، کارت «استقرار فانوس دریایی» را اجرا کن/);
  assert.doesNotMatch(html, /state\.owned\.push\(t\.to\)/);
});
