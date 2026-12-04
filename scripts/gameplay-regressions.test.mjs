import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function extractBracedExpression(source, openIndex) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  for (let i = openIndex; i < source.length; i++) {
    const ch = source[i];
    const next = source[i + 1];

    if (lineComment) {
      if (ch === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (ch === '*' && next === '/') { blockComment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }

    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return source.slice(openIndex, i + 1);
  }
  throw new Error('Unclosed JavaScript block while extracting game logic');
}

function extractFunction(name) {
  const marker = `function ${name}(`;
  const start = html.indexOf(marker);
  assert.notEqual(start, -1, `Missing function: ${name}`);
  const open = html.indexOf('{', start);
  return html.slice(start, open) + extractBracedExpression(html, open);
}

function extractObject(name) {
  const marker = `const ${name} =`;
  const start = html.indexOf(marker);
  assert.notEqual(start, -1, `Missing object: ${name}`);
  const open = html.indexOf('{', start);
  return extractBracedExpression(html, open);
}

function loadFunction(name, globals = {}) {
  const context = { ...globals };
  vm.runInNewContext(`${extractFunction(name)}; this.fn = ${name};`, context);
  return context.fn;
}

const islandsByMode = vm.runInNewContext(`(${extractObject('ISLANDS_BY_MODE')})`);

function polylineLength(points) {
  return points.slice(1).reduce((sum, point, index) => {
    const previous = points[index];
    return sum + Math.hypot(point[0] - previous[0], point[1] - previous[1]);
  }, 0);
}

test('island and dock configuration has unique IDs and valid percentage coordinates', () => {
  for (const [mode, islands] of Object.entries(islandsByMode)) {
    assert.ok(Array.isArray(islands) && islands.length >= 4, `${mode} island list is unexpectedly small`);
    const ids = new Set();
    for (const island of islands) {
      assert.ok(island.id && !ids.has(island.id), `${mode}: duplicate or missing island ID`);
      ids.add(island.id);
      for (const key of ['x', 'y', 'dockX', 'dockY']) {
        if (island[key] == null) continue;
        assert.ok(Number.isFinite(island[key]), `${mode}/${island.id}: ${key} must be finite`);
        assert.ok(island[key] >= 0 && island[key] <= 100, `${mode}/${island.id}: ${key} outside 0..100`);
      }
      assert.ok(Number.isFinite(island.travelSec) && island.travelSec > 0, `${mode}/${island.id}: invalid travelSec`);
      assert.ok(Number.isFinite(island.reward) && island.reward >= 0, `${mode}/${island.id}: invalid reward`);
    }
  }
});

test('multi-route generator returns three bounded routes with exact endpoints for every island pair', () => {
  const generateMultiRoutes = loadFunction('generateMultiRoutes');
  for (const [mode, islands] of Object.entries(islandsByMode)) {
    for (const home of islands) {
      for (const target of islands) {
        if (home.id === target.id) continue;
        const routes = generateMultiRoutes(home, target);
        assert.deepEqual(Array.from(routes, route => route.id), ['fast', 'mid', 'safe'], `${mode}: route IDs/order changed`);
        for (const route of routes) {
          assert.ok(route.points.length >= 2, `${mode}/${home.id}->${target.id}/${route.id}: too few points`);
          assert.equal(route.points[0][0], home.x);
          assert.equal(route.points[0][1], home.y);
          assert.equal(route.points.at(-1)[0], target.x);
          assert.equal(route.points.at(-1)[1], target.y);
          for (const [x, y] of route.points) {
            assert.ok(Number.isFinite(x) && Number.isFinite(y), `${mode}/${route.id}: non-finite waypoint`);
            assert.ok(x >= 0 && x <= 100 && y >= 0 && y <= 100, `${mode}/${route.id}: waypoint outside map bounds`);
          }
          assert.ok(Number.isFinite(route.timeFactor) && route.timeFactor > 0);
        }
        const fast = polylineLength(routes[0].points);
        const safe = polylineLength(routes[2].points);
        assert.ok(safe > fast, `${mode}/${home.id}->${target.id}: safe route should be longer than fast route`);
      }
    }
  }
});

function durationContext({ mode = 'portrait', faction = 'valinor', role = 'captain', fast = false, war = false, cap = 0 } = {}) {
  return {
    getCurrentIslands: () => islandsByMode[mode],
    getHomeIslandId: () => faction === 'valinor' ? 'golden_port' : 'volcano',
    baseW: 1200,
    baseH: 800,
    fkRole: role,
    fkRampCapSec: () => cap,
    isWarActiveOnIsland: () => war,
    devFastTravel: fast
  };
}

test('mission duration calculation stays finite and respects land, naval and mithril rules', () => {
  const compute = loadFunction('computeMissionDurations');
  for (const mode of Object.keys(islandsByMode)) {
    for (const faction of ['valinor', 'obsidian']) {
      const homeId = faction === 'valinor' ? 'golden_port' : 'volcano';
      const target = islandsByMode[mode].find(island => island.id !== homeId);
      assert.ok(target, `${mode}: missing non-home target`);

      const compute = loadFunction('computeMissionDurations', durationContext({ mode, faction }));
      const naval = compute({ id: 'sailor' }, target, 250, 'sea');
      const land = compute({ id: 'obsidian_infantry' }, target, 250, 'land');
      const mithril = compute({ id: 'mithril_extract' }, target, 250, 'sea');

      for (const result of [naval, land, mithril]) {
        for (const key of ['realTravelSec', 'realStaySec', 'fastTravelSec', 'fastStaySec', 'travelSec', 'staySec']) {
          assert.ok(Number.isFinite(result[key]) && result[key] >= 0, `${mode}/${faction}: invalid ${key}`);
        }
      }
      assert.equal(land.realStaySec, 0, 'land units must not have a sea-style stay phase');
      assert.equal(mithril.realStaySec, 86400, 'mithril extraction should preserve its one-day operation phase');
      assert.ok(naval.realTravelSec > 0 && land.realTravelSec > 0);
    }
  }
});

test('developer fast-travel and rapid-war overrides remain within their intended windows', () => {
  const target = islandsByMode.portrait.find(island => island.id === 'emerald_city');
  const fast = loadFunction('computeMissionDurations', durationContext({ fast: true }))({ id: 'sailor' }, target, 300, 'sea');
  assert.ok(fast.travelSec >= 10 && fast.travelSec <= 20);
  assert.ok(fast.staySec >= 5 && fast.staySec <= 10);

  const rapid = loadFunction('computeMissionDurations', durationContext({ war: true }))({ id: 'sailor' }, target, 300, 'sea');
  assert.equal(rapid.isRapidWar, true);
  assert.ok(rapid.fastTravelSec >= 4 && rapid.fastTravelSec <= 7);
  assert.ok(rapid.realTravelSec >= 90);
});

test('travel ramp cap limits travel and stay phases without producing negative durations', () => {
  const target = islandsByMode.portrait.find(island => island.id === 'emerald_city');
  const result = loadFunction('computeMissionDurations', durationContext({ cap: 1200 }))({ id: 'sailor' }, target, 400, 'sea');
  assert.ok(result.realTravelSec <= 1200);
  assert.ok(result.realStaySec <= 720);
  assert.ok(result.realTravelSec >= 0 && result.realStaySec >= 0);
});

test('route detour timing uses the actual map aspect ratio for horizontal and vertical travel', () => {
  const buildContext = (target, baseW, baseH) => ({
    getCurrentIslands: () => [{ id: 'home', x: 10, y: 20 }, target],
    getHomeIslandId: () => 'home',
    baseW, baseH,
    fkRole: 'captain',
    fkRampCapSec: () => 0,
    isWarActiveOnIsland: () => false,
    devFastTravel: false
  });

  // Same percentage distance and same 1.2x detour, but different map axes.
  const horizontalTarget = { id: 'east', x: 30, y: 20 };
  const horizontal = loadFunction('computeMissionDurations', buildContext(
    horizontalTarget, 1200, 600
  ))({ id: 'sailor' }, horizontalTarget, 288, 'sea');
  const verticalTarget = { id: 'south', x: 10, y: 40 };
  const vertical = loadFunction('computeMissionDurations', buildContext(
    verticalTarget, 1200, 600
  ))({ id: 'sailor' }, verticalTarget, 144, 'sea');

  assert.equal(horizontal.realTravelSec, vertical.realTravelSec);
  assert.equal(horizontal.fastTravelSec, vertical.fastTravelSec);
});
