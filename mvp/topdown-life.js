(() => {
  "use strict";
  const svgNS = "http://www.w3.org/2000/svg";
  const overlay = document.getElementById("mapOverlay");
  const nav = window.MeridianNavigation;
  if (!overlay || !nav || !Array.isArray(nav.landPolygons)) return;

  // Safely extract points from navigation.js structures: { id, points }.
  const polygons = nav.landPolygons
    .map(poly => Array.isArray(poly) ? poly : (poly && Array.isArray(poly.points) ? poly.points : []))
    .map(pts => pts.map(p => Array.isArray(p)
      ? { x: +p[0], y: +p[1] }
      : { x: +(p.x ?? p[0]), y: +(p.y ?? p[1]) }))
    .filter(p => p.length > 2);
  if (!polygons.length) return;

  const insidePoly = (x, y, poly) => {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[i], b = poly[j];
      if (((a.y > y) !== (b.y > y)) && (x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x)) hit = !hit;
    }
    return hit;
  };
  const isLand = (x, y) => polygons.some(p => insidePoly(x, y, p));
  const isSafeLand = (x, y, m = 18) =>
    isLand(x, y) && isLand(x + m, y) && isLand(x - m, y) && isLand(x, y + m) && isLand(x, y - m);
  const isSafeWater = (x, y, m = 28) =>
    !isLand(x, y) && !isLand(x + m, y) && !isLand(x - m, y) && !isLand(x, y + m) && !isLand(x, y - m);

  let seed = 21021;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const add = (tag, attrs, parent) => {
    const n = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    parent.appendChild(n);
    return n;
  };

  const old = document.getElementById("topdownNature");
  if (old) old.remove();

  const root = document.createElementNS(svgNS, "g");
  root.setAttribute("id", "topdownNature");
  root.setAttribute("aria-label", "پوشش گیاهی، امواج، باد و حیات‌وحش زنده");
  root.style.pointerEvents = "none";
  const waterLayer = add("g", { id: "natureWater" }, root);
  const surfLayer = add("g", { id: "natureSurf" }, root);
  const forestLayer = add("g", { id: "natureForest" }, root);
  const faunaLayer = add("g", { id: "natureFauna" }, root);
  const skyLayer = add("g", { id: "natureSky" }, root);

  // Soft coastal surf around continent and island shorelines.
  for (const poly of polygons) {
    const d = "M" + poly.map(p => p.x.toFixed(0) + " " + p.y.toFixed(0)).join(" L") + " Z";
    add("path", { d, class: "coast-surf" }, surfLayer);
  }

  // Ocean waves and current streaks, sampled only in open water.
  const sampleWater = (margin = 30) => {
    for (let k = 0; k < 140; k++) {
      const x = 60 + rand() * 3976;
      const y = 60 + rand() * 1928;
      if (isSafeWater(x, y, margin)) return { x, y };
    }
    return null;
  };
  for (let i = 0; i < 85; i++) {
    const p = sampleWater(34);
    if (!p) break;
    const len = 18 + rand() * 24;
    const delay = (-rand() * 6).toFixed(2) + "s";
    const dur = (3.8 + rand() * 2.8).toFixed(2) + "s";
    const g = add("g", { transform: "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")" }, waterLayer);
    const wave = add("path", {
      d: "M" + (-len).toFixed(1) + " 0 Q0 " + (-len * 0.28).toFixed(1) + " " + len.toFixed(1) + " 0",
      class: "ocean-wave"
    }, g);
    wave.style.animationDelay = delay;
    wave.style.animationDuration = dur;
  }

  // Marine life: whales moving through open water.
  for (let i = 0; i < 10; i++) {
    const p = sampleWater(55);
    if (!p) break;
    const angle = Math.round(rand() * 360);
    const g = add("g", { transform: "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")" }, waterLayer);
    const inner = add("g", { class: "sea-whale", style: "animation-delay:" + (-rand() * 9).toFixed(2) + "s" }, g);
    const body = add("g", { transform: "rotate(" + angle + ")" }, inner);
    add("ellipse", { cx: 0, cy: 0, rx: 14, ry: 5.5, fill: "#1f5a6d", stroke: "#7fd1d8", "stroke-width": 1.2, opacity: 0.72 }, body);
    add("path", { d: "M-13 0 L-22 -6 L-19 0 L-22 6 Z", fill: "#286f82", opacity: 0.72 }, body);
    add("path", { d: "M-8 -8 Q2 -11 12 -6 M-8 8 Q2 11 12 6", fill: "none", stroke: "#a8e6e2", "stroke-width": 1.1, opacity: 0.36 }, body);
  }

  // Wind-swaying trees, sampled safely inside land.
  const sampleLand = (margin = 20) => {
    for (let k = 0; k < 140; k++) {
      const x = 90 + rand() * 3910;
      const y = 70 + rand() * 1900;
      if (isSafeLand(x, y, margin)) return { x, y };
    }
    return null;
  };
  for (let i = 0; i < 270; i++) {
    const p = sampleLand(22);
    if (!p) break;
    const r = 5.5 + rand() * 6.5;
    const delay = (-rand() * 4.5).toFixed(2) + "s";
    const dur = (2.8 + rand() * 1.9).toFixed(2) + "s";
    const g = add("g", { transform: "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")" }, forestLayer);
    add("ellipse", { cx: 2, cy: (r * 0.78).toFixed(1), rx: (r * 0.95).toFixed(1), ry: (r * 0.55).toFixed(1), fill: "#061b16", opacity: 0.24 }, g);
    const crown = add("g", { class: "top-tree-crown" }, g);
    crown.style.animationDelay = delay;
    crown.style.animationDuration = dur;
    const palette = ["#2d5e41", "#3e7048", "#4e7f4e", "#28523d"];
    add("circle", { cx: 0, cy: 0, r: r.toFixed(1), fill: palette[Math.floor(rand() * palette.length)], stroke: "#90b072", "stroke-width": 1.1, opacity: 0.9 }, crown);
    add("circle", { cx: (-r * 0.24).toFixed(1), cy: (-r * 0.24).toFixed(1), r: (r * 0.44).toFixed(1), fill: "#95b976", opacity: 0.58 }, crown);
  }

  // Land animals: small herds deeper inside continents.
  for (let i = 0; i < 34; i++) {
    const p = sampleLand(30);
    if (!p) break;
    const rot = Math.round(rand() * 360);
    const g = add("g", { transform: "translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")" }, faunaLayer);
    const mover = add("g", { class: "top-animal", style: "animation-delay:" + (-rand() * 10).toFixed(2) + "s" }, g);
    const body = add("g", { transform: "rotate(" + rot + ")" }, mover);
    add("ellipse", { cx: 0, cy: 0, rx: 7.5, ry: 4.2, fill: "#bd9c68", stroke: "#463c2b", "stroke-width": 1.2 }, body);
    add("circle", { cx: 6.8, cy: -0.2, r: 2.5, fill: "#d8bc8a" }, body);
    add("path", { d: "M-4 -2 l-3.5 -3.5 M-4 2 l-3.5 3.5 M3 -2 l2.8 -3.5 M3 2 l2.8 3.5", stroke: "#d2bd91", "stroke-width": 1.5, "stroke-linecap": "round" }, body);
  }

  // Migrating birds moving over sea and coastlines.
  for (let i = 0; i < 16; i++) {
    const x = 180 + rand() * 3730;
    const y = 140 + rand() * 1760;
    const g = add("g", { transform: "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ")" }, skyLayer);
    const flock = add("g", { class: "top-bird", style: "animation-delay:" + (-rand() * 8).toFixed(2) + "s" }, g);
    add("path", { d: "M-7 0 Q-3.5 -5 0 0 Q3.5 -5 7 0", fill: "none", stroke: "#e5edd6", "stroke-width": 2, "stroke-linecap": "round" }, flock);
    add("path", { d: "M8 7 Q10.5 3 13 7 Q15.5 3 18 7", fill: "none", stroke: "#cfd9be", "stroke-width": 1.6, "stroke-linecap": "round", opacity: 0.78 }, flock);
  }

  overlay.insertBefore(root, overlay.firstChild);

  // Synchronize wind and ocean currents with the game cycle.
  function setWind(dx, dy, strength = 1) {
    const el = document.documentElement;
    el.style.setProperty("--wind-x", (dx * 5.2 * strength).toFixed(2) + "px");
    el.style.setProperty("--wind-y", (dy * 3.4 * strength).toFixed(2) + "px");
    el.style.setProperty("--wave-x", (dx * 22 * strength).toFixed(1) + "px");
    el.style.setProperty("--wave-y", (dy * 14 * strength).toFixed(1) + "px");
    el.style.setProperty("--wind-skew", (dx * 6.5 * strength).toFixed(1) + "deg");
  }
  setWind(1, 0, 1);

  window.MeridianNature = {
    treeCount: forestLayer.children.length,
    herdCount: faunaLayer.children.length,
    birdCount: skyLayer.children.length,
    waveCount: waterLayer.querySelectorAll(".ocean-wave").length,
    whaleCount: waterLayer.querySelectorAll(".sea-whale").length,
    setWind
  };
})();