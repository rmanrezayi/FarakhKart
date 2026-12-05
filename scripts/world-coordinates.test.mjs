import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WORLD_HEIGHT_WU,
  WORLD_WIDTH_WU,
  WORLD_SAVE_SCHEMA_VERSION,
  normalizedToWU,
  wuToNormalized,
  percentToWU,
  wuToPercent,
  migrateWorldSnapshotV2ToV3
} from './world-coordinates.mjs';

const close = (actual, expected, tolerance = 1e-9) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${actual} ≈ ${expected}`);

test('normalized coordinates convert to the canonical 4096×2048 WU plane', () => {
  assert.deepEqual(normalizedToWU({ u: 0, v: 0 }), { x: 0, y: 0 });
  assert.deepEqual(normalizedToWU({ u: 1, v: 1 }), { x: WORLD_WIDTH_WU, y: WORLD_HEIGHT_WU });
  assert.deepEqual(normalizedToWU({ u: 0.25, v: 0.5 }), { x: 1024, y: 1024 });
  assert.deepEqual(wuToNormalized({ x: 1024, y: 1024 }), { u: 0.25, v: 0.5 });
});

test('percentage and WU adapters round-trip without conflating the unequal axes', () => {
  for (const point of [[0, 0], [100, 100], [25, 50], [37.125, 82.75]]) {
    const wu = percentToWU(point);
    const back = wuToPercent(wu);
    close(back[0], point[0]);
    close(back[1], point[1]);
  }
  assert.equal(percentToWU([50, 50]).x, 2048);
  assert.equal(percentToWU([50, 50]).y, 1024);
});

test('coordinate adapters reject non-finite and out-of-range values', () => {
  for (const point of [
    { u: -0.01, v: 0.5 }, { u: 0.5, v: 1.01 },
    { u: Number.NaN, v: 0.5 }, { u: 0.5, v: Infinity }
  ]) assert.throws(() => normalizedToWU(point));
  for (const point of [
    { x: -1, y: 0 }, { x: WORLD_WIDTH_WU + 1, y: 0 },
    { x: 0, y: Number.NaN }, { x: 0, y: WORLD_HEIGHT_WU + 1 }
  ]) assert.throws(() => wuToNormalized(point));
  for (const point of [[-1, 50], [50, 101], [NaN, 0], [0, Infinity], [1]]) {
    assert.throws(() => percentToWU(point));
  }
});

const legacySnapshot = () => ({
  lastSeenAt: 123456,
  gold: 900,
  mithril: 42,
  faction: 'valinor',
  level: 7,
  uiScalePct: 85,
  voyages: [{
    kind: 'sailor',
    faction: 'valinor',
    islandId: 'emerald_city',
    islandName: 'Emerald City',
    islandXPct: 72.5,
    islandYPct: 31.9,
    routePct: [[10, 20], [40, 35], [72.5, 31.9]],
    progress: 0.42,
    tradeProgress: 0.1,
    phase: 'outbound',
    customUnknownField: { keep: true }
  }],
  infantry: [{
    faction: 'obsidian',
    targetIslandId: 'crystal_mine',
    stationed: false,
    progress: 0.3,
    routePct: [[18, 30], [24, 42]]
  }]
});

const mapping = {
  mapId: 'farakhkart-canonical',
  geometryVersion: 1,
  sourceMode: 'portrait',
  mapLegacyPoint: ([x, y]) => ({ x: x * 10, y: y * 10 }),
  mapDestination: ({ id }) => ({
    emerald_city: { x: 3000, y: 600 },
    crystal_mine: { x: 1200, y: 900 }
  })[id]
};

test('v2 world snapshot migrates only explicit coordinate fields and preserves IDs/state', () => {
  const legacy = legacySnapshot();
  const migrated = migrateWorldSnapshotV2ToV3(legacy, mapping);

  assert.equal(migrated.saveSchemaVersion, WORLD_SAVE_SCHEMA_VERSION);
  assert.equal(migrated.mapId, 'farakhkart-canonical');
  assert.equal(migrated.geometryVersion, 1);
  assert.equal(migrated.coordinateSpace, 'wu');
  assert.equal(migrated.voyages[0].islandId, 'emerald_city');
  assert.deepEqual(migrated.voyages[0].destinationWU, { x: 3000, y: 600 });
  assert.deepEqual(migrated.voyages[0].routeWU, [
    { x: 100, y: 200 }, { x: 400, y: 350 }, { x: 725, y: 319 }
  ]);
  assert.equal('routePct' in migrated.voyages[0], false);
  assert.equal('islandXPct' in migrated.voyages[0], false);
  assert.equal(migrated.voyages[0].progress, 0.42);
  assert.deepEqual(migrated.voyages[0].customUnknownField, { keep: true });
  assert.equal(migrated.infantry[0].targetIslandId, 'crystal_mine');
  assert.deepEqual(migrated.infantry[0].routeWU, [{ x: 180, y: 300 }, { x: 240, y: 420 }]);
  assert.equal('routePct' in migrated.infantry[0], false);
  assert.equal(migrated.uiScalePct, 85);
  assert.equal(legacy.voyages[0].routePct[0][0], 10, 'input snapshot must not be mutated');
});

test('v3 migration is idempotent and does not invoke legacy mappers again', () => {
  const first = migrateWorldSnapshotV2ToV3(legacySnapshot(), mapping);
  const second = migrateWorldSnapshotV2ToV3(first, {
    mapLegacyPoint: () => { throw new Error('must not be called'); },
    mapDestination: () => { throw new Error('must not be called'); }
  });
  assert.deepEqual(second, first);
});

test('failed or incomplete mappings reject migration without mutating the v2 snapshot', () => {
  const legacy = legacySnapshot();
  assert.throws(() => migrateWorldSnapshotV2ToV3(legacy, {
    ...mapping,
    mapDestination: () => null
  }));
  assert.throws(() => migrateWorldSnapshotV2ToV3(legacy, {
    ...mapping,
    mapLegacyPoint: () => ({ x: 9000, y: 100 })
  }));
  assert.equal(legacy.voyages[0].routePct.length, 3);
  assert.equal(legacy.saveSchemaVersion, undefined);
});

test('unknown save versions and unverified legacy display modes are rejected', () => {
  assert.throws(() => migrateWorldSnapshotV2ToV3({ saveSchemaVersion: 9 }, mapping));
  const { sourceMode, ...withoutMode } = mapping;
  assert.throws(() => migrateWorldSnapshotV2ToV3(legacySnapshot(), withoutMode), /sourceMode/);
});
