import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function extractBlock(source, openIndex) {
  let depth = 0, quote = null, escaped = false, line = false, block = false;
  for (let i = openIndex; i < source.length; i++) {
    const ch = source[i], next = source[i + 1];
    if (line) { if (ch === '\n') line = false; continue; }
    if (block) { if (ch === '*' && next === '/') { block = false; i++; } continue; }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === '\\') { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { line = true; i++; continue; }
    if (ch === '/' && next === '*') { block = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return source.slice(openIndex, i + 1);
  }
  throw new Error('Unclosed function body');
}

function functionSource(name) {
  const marker = `function ${name}(`;
  const start = html.indexOf(marker);
  assert.notEqual(start, -1, `Missing live game function: ${name}`);
  const open = html.indexOf('{', start);
  return html.slice(start, open) + extractBlock(html, open);
}

function loadFunction(name, globals = {}) {
  const context = { ...globals };
  vm.runInNewContext(`${functionSource(name)}; this.fn = ${name};`, context);
  return { fn: context.fn, context };
}

function mockElement(width = 0, height = 0) {
  return {
    clientWidth: width, clientHeight: height, naturalWidth: width, naturalHeight: height,
    style: {}, attrs: {}, classes: new Set(),
    setAttribute(key, value) { this.attrs[key] = value; },
    classList: { toggle(key, on) { if (on) this.classes.add(key); else this.classes.delete(key); } },
    getBoundingClientRect() { return { left: 17, top: 29, width, height }; }
  };
}

test('orientation mode follows the actual map viewport, with square treated as portrait', () => {
  const viewport = mockElement(900, 600);
  const { fn } = loadFunction('getOrientationMode', { viewport, window: { innerWidth: 320, innerHeight: 700 } });
  assert.equal(fn(), 'landscape');
  viewport.clientWidth = 600; viewport.clientHeight = 900;
  assert.equal(fn(), 'portrait');
  viewport.clientWidth = 700; viewport.clientHeight = 700;
  assert.equal(fn(), 'portrait');
  viewport.clientWidth = 0; viewport.clientHeight = 0;
  assert.equal(fn(), 'portrait', 'fallback dimensions should be used when viewport client size is unavailable');
});

test('fitToViewport keeps map dimensions, SVG viewBoxes and camera transform in sync', () => {
  const viewport = mockElement(1200, 800);
  const stage = mockElement(), mapImg = mockElement(1600, 900);
  const routesSvg = mockElement(), grappleSvg = mockElement();
  let markers = 0, paths = 0;
  const globals = {
    viewport, stage, mapImg, routesSvg, grappleSvg,
    window: { innerWidth: 1200, innerHeight: 800 },
    isMobileDevice: () => false, MIN_SCALE: 1,
    renderIslandMarkers: () => markers++, syncActiveVoyagePaths: () => paths++,
    clampPosition: function () {},
    updateResetButton: () {},
    scale: 1, tx: 0, ty: 0, baseW: 0, baseH: 0
  };
  const { fn, context } = loadFunction('fitToViewport', globals);
  fn();
  assert.equal(context.baseW, 1200);
  assert.equal(context.baseH, 675);
  assert.equal(stage.style.width, '1200px');
  assert.equal(stage.style.height, '675px');
  assert.equal(routesSvg.attrs.viewBox, '0 0 1200 675');
  assert.equal(grappleSvg.attrs.viewBox, '0 0 1200 675');
  assert.equal(context.scale, 1);
  assert.equal(context.tx, 0);
  assert.equal(context.ty, 62.5);
  assert.equal(markers, 1);
  assert.equal(paths, 1);
});

test('mobile landscape fits map width and allows vertical overflow without horizontal drift', () => {
  const viewport = mockElement(900, 400);
  const stage = mockElement(), mapImg = mockElement(1600, 900);
  const routesSvg = mockElement();
  const globals = {
    viewport, stage, mapImg, routesSvg, grappleSvg: null,
    window: { innerWidth: 900, innerHeight: 400 },
    isMobileDevice: () => true, MIN_SCALE: 1,
    renderIslandMarkers() {}, syncActiveVoyagePaths() {},
    clampPosition() {}, updateResetButton() {},
    scale: 1, tx: 0, ty: 0, baseW: 0, baseH: 0
  };
  const { fn, context } = loadFunction('fitToViewport', globals);
  fn();
  assert.equal(context.baseW, 900);
  assert.equal(context.baseH, 506.25);
  assert.equal(context.tx, 0);
  assert.equal(context.ty, 0);
  assert.equal(routesSvg.attrs.viewBox, '0 0 900 506.25');
});

test('camera clamp centers undersized axes and bounds oversized axes at every edge', () => {
  const viewport = mockElement(500, 300);
  const globals = {
    viewport, window: { innerWidth: 500, innerHeight: 300 },
    baseW: 200, baseH: 600, scale: 1, tx: 99, ty: 50
  };
  const { fn, context } = loadFunction('clampPosition', globals);
  fn();
  assert.equal(context.tx, 150, 'narrow map should be centered horizontally');
  assert.equal(context.ty, 0, 'top edge should not expose empty space');
  context.tx = -999; context.ty = -999; fn();
  assert.equal(context.tx, 150);
  assert.equal(context.ty, -300);
  context.ty = 999; fn();
  assert.equal(context.ty, 0);
});

test('screen-to-map conversion is inverse to pan/zoom and remains in world percentage space', () => {
  const viewport = mockElement(800, 600);
  const globals = {
    viewport, window: { innerWidth: 800, innerHeight: 600 },
    tx: -120, ty: 45, scale: 2, baseW: 1000, baseH: 500
  };
  const { fn } = loadFunction('clientToMapPct', globals);
  const pct = fn(17 + (-120 + 250 * 2), 29 + (45 + 125 * 2));
  assert.ok(Math.abs(pct[0] - 25) < 1e-9);
  assert.ok(Math.abs(pct[1] - 25) < 1e-9);
});

test('SVG voyage path generation scales percentage waypoints to the current map size', () => {
  const { fn } = loadFunction('buildSmoothPathD');
  assert.equal(fn([[0, 0], [100, 100]], 1200, 600), 'M 0.0 0.0 L 1200.0 600.0');
  const curved = fn([[10, 20], [50, 60], [90, 80]], 1000, 500);
  assert.match(curved, /^M 100\.0 100\.0 Q 500\.0 300\.0 700\.0 350\.0 L 900\.0 400\.0$/);
});

test('orientation switch selects the correct asset and waits for the new image load before refitting', () => {
  const viewport = mockElement(900, 500);
  const mapImg = { complete: false, naturalWidth: 0, src: '' };
  let fits = 0;
  const globals = {
    viewport, window: { innerWidth: 900, innerHeight: 500 },
    ASSETS: { portrait: '/portrait.png', landscape: '/landscape.jpg' },
    currentMode: 'portrait', mapImg,
    fitToViewport: () => fits++
  };
  const { fn, context } = loadFunction('syncMapForOrientation', globals);
  fn();
  assert.equal(context.currentMode, 'landscape');
  assert.equal(mapImg.src, '/landscape.jpg');
  assert.equal(fits, 0, 'must not refit using stale dimensions while replacement image is loading');
  mapImg.complete = true; mapImg.naturalWidth = 1600;
  context.fitToViewport();
  assert.equal(fits, 1);
  fn();
  assert.equal(fits, 2, 'same-orientation resize should refit current image');
});
