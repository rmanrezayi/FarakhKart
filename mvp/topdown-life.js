(() => {
  "use strict";
  const svgNS = "http://www.w3.org/2000/svg";
  const overlay = document.getElementById("mapOverlay");
  const WORLD = window.MERIDIAN_WORLD;
  const nav = window.MeridianNavigation;
  if (!overlay || !WORLD || !nav) return;

  const W = WORLD.width, H = WORLD.height;
  const grid = WORLD.biomeGrid; // 0=water, 1=plains, 2=forest, 3=desert, 4=mountain, 5=frost

  function biomeAt(x, y) {
    const gx = Math.max(0, Math.min(grid.w - 1, Math.floor((x / W) * grid.w)));
    const gy = Math.max(0, Math.min(grid.h - 1, Math.floor((y / H) * grid.h)));
    return grid.cells[gy][gx];
  }

  const isSafeWater = (x, y, m = 34) =>
    !nav.isLandPoint(x, y) && !nav.isLandPoint(x + m, y) && !nav.isLandPoint(x - m, y) &&
    !nav.isLandPoint(x, y + m) && !nav.isLandPoint(x, y - m);

  const isSafeLand = (x, y, m = 22) =>
    nav.isLandPoint(x, y) && nav.isLandPoint(x + m, y) && nav.isLandPoint(x - m, y) &&
    nav.isLandPoint(x, y + m) && nav.isLandPoint(x, y - m);

  let seed = 88421;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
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

  const waveGroupA = add("g", { class: "wave-phase-a" }, root);
  const waveGroupB = add("g", { class: "wave-phase-b" }, root);
  const surfGroup = add("g", { class: "coast-surf-group" }, root);
  const seaLifeLayer = add("g", { id: "natureSeaLife" }, root);
  const treeShadowGroup = add("g", { opacity: "0.24" }, root);
  const treeCanopyA = add("g", { class: "wind-phase-a" }, root);
  const treeCanopyB = add("g", { class: "wind-phase-b" }, root);
  const treeCanopyC = add("g", { class: "wind-phase-c" }, root);
  const landLifeLayer = add("g", { id: "natureLandLife" }, root);
  const skyLifeLayer = add("g", { id: "natureSkyLife" }, root);
  const mythicLayer = add("g", { id: "natureMythics" }, root);
  mythicLayer.style.pointerEvents = "auto";

  // 1. Shoreline foam surf
  for (const poly of WORLD.landPolygons) {
    const d = "M" + poly.points.map(p => `${p[0]} ${p[1]}`).join(" L") + " Z";
    add("path", { d, class: "coast-surf" }, surfGroup);
  }

  // 2. Top-down ocean waves (grouped in 2 smooth GPU layers -> zero lag)
  const sampleBiome = (targetBiomes, margin = 26, waterCheck = false) => {
    for (let k = 0; k < 220; k++) {
      const x = 60 + rand() * (W - 120);
      const y = 60 + rand() * (H - 120);
      const b = biomeAt(x, y);
      if (!targetBiomes.includes(b)) continue;
      if (waterCheck ? isSafeWater(x, y, margin) : isSafeLand(x, y, margin)) return { x, y, b };
    }
    return null;
  };

  for (let i = 0; i < 64; i++) {
    const p = sampleBiome([0], 36, true);
    if (!p) break;
    const len = 18 + rand() * 24;
    add("path", {
      d: `M${(p.x - len).toFixed(1)} ${p.y.toFixed(1)} Q${p.x.toFixed(1)} ${(p.y - len * 0.26).toFixed(1)} ${(p.x + len).toFixed(1)} ${p.y.toFixed(1)}`,
      class: "ocean-wave"
    }, i % 2 === 0 ? waveGroupA : waveGroupB);
  }

  // 3. Biome-Matched Top-Down Trees (ONLY in forest/jungle & frost boreal taiga — ZERO trees in desert or water!)
  const canopyGroups = [treeCanopyA, treeCanopyB, treeCanopyC];
  const forestCols = ["#1f4f32", "#2b633c", "#397343", "#255939"];
  const pineCols = ["#244d47", "#2e5e56", "#1e423e"];
  for (let i = 0; i < 210; i++) {
    const p = sampleBiome([2, 5], 22, false);
    if (!p) break;
    const isPine = p.b === 5;
    const r = (isPine ? 6 : 7.5) + rand() * 6.5;
    const grp = canopyGroups[i % 3];
    const col = isPine ? pineCols[i % pineCols.length] : forestCols[i % forestCols.length];
    add("circle", { cx: (p.x + 2.5).toFixed(1), cy: (p.y + 3).toFixed(1), r: (r * 0.92).toFixed(1), fill: "#05140e" }, treeShadowGroup);
    if (isPine) {
      // Overhead conifer star/circle with snow-dusted center
      add("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: r.toFixed(1), fill: col, stroke: "#6c9188", "stroke-width": 1 }, grp);
      add("circle", { cx: (p.x - 1).toFixed(1), cy: (p.y - 1).toFixed(1), r: (r * 0.42).toFixed(1), fill: "#d7e6ea", opacity: "0.55" }, grp);
    } else {
      // Overhead lush broad-leaf canopy
      add("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: r.toFixed(1), fill: col, stroke: "#6f9c60", "stroke-width": 1 }, grp);
      add("circle", { cx: (p.x - r * 0.25).toFixed(1), cy: (p.y - r * 0.25).toFixed(1), r: (r * 0.48).toFixed(1), fill: "#74a862", opacity: "0.58" }, grp);
    }
  }

  // 4. Rich Top-Down Sea Wildlife (Whales, Manta Rays, Sea Turtles)
  const seaCreatures = [];
  for (let i = 0; i < 7; i++) {
    const p = sampleBiome([0], 62, true);
    if (!p) break;
    const g = add("g", { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` }, seaLifeLayer);
    g.innerHTML = `<path d="M-8 -11 Q4 -16 17 -8 M-8 11 Q4 16 17 8" fill="none" stroke="#9be3e8" stroke-width="1.3" opacity="0.38"/><path d="M18 0 C12 -6.5 2 -7.5 -10 -3.5 L-22 -8 L-18 0 L-22 8 L-10 3.5 C2 7.5 12 6.5 18 0 Z" fill="#18546b" stroke="#85d7de" stroke-width="1.1" opacity="0.82"/><path d="M6 -5 L1 -14 L-2 -5 M6 5 L1 14 L-2 5" fill="#18546b" opacity="0.76"/>`;
    seaCreatures.push({ el: g, x: p.x, y: p.y, vx: (rand() - 0.5) * 16, vy: (rand() - 0.5) * 12, speed: 15 + rand() * 7 });
  }
  for (let i = 0; i < 7; i++) {
    const p = sampleBiome([0], 45, true);
    if (!p) break;
    const g = add("g", { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` }, seaLifeLayer);
    // Top-down manta ray / turtle silhouette
    if (i % 2 === 0) {
      g.innerHTML = `<path d="M9 0 L0 -12 L-5 -2 L-16 0 L-5 2 L0 12 Z" fill="#236b82" stroke="#9ce6ec" stroke-width="0.9" opacity="0.72"/>`;
    } else {
      g.innerHTML = `<ellipse cx="0" cy="0" rx="6.5" ry="5" fill="#2b6e56" stroke="#87c9a6" stroke-width="1" opacity="0.82"/><circle cx="7.5" cy="0" r="2.2" fill="#4f997c"/><path d="M3 -4 L5 -9 M3 4 L5 9 M-4 -3 L-7 -6 M-4 3 L-7 6" stroke="#4f997c" stroke-width="1.6" stroke-linecap="round"/>`;
    }
    seaCreatures.push({ el: g, x: p.x, y: p.y, vx: (rand() - 0.5) * 20, vy: (rand() - 0.5) * 16, speed: 20 + rand() * 8 });
  }

  // 5. Biome-Matched Top-Down Land Animals (Forest Deer, Desert Camels, Frost Wolves, Steppe Horses)
  const landHerds = [];
  const herdSpecs = [
    { biomes: [2], count: 7, col: "#b58b52", head: "#d9b77c", speed: 7 },  // Forest deer
    { biomes: [3], count: 6, col: "#c99f62", head: "#e6c993", speed: 6 },  // Desert camels
    { biomes: [5], count: 4, col: "#cfd9df", head: "#eef5f8", speed: 9 },  // Frost white wolves
    { biomes: [1], count: 6, col: "#8a5a36", head: "#b57d50", speed: 10 }, // Steppe wild horses
  ];
  for (const spec of herdSpecs) {
    for (let i = 0; i < spec.count; i++) {
      const p = sampleBiome(spec.biomes, 30, false);
      if (!p) break;
      const g = add("g", { transform: `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})` }, landLifeLayer);
      g.innerHTML = `<ellipse cx="0" cy="0" rx="6.2" ry="3.2" fill="${spec.col}" stroke="#332617" stroke-width="0.9"/><circle cx="6.2" cy="0" r="2.1" fill="${spec.head}"/><ellipse cx="-6.5" cy="5.5" rx="5" ry="2.6" fill="${spec.col}" stroke="#332617" stroke-width="0.8"/><circle cx="-1.5" cy="5.5" r="1.7" fill="${spec.head}"/>`;
      landHerds.push({ el: g, x: p.x, y: p.y, ang: rand() * Math.PI * 2, speed: spec.speed, turn: 2 + rand() * 4, biomes: spec.biomes });
    }
  }

  // 6. Top-Down Birds & Mountain Eagles
  const birds = [];
  for (let i = 0; i < 12; i++) {
    const isEagle = i < 4;
    const x = 140 + rand() * (W - 280), y = 120 + rand() * (H - 240);
    const g = add("g", { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})` }, skyLifeLayer);
    if (isEagle) {
      g.innerHTML = `<path d="M-13 12 Q-4 5 0 13 Q4 5 13 12" fill="none" stroke="#041018" stroke-width="2.4" opacity="0.24"/><path d="M-13 0 Q-5 -7 0 2 Q5 -7 13 0" fill="none" stroke="#d9a55b" stroke-width="2.6" stroke-linecap="round"/><circle cx="0" cy="-1" r="2.2" fill="#f7e3bd"/>`;
    } else {
      g.innerHTML = `<path d="M-7 9 Q-2 4 0 10 Q2 4 7 9" fill="none" stroke="#041018" stroke-width="1.6" opacity="0.22"/><path d="M-7 0 Q-2 -5 0 1 Q2 -5 7 0" fill="none" stroke="#f0f6e4" stroke-width="2" stroke-linecap="round"/><path d="M8 7 Q12 3 14 8 Q16 3 20 7" fill="none" stroke="#d5e2c6" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>`;
    }
    birds.push({ el: g, x, y, ang: rand() * Math.PI * 2, speed: isEagle ? 30 : (22 + rand() * 12) });
  }

  // 7. Four RARE MYTHICAL CREATURES (Top-Down, Huntable for Special Achievements!)
  const MYTHIC_DEFS = [
    {
      id: "simurgh", name: "سیمرغ زرین", title: "شکارچی سیمرغ", reward: 260, domain: "air",
      x: 1120, y: 420, homeX: 1120, homeY: 420, radius: 340, speed: 36,
      svg: `<circle r="32" fill="rgba(253,224,71,0.14)" stroke="rgba(253,224,71,0.65)" stroke-width="2" stroke-dasharray="8 6"/><path d="M0 -18 C10 -12 24 -2 30 6 C18 4 10 8 0 18 C-10 8 -18 4 -30 6 C-24 -2 -10 -12 0 -18 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/><path d="M0 -12 L6 4 L0 26 L-6 4 Z" fill="#ef4444" stroke="#fde047" stroke-width="1.2"/>`
    },
    {
      id: "leviathan", name: "لویاتان اعماق", title: "فاتح لویاتان", reward: 300, domain: "sea",
      x: 2020, y: 1380, homeX: 2020, homeY: 1380, radius: 290, speed: 24,
      svg: `<circle r="34" fill="rgba(168,85,247,0.14)" stroke="rgba(192,132,252,0.72)" stroke-width="2" stroke-dasharray="10 6"/><path d="M28 0 C18 -11 2 -11 -12 -5 C-22 -2 -28 -9 -34 -4 C-26 3 -22 10 -12 5 C2 11 18 11 28 0 Z" fill="#4c1d95" stroke="#c084fc" stroke-width="2"/><circle cx="17" cy="-3" r="2.2" fill="#f87171"/><circle cx="17" cy="3" r="2.2" fill="#f87171"/>`
    },
    {
      id: "jade_wyrm", name: "اژدهای یشم", title: "اژدهاکش خاور", reward: 320, domain: "air",
      x: 3760, y: 650, homeX: 3760, homeY: 650, radius: 260, speed: 34,
      svg: `<circle r="33" fill="rgba(52,211,153,0.14)" stroke="rgba(110,231,183,0.72)" stroke-width="2" stroke-dasharray="8 6"/><path d="M24 0 L4 -22 L-4 -6 L-28 -3 L-20 0 L-28 3 L-4 6 L4 22 Z" fill="#059669" stroke="#a7f3d0" stroke-width="2"/><circle cx="15" cy="0" r="3" fill="#fef08a"/>`
    },
    {
      id: "crystal_stag", name: "گوزن بلورین", title: "نگهبان بیشه بلورین", reward: 240, domain: "land",
      x: 700, y: 680, homeX: 700, homeY: 680, radius: 180, speed: 15,
      svg: `<circle r="28" fill="rgba(108,229,232,0.16)" stroke="rgba(125,211,252,0.75)" stroke-width="2" stroke-dasharray="6 5"/><ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#67e8f9" stroke="#ffffff" stroke-width="1.8"/><circle cx="12" cy="0" r="4.2" fill="#e0f2fe"/><path d="M13 -3 L21 -11 M16 -7 L18 -13 M13 3 L21 11 M16 7 L18 13" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>`
    }
  ];

  const mythics = MYTHIC_DEFS.map(def => {
    const g = add("g", { class: "mythic-creature", "data-mythic": def.id, transform: `translate(${def.x} ${def.y})`, style: "cursor:pointer" }, mythicLayer);
    g.innerHTML = def.svg + `<text y="-38" text-anchor="middle" fill="#fef08a" stroke="#061724" stroke-width="6" paint-order="stroke" font-size="22" font-weight="800">✨ ${def.name}</text>`;
    return { ...def, el: g, ang: rand() * Math.PI * 2, alive: true };
  });

  overlay.insertBefore(root, overlay.firstChild);

  let wind = { dx: 1, dy: 0 };
  function setWind(dx, dy, strength = 1) {
    wind = { dx, dy };
    const el = document.documentElement;
    el.style.setProperty("--wind-x", (dx * 4.0 * strength).toFixed(2) + "px");
    el.style.setProperty("--wind-y", (dy * 2.6 * strength).toFixed(2) + "px");
    el.style.setProperty("--wave-x", (dx * 26 * strength).toFixed(1) + "px");
    el.style.setProperty("--wave-y", (dy * 16 * strength).toFixed(1) + "px");
  }
  setWind(1, 0, 1);

  // Continuous smooth animation loop — NEVER pauses during zoom in / zoom out or panning!
  let lastT = performance.now();
  function tick(now) {
    const dt = Math.min(0.08, (now - lastT) / 1000);
    if (dt >= 0.033 && !document.hidden) {
      lastT = now;

      for (const w of seaCreatures) {
        w.vx = w.vx * 0.93 + wind.dx * w.speed * 0.07;
        w.vy = w.vy * 0.93 + wind.dy * w.speed * 0.07;
        const nx = w.x + w.vx * dt, ny = w.y + w.vy * dt;
        if (nx < 60 || nx > W - 60 || ny < 60 || ny > H - 60 || !isSafeWater(nx, ny, 44)) {
          w.vx = -w.vx + (rand() - 0.5) * 14;
          w.vy = -w.vy + (rand() - 0.5) * 14;
        } else {
          w.x = nx; w.y = ny;
        }
        const deg = Math.atan2(w.vy, w.vx) * 180 / Math.PI;
        w.el.setAttribute("transform", `translate(${w.x.toFixed(1)} ${w.y.toFixed(1)}) rotate(${deg.toFixed(1)})`);
      }

      for (const h of landHerds) {
        h.turn -= dt;
        if (h.turn <= 0) { h.ang += (rand() - 0.5) * 1.4; h.turn = 2.5 + rand() * 4; }
        const nx = h.x + Math.cos(h.ang) * h.speed * dt;
        const ny = h.y + Math.sin(h.ang) * h.speed * dt;
        if (isSafeLand(nx, ny, 24)) { h.x = nx; h.y = ny; }
        else h.ang += Math.PI * (0.75 + rand() * 0.5);
        h.el.setAttribute("transform", `translate(${h.x.toFixed(1)} ${h.y.toFixed(1)}) rotate(${(h.ang * 180 / Math.PI).toFixed(1)})`);
      }

      for (const b of birds) {
        const vx = Math.cos(b.ang) * b.speed + wind.dx * 8;
        const vy = Math.sin(b.ang) * b.speed + wind.dy * 8;
        b.x += vx * dt; b.y += vy * dt;
        if (b.x < 40) b.x = W - 45; else if (b.x > W - 40) b.x = 45;
        if (b.y < 40) b.y = H - 45; else if (b.y > H - 40) b.y = 45;
        b.el.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${(Math.atan2(vy, vx) * 180 / Math.PI + 90).toFixed(1)})`);
      }

      for (const m of mythics) {
        if (!m.alive) continue;
        m.ang += dt * (m.domain === "air" ? 0.35 : 0.22);
        const tx = m.homeX + Math.cos(m.ang) * m.radius * 0.7;
        const ty = m.homeY + Math.sin(m.ang * 1.3) * m.radius * 0.5;
        const dx = tx - m.x, dy = ty - m.y;
        const d = Math.hypot(dx, dy) || 1;
        const nx = m.x + (dx / d) * m.speed * dt;
        const ny = m.y + (dy / d) * m.speed * dt;
        const ok = m.domain === "air" || (m.domain === "sea" ? isSafeWater(nx, ny, 38) : isSafeLand(nx, ny, 22));
        if (ok) { m.x = nx; m.y = ny; }
        else { m.ang += 1.2; }
        const deg = Math.atan2(dy, dx) * 180 / Math.PI;
        m.el.setAttribute("transform", `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`);
        const shape = m.el.children[1];
        if (shape) shape.setAttribute("transform", `rotate(${deg.toFixed(1)})`);
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  window.MeridianNature = {
    setWind,
    mythics,
    markMythicHunted(id) {
      const m = mythics.find(x => x.id === id);
      if (m) { m.alive = false; m.el.style.display = "none"; }
    },
    resetMythics() {
      for (const m of mythics) { m.alive = true; m.el.style.display = ""; }
    }
  };
})();
