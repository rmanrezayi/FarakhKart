(() => {
  "use strict";
  const svgNS = "http://www.w3.org/2000/svg";
  const overlay = document.getElementById("mapOverlay");
  const nav = window.MeridianNavigation;
  if (!overlay || !nav || !Array.isArray(nav.landPolygons)) return;

  const polygons = nav.landPolygons
    .map(poly => (Array.isArray(poly) ? poly : (poly && Array.isArray(poly.points) ? poly.points : [])))
    .map(pts => pts.map(p => Array.isArray(p) ? { x: +p[0], y: +p[1] } : { x: +(p.x ?? p[0]), y: +(p.y ?? p[1]) }))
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
  const isSafeLand = (x, y, m = 22) =>
    isLand(x, y) && isLand(x + m, y) && isLand(x - m, y) && isLand(x, y + m) && isLand(x, y - m);
  const isSafeWater = (x, y, m = 34) =>
    !isLand(x, y) && !isLand(x + m, y) && !isLand(x - m, y) && !isLand(x, y + m) && !isLand(x, y - m);

  let seed = 42719;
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
  root.style.pointerEvents = "none";

  // Grouping static/phase-synced elements into very few GPU layers eliminates lag & pixel jitter!
  const waveGroupA = add("g", { class: "wave-phase-a" }, root);
  const waveGroupB = add("g", { class: "wave-phase-b" }, root);
  const surfGroup = add("g", { class: "coast-surf-group" }, root);
  const whaleLayer = add("g", { id: "natureWhales" }, root);
  const treeShadowGroup = add("g", { id: "treeShadows", opacity: "0.22" }, root);
  const treeCanopyA = add("g", { class: "wind-phase-a" }, root);
  const treeCanopyB = add("g", { class: "wind-phase-b" }, root);
  const treeCanopyC = add("g", { class: "wind-phase-c" }, root);
  const herdLayer = add("g", { id: "natureHerds" }, root);
  const birdLayer = add("g", { id: "natureBirds" }, root);

  // 1. Top-down shoreline surf (single animated group)
  for (const poly of polygons) {
    const d = "M" + poly.map(p => `${p.x.toFixed(0)} ${p.y.toFixed(0)}`).join(" L") + " Z";
    add("path", { d, class: "coast-surf" }, surfGroup);
  }

  // 2. Top-down ocean waves (open water only, grouped in 2 smooth GPU layers)
  const sampleWater = (margin = 38) => {
    for (let k = 0; k < 150; k++) {
      const x = 80 + rand() * 3936;
      const y = 80 + rand() * 1888;
      if (isSafeWater(x, y, margin)) return { x, y };
    }
    return null;
  };

  for (let i = 0; i < 48; i++) {
    const p = sampleWater(40);
    if (!p) break;
    const len = 18 + rand() * 22;
    const target = i % 2 === 0 ? waveGroupA : waveGroupB;
    add("path", {
      d: `M${(p.x - len).toFixed(1)} ${p.y.toFixed(1)} Q${p.x.toFixed(1)} ${(p.y - len * 0.25).toFixed(1)} ${(p.x + len).toFixed(1)} ${p.y.toFixed(1)}`,
      class: "ocean-wave"
    }, target);
  }

  // 3. 100% Top-Down Trees (multi-lobe overhead canopy only, ZERO trunks or side-view shapes)
  const sampleLand = (margin = 26) => {
    for (let k = 0; k < 150; k++) {
      const x = 100 + rand() * 3896;
      const y = 90 + rand() * 1868;
      if (isSafeLand(x, y, margin)) return { x, y };
    }
    return null;
  };

  const treeGroups = [treeCanopyA, treeCanopyB, treeCanopyC];
  const greens = ["#2b5a3f", "#386b46", "#467a4d", "#2e6347"];

  for (let i = 0; i < 150; i++) {
    const p = sampleLand(26);
    if (!p) break;
    const r = 7 + rand() * 7;
    const target = treeGroups[i % 3];
    const col = greens[i % greens.length];
    // Ground shadow stays fixed on land
    add("circle", { cx: (p.x + 2.5).toFixed(1), cy: (p.y + 3).toFixed(1), r: (r * 0.95).toFixed(1), fill: "#071a14" }, treeShadowGroup);
    // Overhead foliage cluster (pure top-down circles, smooth GPU translate3d sway)
    add("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: r.toFixed(1), fill: col, stroke: "#8aa86f", "stroke-width": 1.1 }, target);
    add("circle", { cx: (p.x - r * 0.28).toFixed(1), cy: (p.y - r * 0.26).toFixed(1), r: (r * 0.5).toFixed(1), fill: "#7fa868", opacity: "0.62" }, target);
  }

  // 4. Live 100% Top-Down Wildlife (gliding smoothly via throttled rAF, pauses during pan/zoom!)
  const whales = [];
  for (let i = 0; i < 7; i++) {
    const p = sampleWater(70);
    if (!p) break;
    const g = add("g", { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` }, whaleLayer);
    // Strict overhead whale silhouette: streamlined back, two side pectoral fins, horizontal tail fluke, V-wake
    add("path", { d: "M-6 -10 Q4 -15 16 -8 M-6 10 Q4 15 16 8", fill: "none", stroke: "#9be3e8", "stroke-width": 1.3, opacity: "0.38" }, g);
    add("path", { d: "M16 0 C11 -6 2 -7 -9 -3 L-20 -7 L-17 0 L-20 7 L-9 3 C2 7 11 6 16 0 Z", fill: "#1b586e", stroke: "#7fd1d8", "stroke-width": 1.1, opacity: "0.78" }, g);
    add("path", { d: "M5 -5 L1 -13 L-2 -5 M5 5 L1 13 L-2 5", fill: "#1b586e", opacity: "0.72" }, g);
    whales.push({ el: g, x: p.x, y: p.y, vx: (rand() - 0.5) * 14, vy: (rand() - 0.5) * 10, speed: 12 + rand() * 8 });
  }

  const herds = [];
  for (let i = 0; i < 12; i++) {
    const p = sampleLand(36);
    if (!p) break;
    const g = add("g", { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` }, herdLayer);
    // Strict top-down herd of 2 tiny animals (oval back + head seen from directly above, zero side-profile legs)
    add("ellipse", { cx: 0, cy: 0, rx: 6.5, ry: 3.4, fill: "#b8955e", stroke: "#4a3c25", "stroke-width": 1 }, g);
    add("circle", { cx: 6.5, cy: 0, r: 2.1, fill: "#d9bc86" }, g);
    add("ellipse", { cx: -7, cy: 6, rx: 5, ry: 2.7, fill: "#a88652", stroke: "#4a3c25", "stroke-width": 0.9 }, g);
    add("circle", { cx: -2, cy: 6, r: 1.7, fill: "#d2b47c" }, g);
    const ang = rand() * Math.PI * 2;
    herds.push({ el: g, x: p.x, y: p.y, ang, speed: 6 + rand() * 4, turnTimer: 2 + rand() * 4 });
  }

  const birds = [];
  for (let i = 0; i < 9; i++) {
    const x = 150 + rand() * 3796;
    const y = 120 + rand() * 1808;
    const g = add("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, birdLayer);
    // Top-down soaring seabirds (swept wings from straight above + soft offset shadow)
    add("path", { d: "M-8 10 Q-2 5 0 11 Q2 5 8 10", fill: "none", stroke: "#031018", "stroke-width": 1.8, opacity: "0.24" }, g);
    add("path", { d: "M-8 0 Q-2 -6 0 1 Q2 -6 8 0", fill: "none", stroke: "#edf4df", "stroke-width": 2.1, "stroke-linecap": "round" }, g);
    add("path", { d: "M9 8 Q13 4 15 9 Q17 4 21 8", fill: "none", stroke: "#d7e2c8", "stroke-width": 1.6, "stroke-linecap": "round", opacity: "0.8" }, g);
    const ang = rand() * Math.PI * 2;
    birds.push({ el: g, x, y, ang, speed: 24 + rand() * 14 });
  }

  overlay.insertBefore(root, overlay.firstChild);

  let wind = { dx: 1, dy: 0 };
  let pausedForCamera = false;

  function setWind(dx, dy, strength = 1) {
    wind = { dx, dy };
    const el = document.documentElement;
    // Pure translate3d values (no skewX -> zero pixelated jitter!)
    el.style.setProperty("--wind-x", (dx * 4.2 * strength).toFixed(2) + "px");
    el.style.setProperty("--wind-y", (dy * 2.8 * strength).toFixed(2) + "px");
    el.style.setProperty("--wave-x", (dx * 26 * strength).toFixed(1) + "px");
    el.style.setProperty("--wave-y", (dy * 16 * strength).toFixed(1) + "px");
  }

  setWind(1, 0, 1);

  let lastT = performance.now();
  function animateWildlife(now) {
    const dt = Math.min(0.1, (now - lastT) / 1000);
    if (dt >= 0.05 && !pausedForCamera && !document.hidden) {
      lastT = now;
      // Whales drift gently with active ocean current, turning smoothly away from land
      for (const w of whales) {
        w.vx = w.vx * 0.92 + wind.dx * w.speed * 0.08;
        w.vy = w.vy * 0.92 + wind.dy * w.speed * 0.08;
        let nx = w.x + w.vx * dt;
        let ny = w.y + w.vy * dt;
        if (nx < 70 || nx > 4026 || ny < 70 || ny > 1978 || !isSafeWater(nx, ny, 48)) {
          w.vx = -w.vx + (rand() - 0.5) * 10;
          w.vy = -w.vy + (rand() - 0.5) * 10;
        } else {
          w.x = nx; w.y = ny;
        }
        const deg = Math.atan2(w.vy, w.vx) * 180 / Math.PI;
        w.el.setAttribute("transform", `translate(${w.x.toFixed(1)} ${w.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      }

      // Land herds graze safely inside continent polygons
      for (const h of herds) {
        h.turnTimer -= dt;
        if (h.turnTimer <= 0) {
          h.ang += (rand() - 0.5) * 1.4;
          h.turnTimer = 2.5 + rand() * 4;
        }
        const nx = h.x + Math.cos(h.ang) * h.speed * dt;
        const ny = h.y + Math.sin(h.ang) * h.speed * dt;
        if (isSafeLand(nx, ny, 30)) {
          h.x = nx; h.y = ny;
        } else {
          h.ang += Math.PI * (0.75 + rand() * 0.5);
        }
        const deg = h.ang * 180 / Math.PI;
        h.el.setAttribute("transform", `translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      }

      // Top-down seabirds glide smoothly across the map
      for (const b of birds) {
        const vx = Math.cos(b.ang) * b.speed + wind.dx * 8;
        const vy = Math.sin(b.ang) * b.speed + wind.dy * 8;
        b.x += vx * dt;
        b.y += vy * dt;
        if (b.x < 40) b.x = 4050;
        if (b.x > 4056) b.x = 46;
        if (b.y < 40) b.y = 2000;
        if (b.y > 2008) b.y = 46;
        const deg = Math.atan2(vy, vx) * 180 / Math.PI + 90;
        b.el.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      }
    }
    requestAnimationFrame(animateWildlife);
  }
  requestAnimationFrame(animateWildlife);

  window.MeridianNature = {
    setWind,
    setCameraBusy(busy) { pausedForCamera = Boolean(busy); }
  };
})();