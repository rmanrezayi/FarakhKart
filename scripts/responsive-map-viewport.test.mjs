import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');

function extractFunction(name) {
  const marker = \`function \${name}(\`;
  const start = html.indexOf(marker);
  assert.notEqual(start, -1, \`Missing function: \${name}\`);
  const open = html.indexOf('{', start);
  let depth = 0, quote = null, escaped = false, line = false, block = false;
  for (let i = open; i < html.length; i++) {
    const ch = html[i], next = html[i + 1];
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
    if (ch === "'" || ch === '"' || ch === '\`') { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return html.slice(start, i + 1);
  }
  throw new Error(\`Unclosed function: \${name}\`);
}

function harness({ width, height, naturalWidth = 4096, naturalHeight = 2048, mobile = false } = {}) {
  const classes = new Set();
  const viewport = {
    clientWidth: width, clientHeight: height,
    getBoundingClientRect: () => ({ left: 0, top: 0, width, height })
  };
  const stage = { style: {} };
  const mapImg = { naturalWidth, naturalHeight, complete: true, src: '' };
  const routesSvg = { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } };
  const grappleSvg = { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } };
  const resetBtn = { classList: { toggle(k, on) { on ? classes.add(k) : classes.delete(k); } } };
  const context = {
    viewport, stage, mapImg, routesSvg, grappleSvg, resetBtn,
    window: { innerWidth: width, innerHeight: height,
      matchMedia: () => ({ matches: mobile }) },
    navigator: { userAgent: mobile ? 'Android' : 'Desktop' },
    MIN_SCALE: 1, MAX_SCALE: 2.5,
    baseW: 0, baseH: 0, scale: 1, tx: 0, ty: 0,
    renderIslandMarkers() {}, syncActiveVoyagePaths() {},
    ASSETS: { portrait: './assets/farakhkart_portrait.png', landscape: './assets/farakhkart_landscape.jpg' },
    currentMode: null
  };
  const names = ['getOrientationMode', 'isMobileDevice', 'clampPosition',
    'updateResetButton', 'applyTransform', 'fitToViewport', 'syncMapForOrientation', 'clientToMapPct'];
  const source = names.map(extractFunction).join('\n') +
    '\nthis.api = { ' + names.join(', ') + ' };';
  vm.runInNewContext(source, context);
  return { context, classes, viewport, stage, mapImg, routesSvg, grappleSvg, resetBtn };
}

test('orientation follows the rendered viewport, including square fallback to portrait', () => {
  assert.equal(harness({ width: 900, height: 400 }).context.api.getOrientationMode(), 'landscape');
  assert.equal(harness({ width: 400, height: 900 }).context.api.getOrientationMode(), 'portrait');
  assert.equal(harness({ width: 600, height: 600 }).context.api.getOrientationMode(), 'portrait');
});

test('landscape and portrait asset switching follows viewport changes', () => {
  const h = harness({ width: 900, height: 400 });
  h.context.api.syncMapForOrientation();
  assert.equal(h.context.currentMode, 'landscape');
  assert.equal(h.mapImg.src, './assets/farakhkart_landscape.jpg');
  h.viewport.clientWidth = 400;
  h.viewport.clientHeight = 900;
  h.context.window.innerWidth = 400;
  h.context.window.innerHeight = 900;
  h.context.api.syncMapForOrientation();
  assert.equal(h.context.currentMode, 'portrait');
  assert.equal(h.mapImg.src, './assets/farakhkart_portrait.png');
});

test('mobile landscape fits map width and keeps both SVG overlays on the same world dimensions', () => {
  const h = harness({ width: 844, height: 390, mobile: true });
  h.context.api.fitToViewport();
  assert.ok(Math.abs(h.context.baseW - 844) < 0.001);
  assert.ok(Math.abs(h.context.baseH - 422) < 0.001);
  assert.equal(h.stage.style.width, '844px');
  assert.equal(h.stage.style.height, '422px');
  assert.equal(h.routesSvg.attrs.viewBox, '0 0 844 422');
  assert.equal(h.grappleSvg.attrs.viewBox, '0 0 844 422');
  assert.equal(h.context.ty, -16);
});

test('mobile portrait uses cover fit so the viewport is filled without distortion', () => {
  const h = harness({ width: 390, height: 844, mobile: true });
  h.context.api.fitToViewport();
  assert.ok(Math.abs(h.context.baseW - 1688) < 0.001);
  assert.ok(Math.abs(h.context.baseH - 844) < 0.001);
  assert.equal(h.context.tx, -649);
  assert.equal(h.context.ty, 0);
});

test('desktop uses contain fit and centers the world on both axes', () => {
  const h = harness({ width: 1200, height: 800, mobile: false });
  h.context.api.fitToViewport();
  assert.equal(h.context.baseW, 1200);
  assert.equal(h.context.baseH, 600);
  assert.equal(h.context.tx, 0);
  assert.equal(h.context.ty, 100);
});

test('camera clamping centers undersized axes and bounds oversized axes', () => {
  const h = harness({ width: 800, height: 600 });
  Object.assign(h.context, { baseW: 1200, baseH: 400, scale: 1, tx: 500, ty: -90 });
  h.context.api.clampPosition();
  assert.equal(h.context.tx, 0);
  assert.equal(h.context.ty, 100);
  Object.assign(h.context, { scale: 1.5, tx: 900, ty: -900 });
  h.context.api.clampPosition();
  assert.equal(h.context.tx, 0);
  assert.equal(h.context.ty, 0);
  Object.assign(h.context, { tx: -9999, ty: 9999 });
  h.context.api.clampPosition();
  assert.equal(h.context.tx, -1000);
  assert.equal(h.context.ty, 0);
});

test('screen-to-map conversion remains aligned with the shared camera transform', () => {
  const h = harness({ width: 900, height: 500 });
  Object.assign(h.context, { baseW: 1600, baseH: 800, scale: 1.75, tx: -230, ty: -80 });
  const point = [63.25, 41.5];
  const screenX = h.context.tx + (point[0] / 100) * h.context.baseW * h.context.scale;
  const screenY = h.context.ty + (point[1] / 100) * h.context.baseH * h.context.scale;
  const actual = h.context.api.clientToMapPct(screenX, screenY);
  assert.ok(Math.abs(actual[0] - point[0]) < 1e-9);
  assert.ok(Math.abs(actual[1] - point[1]) < 1e-9);
});

test('camera transform serializes the clamped position and reset visibility', () => {
  const h = harness({ width: 800, height: 600 });
  Object.assign(h.context, { baseW: 1200, baseH: 900, scale: 1.5, tx: 500, ty: -500 });
  h.context.api.applyTransform();
  assert.equal(h.stage.style.transform, 'translate3d(0.00px, -500.00px, 0) scale(1.5000)');
  assert.ok(h.classes.has('visible'));
});
