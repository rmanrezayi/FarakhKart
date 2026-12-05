/**
 * Canonical FarakhKart world-coordinate primitives and explicit v2 snapshot migration.
 *
 * The current production game stores map points as percentages in mode-specific maps.
 * These helpers do NOT assume those legacy percentages identify the same geography in
 * the canonical 2:1 world. Snapshot migration therefore requires caller-supplied,
 * reviewed mapping functions for every route point and stable destination ID.
 * Legacy snapshots do not record portrait/landscape mode, so migration also requires
 * a separately verified sourceMode. The caller must not guess it from the current viewport.
 *
 * No production save is read or written by this module.
 */

export const WORLD_WIDTH_WU = 4096;
export const WORLD_HEIGHT_WU = 2048;
export const WORLD_COORDINATE_VERSION = 1;
export const WORLD_SAVE_SCHEMA_VERSION = 3;

function finiteNumber(value, label) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new TypeError(`${label} must be a finite number`);
  }
  return value;
}

function bounded(value, min, max, label) {
  finiteNumber(value, label);
  if (value < min || value > max) {
    throw new RangeError(`${label} must be between ${min} and ${max}`);
  }
  return value;
}

export function normalizedToWU(point) {
  if (!point || typeof point !== 'object') throw new TypeError('Normalized point must be an object');
  const u = bounded(point.u, 0, 1, 'u');
  const v = bounded(point.v, 0, 1, 'v');
  return { x: u * WORLD_WIDTH_WU, y: v * WORLD_HEIGHT_WU };
}

export function wuToNormalized(point) {
  if (!point || typeof point !== 'object') throw new TypeError('WU point must be an object');
  const x = bounded(point.x, 0, WORLD_WIDTH_WU, 'x');
  const y = bounded(point.y, 0, WORLD_HEIGHT_WU, 'y');
  return { u: x / WORLD_WIDTH_WU, v: y / WORLD_HEIGHT_WU };
}

/** Convert a percentage point only when its source map has already been mapped to this plane. */
export function percentToWU(point) {
  if (!Array.isArray(point) || point.length !== 2) {
    throw new TypeError('Percentage point must be a two-item [x, y] array');
  }
  const xPct = bounded(point[0], 0, 100, 'x percentage');
  const yPct = bounded(point[1], 0, 100, 'y percentage');
  return { x: xPct * WORLD_WIDTH_WU / 100, y: yPct * WORLD_HEIGHT_WU / 100 };
}

export function wuToPercent(point) {
  const normalized = wuToNormalized(point);
  return [normalized.u * 100, normalized.v * 100];
}

function cloneJson(value) {
  return JSON.parse(JSON.stringify(value));
}

function requireWUPoint(point, label) {
  if (!point || typeof point !== 'object') throw new TypeError(`${label} mapper must return { x, y } in WU`);
  return {
    x: bounded(point.x, 0, WORLD_WIDTH_WU, `${label}.x`),
    y: bounded(point.y, 0, WORLD_HEIGHT_WU, `${label}.y`)
  };
}

function requireMapper(mapper, name) {
  if (typeof mapper !== 'function') throw new TypeError(`${name} mapper is required for safe v2 migration`);
}

/**
 * Migrate the known farakhkart_world_v2 snapshot shape to a v3 WU snapshot.
 *
 * mapLegacyPoint([xPct, yPct], context) -> {x, y} in canonical WU
 * mapDestination({id, xPct, yPct, entity, index, sourceMode}) -> {x, y} in canonical WU
 * sourceMode must be 'portrait' or 'landscape' and must be established from reliable save provenance.
 *
 * Both mappings must come from an explicit, reviewed legacy-to-canonical mapping.
 * Unknown fields and stable IDs are preserved. The input is never mutated.
 */
export function migrateWorldSnapshotV2ToV3(snapshot, {
  mapId,
  geometryVersion,
  sourceMode,
  mapLegacyPoint,
  mapDestination
} = {}) {
  if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) {
    throw new TypeError('World snapshot must be an object');
  }

  if (snapshot.saveSchemaVersion === WORLD_SAVE_SCHEMA_VERSION) {
    return cloneJson(snapshot);
  }
  if (snapshot.saveSchemaVersion != null && snapshot.saveSchemaVersion !== 2) {
    throw new RangeError(`Unsupported source save schema version: ${snapshot.saveSchemaVersion}`);
  }

  if (typeof mapId !== 'string' || !mapId.trim()) throw new TypeError('A non-empty canonical mapId is required');
  if (!Number.isInteger(geometryVersion) || geometryVersion < 1) {
    throw new TypeError('geometryVersion must be a positive integer');
  }
  if (sourceMode !== 'portrait' && sourceMode !== 'landscape') {
    throw new TypeError('A verified legacy sourceMode (portrait or landscape) is required');
  }
  requireMapper(mapLegacyPoint, 'mapLegacyPoint');
  requireMapper(mapDestination, 'mapDestination');

  const migrated = cloneJson(snapshot);

  if (Array.isArray(migrated.voyages)) {
    migrated.voyages = migrated.voyages.map((voyage, index) => {
      if (!voyage || typeof voyage !== 'object' || !Array.isArray(voyage.routePct) || voyage.routePct.length < 2) {
        throw new TypeError(`voyages[${index}] has no valid legacy routePct polyline`);
      }
      const routeWU = voyage.routePct.map((point, pointIndex) =>
        requireWUPoint(mapLegacyPoint(point, {
          collection: 'voyages', index, pointIndex, entityId: voyage.islandId, entity: voyage, sourceMode
        }), `voyages[${index}].routeWU[${pointIndex}]`)
      );
      const destinationWU = requireWUPoint(mapDestination({
        id: voyage.islandId,
        xPct: voyage.islandXPct,
        yPct: voyage.islandYPct,
        entity: voyage,
        index,
        sourceMode
      }), `voyages[${index}].destinationWU`);

      const next = { ...voyage, routeWU, destinationWU };
      delete next.routePct;
      delete next.islandXPct;
      delete next.islandYPct;
      return next;
    });
  }

  if (Array.isArray(migrated.infantry)) {
    migrated.infantry = migrated.infantry.map((unit, index) => {
      if (!unit || typeof unit !== 'object' || !Array.isArray(unit.routePct) || unit.routePct.length < 1) {
        throw new TypeError(`infantry[${index}] has no valid legacy routePct polyline`);
      }
      const routeWU = unit.routePct.map((point, pointIndex) =>
        requireWUPoint(mapLegacyPoint(point, {
          collection: 'infantry', index, pointIndex, entityId: unit.targetIslandId, entity: unit, sourceMode
        }), `infantry[${index}].routeWU[${pointIndex}]`)
      );
      const next = { ...unit, routeWU };
      delete next.routePct;
      return next;
    });
  }

  migrated.saveSchemaVersion = WORLD_SAVE_SCHEMA_VERSION;
  migrated.mapId = mapId;
  migrated.geometryVersion = geometryVersion;
  migrated.coordinateVersion = WORLD_COORDINATE_VERSION;
  migrated.coordinateSpace = 'wu';
  return migrated;
}
