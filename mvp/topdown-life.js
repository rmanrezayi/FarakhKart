(() => {
  "use strict";
  const svgNS="http://www.w3.org/2000/svg";
  const overlay=document.getElementById("mapOverlay");
  const nav=window.MeridianNavigation;
  if(!overlay||!nav||!Array.isArray(nav.landPolygons))return;
  const group=document.createElementNS(svgNS,"g");
  group.setAttribute("id","topdownNature");
  group.setAttribute("aria-label","پوشش گیاهی و حیات‌وحش از نمای بالا");
  const polygons=nav.landPolygons.map(poly=>poly.map(p=>Array.isArray(p)?{x:+p[0],y:+p[1]}:{x:+(p.x??p[0]),y:+(p.y??p[1])})).filter(p=>p.length>2);
  const inside=(x,y,p)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(((a.y>y)!==(b.y>y))&&(x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x))hit=!hit}return hit};
  let seed=21021;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  const add=(tag,attrs,parent=group)=>{const n=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));parent.appendChild(n);return n};
  const landPoint=()=>{for(let k=0;k<120;k++){const x=90+rand()*3910,y=70+rand()*1900;if(polygons.some(p=>inside(x,y,p)))return{x,y}}return null};
  // Compact canopy symbols: each tree is only a few map-units wide, never a city-scale object.
  for(let i=0;i<330;i++){const p=landPoint();if(!p)break;const r=5+rand()*6,g=add("g",{transform:"translate("+p.x+" "+p.y+")",class:"top-tree"});add("ellipse",{cx:1,cy:r*.75,rx:r*.92,ry:r*.55,fill:"#061b16",opacity:.22},g);add("circle",{cx:0,cy:0,r,fill:rand()>.5?"#315f43":"#47764b",stroke:"#8cab70", "stroke-width":1.2,opacity:.88},g);add("circle",{cx:-r*.24,cy:-r*.22,r:r*.43,fill:"#85a96b",opacity:.62},g)}
  // Wildlife is represented by tiny top-down silhouettes, grouped sparsely across land.
  for(let i=0;i<42;i++){const p=landPoint();if(!p)break;const g=add("g",{transform:"translate("+p.x+" "+p.y+") rotate("+Math.round(rand()*360)+")",class:"top-animal"});add("ellipse",{cx:0,cy:0,rx:8,ry:4.6,fill:"#b99a69",stroke:"#463c2b","stroke-width":1.3},g);add("circle",{cx:7,cy:-.2,r:2.6,fill:"#d5b987"},g);add("path",{d:"M-5 -2 l-4 -4 M-5 2 l-4 4 M3 -2 l3 -4 M3 2 l3 4",stroke:"#d2bd91","stroke-width":1.7,"stroke-linecap":"round"},g);add("circle",{cx:8,cy:-1,r:.7,fill:"#171713"},g)}
  // Small bird groups, read as moving specks at continental zoom.
  for(let i=0;i<18;i++){const p=landPoint();if(!p)break;const g=add("g",{transform:"translate("+p.x+" "+p.y+")",class:"top-bird"});add("path",{d:"M-6 0 Q-3 -5 0 0 Q3 -5 6 0",fill:"none",stroke:"#dce4cb","stroke-width":2,"stroke-linecap":"round"},g)}
  overlay.insertBefore(group,overlay.firstChild);
  window.MeridianNature={treeCount:group.querySelectorAll(".top-tree").length,herdCount:group.querySelectorAll(".top-animal").length,birdCount:group.querySelectorAll(".top-bird").length};
})();