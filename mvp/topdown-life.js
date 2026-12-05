(() => {
  "use strict";
  const SVG_NS = "http://www.w3.org/2000/svg";
  const WIDTH = 4096, HEIGHT = 2048;
  const overlay = document.getElementById("mapOverlay");
  const nav = window.MeridianNavigation;
  if (!overlay || !nav || !Array.isArray(nav.landPolygons)) return;

  const polygons = nav.landPolygons.map(poly => Array.isArray(poly) ? poly : (poly && Array.isArray(poly.points) ? poly.points : []))
    .map(points => points.map(p => Array.isArray(p) ? {x:Number(p[0]),y:Number(p[1])} : {x:Number(p.x ?? p[0]),y:Number(p.y ?? p[1])}))
    .filter(points => points.length > 2 && points.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)))
    .map(points => ({points,minX:Math.min(...points.map(p=>p.x)),maxX:Math.max(...points.map(p=>p.x)),minY:Math.min(...points.map(p=>p.y)),maxY:Math.max(...points.map(p=>p.y))}));
  if (!polygons.length) return;

  const inside = (x,y,poly) => {
    let hit=false; const pts=poly.points;
    for(let i=0,j=pts.length-1;i<pts.length;j=i++){
      const a=pts[i],b=pts[j];
      if((a.y>y)!==(b.y>y) && x<((b.x-a.x)*(y-a.y))/(b.y-a.y)+a.x) hit=!hit;
    }
    return hit;
  };
  const isLand = (x,y) => typeof nav.isLandPoint==="function" ? nav.isLandPoint(x,y) :
    polygons.some(p=>x>=p.minX&&x<=p.maxX&&y>=p.minY&&y<=p.maxY&&inside(x,y,p));
  const safe = (x,y,margin,land) => {
    if(isLand(x,y)!==land) return false;
    for(let i=0;i<8;i++){const a=i*Math.PI/4;if(isLand(x+Math.cos(a)*margin,y+Math.sin(a)*margin)!==land)return false;}
    return true;
  };

  let seed=21021;
  const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const add=(tag,attrs,parent)=>{const n=document.createElementNS(SVG_NS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));parent.appendChild(n);return n;};

  document.getElementById("topdownNature")?.remove();
  document.getElementById("topdownNatureStyles")?.remove();

  const style=document.createElement("style");
  style.id="topdownNatureStyles";
  style.textContent=[
    "#topdownNature{pointer-events:none}",
    "#topdownNature .top-tree-crown{transform-box:fill-box;transform-origin:50% 72%;animation:natureCanopy 5.8s ease-in-out infinite alternate;will-change:transform}",
    "#topdownNature .top-animal{transform-box:fill-box;transform-origin:center;animation:natureGrazing 13s ease-in-out infinite alternate}",
    "#topdownNature .top-bird{animation:natureBirdGlide 10s ease-in-out infinite alternate}",
    "#topdownNature .ocean-wave{fill:none;stroke:#c2e8e4;stroke-width:2.2;stroke-linecap:round;opacity:.28;animation:natureRipple 5s ease-in-out infinite}",
    "#topdownNature .coast-surf{fill:none;stroke:#a6e2d9;stroke-width:15;stroke-linejoin:round;opacity:.075;filter:blur(5px)}",
    "#topdownNature .sea-whale{transform-box:fill-box;transform-origin:center;animation:natureWhaleDrift 18s ease-in-out infinite alternate}",
    "@keyframes natureCanopy{from{transform:translate(calc(var(--wind-x,0px)*-.12),calc(var(--wind-y,0px)*-.12)) skewX(calc(var(--wind-skew,0deg)*-.12)) scale(.99)}to{transform:translate(var(--wind-x,0px),var(--wind-y,0px)) skewX(var(--wind-skew,0deg)) scale(1.015)}}",
    "@keyframes natureGrazing{from{translate:-1.5px 0}to{translate:2px 1px}}",
    "@keyframes natureBirdGlide{from{translate:-8px 1px}to{translate:10px -4px}}",
    "@keyframes natureRipple{0%,100%{opacity:.12;transform:translate(0,0)}50%{opacity:.36;transform:translate(var(--wave-x,0px),var(--wave-y,0px))}}",
    "@keyframes natureWhaleDrift{from{translate:-2px 0}to{translate:3px 1px}}",
    "@media(prefers-reduced-motion:reduce){#topdownNature *,#topdownNature *:before{animation:none!important;transition:none!important}}"
  ].join("");
  document.head.appendChild(style);

  const root=add("g",{id:"topdownNature","aria-label":"پوشش گیاهی، امواج، باد و حیات‌وحش از نمای بالا"},overlay);
  const water=add("g",{id:"natureWater"},root),surf=add("g",{id:"natureSurf"},root);
  const forest=add("g",{id:"natureForest"},root),fauna=add("g",{id:"natureFauna"},root),sky=add("g",{id:"natureSky"},root);

  // Precompute deterministic, coastline-safe placement pools once at initialization.
  const landPool=[],waterPool=[],GRID=52;
  for(let y=44;y<HEIGHT-44;y+=GRID) for(let x=44;x<WIDTH-44;x+=GRID){
    const px=x+(rand()-.5)*18,py=y+(rand()-.5)*18;
    if(safe(px,py,24,true))landPool.push({x:px,y:py});
    else if(safe(px,py,38,false))waterPool.push({x:px,y:py});
  }
  const take=(pool,used,minDistance=0)=>{
    if(!pool.length)return null;
    for(let tries=0;tries<18;tries++){
      const p=pool[Math.floor(rand()*pool.length)];
      if(!used.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<minDistance)){used.push(p);return p;}
    }
    const p=pool[Math.floor(rand()*pool.length)];used.push(p);return p;
  };

  for(const poly of polygons){
    const d="M"+poly.points.map(p=>p.x.toFixed(1)+" "+p.y.toFixed(1)).join(" L")+" Z";
    add("path",{d,class:"coast-surf"},surf);
  }

  const usedWater=[],usedLand=[];
  for(let i=0;i<58;i++){
    const p=take(waterPool,usedWater,74);if(!p)break;
    const len=13+rand()*18,g=add("g",{transform:"translate("+p.x.toFixed(1)+" "+p.y.toFixed(1)+")"},water);
    const wave=add("path",{d:"M"+(-len).toFixed(1)+" 0 Q0 "+(-len*.25).toFixed(1)+" "+len.toFixed(1)+" 0",class:"ocean-wave"},g);
    wave.style.animationDelay=(-rand()*6).toFixed(2)+"s";
    wave.style.animationDuration=(4.2+rand()*3).toFixed(2)+"s";
  }

  for(let i=0;i<6;i++){
    const p=take(waterPool,usedWater,150);if(!p)break;
    const g=add("g",{transform:"translate("+p.x.toFixed(1)+" "+p.y.toFixed(1)+")"},water);
    const mover=add("g",{class:"sea-whale",style:"animation-delay:"+(-rand()*10).toFixed(2)+"s"},g);
    const body=add("g",{transform:"rotate("+Math.round(rand()*360)+")"},mover);
    add("ellipse",{cx:0,cy:0,rx:10,ry:4,fill:"#1f5a6d",stroke:"#7fd1d8","stroke-width":1,opacity:.72},body);
    add("path",{d:"M-9 0 L-16 -4 L-14 0 L-16 4 Z",fill:"#286f82",opacity:.78},body);
    add("path",{d:"M-5 -5 Q2 -7 8 -4 M-5 5 Q2 7 8 4",fill:"none",stroke:"#a8e6e2","stroke-width":.8,opacity:.42},body);
  }

  const palette=["#2d5e41","#3e7048","#4e7f4e","#28523d","#527b4c"];
  for(let i=0;i<230;i++){
    const p=take(landPool,usedLand,24);if(!p)break;
    const r=4.2+rand()*4.1,g=add("g",{transform:"translate("+p.x.toFixed(1)+" "+p.y.toFixed(1)+")"},forest);
    add("ellipse",{cx:1.2,cy:r*.72,rx:r*.9,ry:r*.48,fill:"#061b16",opacity:.2},g);
    const crown=add("g",{class:"top-tree-crown"},g);
    crown.style.animationDelay=(-rand()*5).toFixed(2)+"s";
    crown.style.animationDuration=(4.6+rand()*2.8).toFixed(2)+"s";
    add("circle",{cx:0,cy:0,r:r.toFixed(1),fill:palette[Math.floor(rand()*palette.length)],stroke:"#90b072","stroke-width":.75,opacity:.91},crown);
    add("circle",{cx:(-r*.23).toFixed(1),cy:(-r*.23).toFixed(1),r:(r*.4).toFixed(1),fill:"#95b976",opacity:.52},crown);
  }

  for(let i=0;i<24;i++){
    const p=take(landPool,usedLand,110);if(!p)break;
    const g=add("g",{transform:"translate("+p.x.toFixed(1)+" "+p.y.toFixed(1)+") rotate("+Math.round(rand()*360)+")"},fauna);
    const animal=add("g",{class:"top-animal",style:"animation-delay:"+(-rand()*12).toFixed(2)+"s"},g);
    add("ellipse",{cx:0,cy:0,rx:5.7,ry:3.3,fill:"#bd9c68",stroke:"#463c2b","stroke-width":.85},animal);
    add("circle",{cx:5.2,cy:-.1,r:1.8,fill:"#d8bc8a"},animal);
    add("path",{d:"M-3 -1.5 l-2.5 -2.5 M-3 1.5 l-2.5 2.5 M2 -1.5 l2 -2.5 M2 1.5 l2 2.5",stroke:"#d2bd91","stroke-width":1,"stroke-linecap":"round"},animal);
  }

  // Bird flocks can pass over either land or sea.
  for(let i=0;i<12;i++){
    const x=120+rand()*(WIDTH-240),y=100+rand()*(HEIGHT-200);
    const g=add("g",{transform:"translate("+x.toFixed(1)+" "+y.toFixed(1)+")"},sky);
    const flock=add("g",{class:"top-bird",style:"animation-delay:"+(-rand()*9).toFixed(2)+"s"},g);
    add("path",{d:"M-5 0 Q-2.5 -4 0 0 Q2.5 -4 5 0",fill:"none",stroke:"#e5edd6","stroke-width":1.5,"stroke-linecap":"round"},flock);
    add("path",{d:"M7 5 Q9 2 11 5 Q13 2 15 5",fill:"none",stroke:"#cfd9be","stroke-width":1.2,"stroke-linecap":"round",opacity:.72},flock);
  }

  overlay.insertBefore(root,overlay.firstChild);

  function setWind(dx,dy,strength=1){
    const x=Number.isFinite(Number(dx))?Number(dx):0,y=Number.isFinite(Number(dy))?Number(dy):0;
    const power=Math.max(0,Math.min(1.8,Number(strength)||0)),s=document.documentElement.style;
    s.setProperty("--wind-x",(x*4.2*power).toFixed(2)+"px");
    s.setProperty("--wind-y",(y*2.8*power).toFixed(2)+"px");
    s.setProperty("--wave-x",(x*12*power).toFixed(1)+"px");
    s.setProperty("--wave-y",(y*8*power).toFixed(1)+"px");
    s.setProperty("--wind-skew",(x*4.5*power).toFixed(1)+"deg");
  }
  const onCurrents=e=>{
    const d=e&&e.detail?e.detail:{};
    if(Number.isFinite(Number(d.dx))&&Number.isFinite(Number(d.dy)))setWind(d.dx,d.dy,d.strength??1);
  };
  window.addEventListener("meridian:currents",onCurrents);
  setWind(.7,.25,.65);

  window.MeridianNature={
    treeCount:forest.children.length,herdCount:fauna.children.length,birdCount:sky.children.length,
    waveCount:water.querySelectorAll(".ocean-wave").length,whaleCount:water.querySelectorAll(".sea-whale").length,
    landCandidateCount:landPool.length,waterCandidateCount:waterPool.length,setWind,
    destroy(){window.removeEventListener("meridian:currents",onCurrents);root.remove();style.remove();}
  };
})();