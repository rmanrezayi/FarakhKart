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
  assert.match(html, /fk_meridian_wego_v1/);
  assert.match(html, /function resolveRound/);
  assert.match(html, /function queueCard/);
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
  for (const cardName of ["اعزام اکتشاف", "خوانش ساحل", "کاروان پشتیبانی", "ساخت لنگرگاه"]) {
    assert.ok(html.includes(cardName), "missing command card: " + cardName);
  }
  assert.match(html, /function queueCard/);
  assert.match(html, /state\.orders\.push/);
  assert.match(html, /dataTransfer\.setData/);
  assert.match(html, /addEventListener\("drop"/);
  assert.match(html, /fk_meridian_wego_v1/);
});

test("WEGO orders are queued before resolution and locked as a round", () => {
  assert.match(html, /id="lockBtn"/);
  assert.match(html, /id="queueList"/);
  assert.match(html, /id="undoOrderBtn"/);
  assert.ok(html.includes('undoOrderBtn").addEventListener("click"'));
  assert.match(html, /state\.orders\.push/);
  assert.ok(html.includes('$("lockBtn").addEventListener("click",resolveRound)'));
  assert.match(html, /state\.orders=\[\]/);
  assert.match(html, /state\.round\+\+/);
  assert.match(html, /state\.command=2/);
  assert.match(html, /resolutionOrder=playerOrders\.slice\(\)\.sort/);
});

test("WEGO prototype uses three resources and a bounded command allowance", () => {
  assert.match(html, /materials:8,supplies:6,intel:0,command:2/);
  assert.match(html, /state\.materials/);
  assert.match(html, /state\.supplies/);
  assert.match(html, /state\.intel/);
  assert.match(html, /state\.orders\.length>=state\.command/);
});

test("arrival and ownership remain separate actions", () => {
  assert.match(html, /state\.current=o\.targetId/);
  assert.match(html, /state\.owned\.push\(here\)/);
  assert.match(html, /if\(!state\.owned\.includes\(here\)/);
});
