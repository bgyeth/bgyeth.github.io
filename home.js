const motion = matchMedia('(prefers-reduced-motion: reduce)');
// Links shared before the work samples were folded into the projects and FAQ.
function followPreviousLink() {
  const id = location.hash.slice(1);
  const destinations = new Map([
    ['workflow', ['fix']], ['workflow-record', ['fix', 'record']],
    ['management', ['manage']], ['management-record', ['manage', 'owner-update']],
    ['telegram-check', ['build', 'telegram-check']]
  ]);
  // Follow the same href as the visible project link, including in the offline ZIP.
  if (destinations.has(id)) {
    const [project, section] = destinations.get(id);
    const link = document.querySelector(`a[data-case="${project}"]`);
    if (link) {
      const target = new URL(link.href);
      target.search = location.search;
      target.hash = section || '';
      location.replace(target.href);
    }
  }
  if (id === 'setup' || id === 'setup-record' || id === 'approach') {
    const check = document.getElementById(id === 'approach' ? 'approach' : 'setup-record');
    check.open = true;
    check.querySelector('summary').focus({preventScroll:true});
    check.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', followPreviousLink);
followPreviousLink();

// Each canvas has its own drawing context and repeatable scenery.
(() => {
  const marks = {};
  const loaded = Promise.all(Object.entries({"discord": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjUiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA2NSA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQxLjIzNTEgMEM0MC42MTY0IDEuMDk4NjYgNDAuMDYwNyAyLjIzNTIgMzkuNTU1NiAzLjM5N0MzNC43NTY5IDIuNjc3MTkgMjkuODY5NyAyLjY3NzE5IDI1LjA1ODQgMy4zOTdDMjQuNTY1OCAyLjIzNTIgMjMuOTk3NiAxLjA5ODY2IDIzLjM3ODggMEMxOC44NzA1IDAuNzcwMzI0IDE0LjQ3NTkgMi4xMjE1NSAxMC4zMDg1IDQuMDI4NDFDMi4wNDk2NyAxNi4yNjUyIC0wLjE4NTUzMSAyOC4xODYzIDAuOTI1NzU1IDM5Ljk0MzJDNS43NjIzOCA0My41MTcgMTEuMTc5OSA0Ni4yNDQ3IDE2Ljk1MSA0Ny45ODc0QzE4LjI1MTcgNDYuMjQ0NyAxOS40MDA5IDQ0LjM4ODMgMjAuMzg1OSA0Mi40NTYyQzE4LjUxNjkgNDEuNzYxNiAxNi43MTExIDQwLjg5MDMgMTQuOTgxIDM5Ljg4QzE1LjQzNTYgMzkuNTUxNyAxNS44Nzc2IDM5LjIxMDcgMTYuMzA3IDM4Ljg4MjRDMjYuNDQ3NSA0My42NTU5IDM4LjE5MTcgNDMuNjU1OSA0OC4zNDQ5IDM4Ljg4MjRDNDguNzc0MiAzOS4yMzYgNDkuMjE2MiAzOS41NzcgNDkuNjcwOCAzOS44OEM0Ny45NDA4IDQwLjkwMjkgNDYuMTM0OSA0MS43NjE2IDQ0LjI1MzMgNDIuNDY4OEM0NS4yMzgzIDQ0LjQwMDkgNDYuMzg3NSA0Ni4yNTczIDQ3LjY4ODIgNDhDNTMuNDU5MyA0Ni4yNTczIDU4Ljg3NjggNDMuNTQyMiA2My43MTM0IDM5Ljk2ODRDNjUuMDI2OCAyNi4zMjk5IDYxLjQ2NTYgMTQuNTA5OSA1NC4zMDU0IDQuMDQxMDRDNTAuMTUwNyAyLjEzNDE4IDQ1Ljc1NjEgMC43ODI5NTIgNDEuMjQ3OCAwLjAyNTI1NjVMNDEuMjM1MSAwWk0yMS44MDAzIDMyLjcwNzJDMTguNjgxMSAzMi43MDcyIDE2LjA5MjMgMjkuODc4NSAxNi4wOTIzIDI2LjM4MDRDMTYuMDkyMyAyMi44ODI0IDE4LjU4MDEgMjAuMDQxIDIxLjc4NzYgMjAuMDQxQzI0Ljk5NTIgMjAuMDQxIDI3LjU0NjEgMjIuODk1IDI3LjQ5NTYgMjYuMzgwNEMyNy40NDUxIDI5Ljg2NTggMjQuOTgyNiAzMi43MDcyIDIxLjgwMDMgMzIuNzA3MlpNNDIuODM4OSAzMi43MDcyQzM5LjcwNzEgMzIuNzA3MiAzNy4xNDM2IDI5Ljg3ODUgMzcuMTQzNiAyNi4zODA0QzM3LjE0MzYgMjIuODgyNCAzOS42MzE0IDIwLjA0MSA0Mi44Mzg5IDIwLjA0MUM0Ni4wNDY1IDIwLjA0MSA0OC41ODQ4IDIyLjg5NSA0OC41MzQzIDI2LjM4MDRDNDguNDgzOCAyOS44NjU4IDQ2LjAyMTMgMzIuNzA3MiA0Mi44Mzg5IDMyLjcwNzJaIiBmaWxsPSIjNTg2NUYyIi8+Cjwvc3ZnPgo=", "telegram": "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwMHB4IiBoZWlnaHQ9IjEwMDBweCIgdmlld0JveD0iMCAwIDEwMDAgMTAwMCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNTMuMiAoNzI2NDMpIC0gaHR0cHM6Ly9za2V0Y2hhcHAuY29tIC0tPgogICAgPHRpdGxlPkFydGJvYXJkPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9Ijk5LjI1ODM0MDQlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMyQUFCRUUiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzIyOUVEOSIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJBcnRib2FyZCIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbCIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSIgY3g9IjUwMCIgY3k9IjUwMCIgcj0iNTAwIj48L2NpcmNsZT4KICAgICAgICA8cGF0aCBkPSJNMjI2LjMyODQxOSw0OTQuNzIyMDY5IEMzNzIuMDg4NTczLDQzMS4yMTY2ODUgNDY5LjI4NDgzOSwzODkuMzUwMDQ5IDUxNy45MTcyMTYsMzY5LjEyMjE2MSBDNjU2Ljc3MjUzNSwzMTEuMzY3NDMgNjg1LjYyNTQ4MSwzMDEuMzM0ODE1IDcwNC40MzE0MjcsMzAxLjAwMzUzMiBDNzA4LjU2NzYyMSwzMDAuOTMwNjcgNzE3LjgxNTgzOSwzMDEuOTU1NzQzIDcyMy44MDY0NDYsMzA2LjgxNjcwNyBDNzI4Ljg2NDc5NywzMTAuOTIxMjEgNzMwLjI1NjU1MiwzMTYuNDY1ODEgNzMwLjkyMjU1MSwzMjAuMzU3MzI5IEM3MzEuNTg4NTUxLDMyNC4yNDg4NDggNzMyLjQxNzg3OSwzMzMuMTEzODI4IDczMS43NTg2MjYsMzQwLjA0MDY2NiBDNzI0LjIzNDAwNyw0MTkuMTAyNDg2IDY5MS42NzUxMDQsNjEwLjk2NDY3NCA2NzUuMTEwOTgyLDY5OS41MTUyNjcgQzY2OC4xMDIwOCw3MzYuOTg0MzQyIDY1NC4zMDEzMzYsNzQ5LjU0NzUzMiA2NDAuOTQwNjE4LDc1MC43NzcwMDYgQzYxMS45MDQ2ODQsNzUzLjQ0ODkzOCA1ODkuODU2MTE1LDczMS41ODgwMzUgNTYxLjczMzM5Myw3MTMuMTUzMjM3IEM1MTcuNzI2ODg2LDY4NC4zMDY0MTYgNDkyLjg2NjAwOSw2NjYuMzQ5MTgxIDQ1MC4xNTAwNzQsNjM4LjIwMDAxMyBDNDAwLjc4NDQyLDYwNS42Njg3OCA0MzIuNzg2MTE5LDU4Ny43ODkwNDggNDYwLjkxOTQ2Miw1NTguNTY4NTYzIEM0NjguMjgyMDkxLDU1MC45MjE0MjMgNTk2LjIxNTA4LDQzNC41NTY0NzkgNTk4LjY5MTIyNyw0MjQuMDAwMzU1IEM1OTkuMDAwOTEsNDIyLjY4MDEzNSA1OTkuMjg4MzEyLDQxNy43NTg5ODEgNTk2LjM2NDc0LDQxNS4xNjA0MzEgQzU5My40NDExNjgsNDEyLjU2MTg4MSA1ODkuMTI2MjI5LDQxMy40NTA0ODQgNTg2LjAxMjQ0OCw0MTQuMTU3MTk4IEM1ODEuNTk4NzU4LDQxNS4xNTg5NDMgNTExLjI5Nzc5Myw0NjEuNjI1Mjc0IDM3NS4xMDk1NTMsNTUzLjU1NjE4OSBDMzU1LjE1NDg1OCw1NjcuMjU4NjIzIDMzNy4wODA1MTUsNTczLjkzNDkwOCAzMjAuODg2NTI0LDU3My41ODUwNDYgQzMwMy4wMzM5NDgsNTczLjE5OTM1MSAyNjguNjkyNzU0LDU2My40OTA5MjggMjQzLjE2MzYwNiw1NTUuMTkyNDA4IEMyMTEuODUxMDY3LDU0NS4wMTM5MzYgMTg2Ljk2NDQ4NCw1MzkuNjMyNTA0IDE4OS4xMzE1NDcsNTIyLjM0NjMwOSBDMTkwLjI2MDI4Nyw1MTMuMzQyNTg5IDIwMi42NTkyNDQsNTA0LjEzNDUwOSAyMjYuMzI4NDE5LDQ5NC43MjIwNjkgWiIgaWQ9IlBhdGgtMyIgZmlsbD0iI0ZGRkZGRiI+PC9wYXRoPgogICAgPC9nPgo8L3N2Zz4=", "n8n": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQwIiBoZWlnaHQ9Ijk2IiB2aWV3Qm94PSIwIDAgMjQwIDk2IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfNTg5XzgyKSI+CjxwYXRoIGQ9Ik00OCA5NkM1Mi41IDk2IDU0IDk0LjUgNTQgOTBWNzhDNTQgNjAgNjAgNTQgNzggNTRIOTBDMTA4IDU0IDExNCA2MCAxMTQgNzhWOTBDMTE0IDk0LjUgMTE1LjUgOTYgMTIwIDk2QzEyNC41IDk2IDEyNiA5NC41IDEyNiA5MFY3OEMxMjYgNjAgMTMyIDU0IDE1MCA1NEgxNjJDMTgwIDU0IDE4NiA2MCAxODYgNzhWOTBDMTg2IDk0LjUgMTg3LjUgOTYgMTkyIDk2QzE5Ni41IDk2IDE5OCA5NC41IDE5OCA5MFY3OEMxOTggNjAgMjA0IDU0IDIyMiA1NEgyMzRDMjM4LjUgNTQgMjQwIDUyLjUgMjQwIDQ4QzI0MCA0My41IDIzOC41IDQyIDIzNCA0MkgyMjJDMjA0IDQyIDE5OCAzNiAxOTggMThWNkMxOTggMS41IDE5Ni41IDAgMTkyIDBDMTg3LjUgMCAxODYgMS41IDE4NiA2VjE4QzE4NiAzNiAxODAgNDIgMTYyIDQySDE1MEMxMzIgNDIgMTI2IDM2IDEyNiAxOFY2QzEyNiAxLjUgMTI0LjUgMCAxMjAgMEMxMTUuNSAwIDExNCAxLjUgMTE0IDZWMThDMTE0IDM2IDEwOCA0MiA5MCA0Mkg3OEM2MCA0MiA1NCAzNiA1NCAxOFY2QzU0IDEuNSA1Mi41IDAgNDggMEM0My41IDAgNDIgMS41IDQyIDZWMThDNDIgMzYgMzYgNDIgMTggNDJINkMxLjUgNDIgMCA0My41IDAgNDhDMCA1Mi41IDEuNSA1NCA2IDU0SDE4QzM2IDU0IDQyIDYwIDQyIDc4VjkwQzQyIDk0LjUgNDMuNSA5NiA0OCA5NloiIGZpbGw9IiNGRjkxQUMiLz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF81ODlfODIiPgo8cmVjdCB3aWR0aD0iMjQwIiBoZWlnaHQ9Ijk2IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="}).map(([name,src]) =>
    new Promise(resolve => {
      const image = new Image();
      image.onload = () => { marks[name] = image; resolve(); };
      image.onerror = () => resolve();
      image.src = src;
    })
  ));
  function scenesFor(ctx, day) {
  function morning(t,x,y,r,skyHeight) {
    bands(0,skyHeight,['#579cd9','#a4d6f1','#fff0cf']);
    const haze=ctx.createRadialGradient(x,y,0,x,y,2.4*r);
    haze.addColorStop(0,'#ffe692e0');
    haze.addColorStop(1,'#ffe69200');
    box(x-3*r,y-3*r,6*r,6*r,haze);
    oval(x,y,r,r,'#fffbd2');
    for (const [a,b,w] of [[-4,18,39],[67,41,24],[139,16,38],[201,30,34]]) {
      const left=a+round(t*1.25);
      box(left,b,w,2,'#ffffffca');
      box(left+5,b-2,w/2,2,'#fffef5c9');
      box(left+12,b-4,w/5,2,'#fffef5a3');
      box(left-5,b+4,w/3,1,'#fff3dede');
    }
  }
  const ink = '#111129', shadow = '#241c41', ivory = '#fff0c9', gold = '#ffb865';
  const round = Math.round, sin = Math.sin;
  const clamp = v => Math.max(0, Math.min(1, v));
  function ease(v) { v = clamp(v); return v*v*(3-2*v); }
  function box(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(round(x),round(y),round(w),round(h));
  }
  function line(x,y,x1,y1,color,width=1) {
    const n = Math.max(1, Math.abs(x1-x),Math.abs(y1-y));
    for (let i=0;i<=n;i++) box(x+(x1-x)*i/n,y+(y1-y)*i/n,width,width,color);
  }
  function oval(x,y,rx,ry,color) {
    for(let i=-ry;i<=ry;i++) {
      const d=round(rx*Math.sqrt(1-i*i/(ry*ry)));
      box(x-d,y+i,d*2+1,1,color);
    }
  }
  function bands(y0,y1,colors) {
    const gradient = ctx.createLinearGradient(0,y0,0,y1);
    colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
    box(0,y0,256,y1-y0,gradient);
  }
  function glow(x,y,r,light) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,light);g.addColorStop(1,'transparent');
    box(x-r,y-r,r*2,r*2,g);
  }
  let seed;
  function random(n) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return Math.floor(seed/4294967296*n);
  }
  function spark(x,y,color) {
    box(x-1,y,3,1,color);box(x,y-2,1,5,color);
  }
  function ridge(points,bottom,color) {
    for(let i=0;i<points.length-1;i++){
      const [x0,y0]=points[i], [x1,y1]=points[i+1];
      for(let x=x0;x<x1;x+=2){
        const y=round(y0+(x-x0)/(x1-x0)*(y1-y0))+random(2);
        box(x,y,2,bottom-y,color);
      }
    }
  }
  function palm(x,y,height,lean,color) {
    const cx=x+lean,cy=y-height,scale=height/71;
    for(let i=0;i<height;i++){
      let bx=round(x+lean*(i/height)**1.8);
      box(bx,y-i,round((6-3*i/height)*scale),1,color);
      if(i%5===0 && scale>.8)box(bx-1,y-i,3,1,color);
    }
    for (const [dx,dy,bow] of [[-37,5,15],[-28,-13,9],[-14,-24,7],[13,-21,7],[32,-10,11],[36,7,13],[20,18,11],[-18,17,11],[-5,14,8]]){
      for(let i=0;i<19;i++){
        let t=i/18;
        let u=cx+dx*scale*t,v=cy+scale*(dy*t-bow*4*t*(1-t));
        let len=round(scale*(1+sin(t*3.14)*(4+random(6))));
        box(u,v,2,2,color);
        if(i%4!==0)line(u,v,u+Math.sign(dx)*len*.53,v+len,color);
      }
    }
  }
  function plant(x,y,light=false) {
    box(x-5,y-1,11,2,ink);box(x-4,y-8,9,7,light?'#b45e53':'#543358');
    box(x-5,y-8,11,2,light?'#ff9e72':'#996181');
    for(let i=-4;i<=4;i++){
      const tip=y-20+Math.abs(i)*2-(i%2)*2;
      line(x,y-9,x+i*2,tip,i%2?'#287480':'#134559',2);
      box(x+i*2,tip,3,2,i%2?'#62b3a3':'#3b928e');
    }
  }
  function check(x,y,inkColor) {
    line(x-4,y,x-1,y+3,inkColor,2);line(x-1,y+3,x+5,y-4,inkColor,2);
  }
  function bubble(x,y,status) {
    box(x-11,y-8,23,17,ink);box(x-9,y-10,19,21,ink);
    box(x-10,y-7,21,15,ivory);box(x-8,y-9,17,19,ivory);
    box(x-4,y+9,5,3,ivory);box(x-5,y+12,3,2,ivory);
    if(status==='ok')check(x,y,'#353455');
    else if(status==='ask'){
      box(x-3,y-5,7,2,ink);box(x-4,y-4,2,3,ink);box(x+3,y-4,2,4,ink);
      line(x+2,y-1,x-1,y+1,ink,2);box(x-1,y+5,2,2,ink);
    } else for(let i=-1;i<=1;i++)box(x+i*5-1,y,3,3,ink);
  }
  // Sprites use a common foot position so steps stay attached to the ground.
  function person(x,y,shirt,skin,hair,walk=0,flip=false,long=false) {
    ctx.save();ctx.translate(round(x),round(y));if(flip)ctx.scale(-1,1);
    const stride=round(3*sin(walk)),lift=round(Math.abs(sin(walk)));
    box(-4-stride,-9,4,8,ink);box(1+stride,-9,4,8,ink);
    box(-4-stride,-2-lift,6,2,ivory);box(1+stride,-2,6,2,ivory);
    ctx.translate(0,-lift);
    box(-6,-19,12,12,ink);box(-5,-19,10,10,shirt);
    box(-5,-10,10,2,'#372e54');box(-6,-18,3,8,shirt);
    box(-4+stride,-14,3,5,skin);box(4,-15,3,4,skin);
    box(-5,-28,11,10,hair);box(-3,-30,8,3,hair);
    box(-2,-27,9,8,skin);box(5,-24,1,2,ink);box(0,-20,4,2,skin);
    box(-4,-28,10,3,hair);box(-4,-26,4,5,hair);box(-2,-24,2,2,skin);
    if(long){box(-6,-25,4,10,hair);box(-8,-23,3,7,hair);}
    box(-3,-28,4,1,'#ffa49784');box(-5,-18,4,1,'#ffffff66');
    ctx.restore();
  }
  // A paid member enters the clubhouse in the access preview.
  // The doorway and the left window are separate openings in the foreground.
  function joinClub(t,doorX,doorY,doorWidth,windowX,windowY,footY) {
    const depth=ease(t/.39),across=ease((t-.28)/.66);
    const x=round(doorX+(windowX+6-doorX)*across);
    const y=round(footY+(doorY-3-footY)*depth);
    ctx.save();
    ctx.beginPath();
    ctx.rect(doorX-doorWidth/2,doorY-39,doorWidth,39);
    ctx.rect(windowX,windowY,12,16);
    ctx.clip();
    ctx.translate(x,y);
    ctx.scale(1-depth*.26,1-depth*.26);
    person(0,0,'#8879e9','#de936b','#1c1830',t<.94?t*Math.PI*6:0);
    if(t<.35){
      box(-5,-28,12,9,'#1c1830');
      box(-4,-16,8,7,'#ba689c');
    }
    box(-5,-19,11,2,'#ff8f9f');
    ctx.restore();
  }
  function bandsWindow(x,y,w,h) {
    const g=ctx.createLinearGradient(x,y,x,y+h);
    g.addColorStop(0,'#ffe197');g.addColorStop(.65,'#ff9b5b');g.addColorStop(1,'#b75658');
    box(x,y,w,h,g);
  }
  function fix(t) {
    seed=601;
    if (day) morning(t,127,19,10,144);
    else {
      bands(0,144,['#181933','#353965','#a96478','#191733']);
      for(let i=0;i<95;i++){
        const x=random(256),y=random(61);
        if(i%17===0)spark(x,y,'#ddd5fb');
        else box(x,y,1,1,'#b4bee5');
      }
      oval(127,24,10,10,'#ffdbc1');oval(131,20,9,9,'#34345c');
    }
    seed=1209;
    ridge([[0,43],[32,63],[70,57],[105,74],[142,60],[194,80],[256,46]],102,day?'#9aafc7':'#332c56');
    for(let x=0;x<256;){
      let h=17+random(24),w=8+random(10);
      box(x,102-h,w,h,day?'#4d678a':'#161b36');
      for(let i=1;i<h-4;i+=5)for(let j=2;j<w-2;j+=4){
        if(random(3))box(x+j,102-h+i,2,2,random(2)?(day?'#fbd39e':'#b77573'):(day?'#a4cde0':'#466594'));
      }
      x+=w+2;
    }
    for(const x of [0,85,166,251])box(x,0,5,102,ink);
    box(0,0,256,5,ink);box(0,31,256,3,ink);
    box(0,96,256,6,'#141932');
    bands(102,144,day?['#efb574','#bf7b55','#884e42']:['#71455e','#352540','#1c1830']);
    for(let i=0;i<65;i++)box(random(248),103+random(30),random(12)+3,1,'#ffd3d417');
    function terminal(x,screen,accent) {
      oval(x,108,38,5,'#1e1830');
      box(x-15,87,30,19,ink);box(x-24,103,48,5,ink);box(x-22,102,44,2,'#8a8398');
      box(x-34,39,68,56,ink);box(x-32,37,64,60,ink);
      box(x-31,40,62,52,'#737184');box(x-29,39,58,50,'#bab5bd');
      box(x-27,39,54,1,'#ffe1c9');
      box(x-26,44,52,38,'#46415b');box(x-24,46,48,34,ink);
      box(x-23,48,46,30,screen);box(x-21,47,42,32,screen);
      for(let j=0;j<7;j++)box(x-22,50+j*4,44,1,'#100f271c');
      box(x-21,85,17,2,'#5b5569');box(x+18,84,5,3,'#3d354c');box(x+19,85,3,1,accent);
      glow(x,62,26,accent+'33');
    }
    const connected=t>=1.42, saved=t>=2.65;
    const coral='#ff8979',blue='#81e4ff';
    terminal(51,'#252e51',blue);
    terminal(205,saved?'#113953':'#52273a',saved?blue:coral);
    box(38,54,27,18,blue);box(40,56,23,14,shadow);
    line(39,55,51,64,blue,2);line(51,64,63,55,blue,2);
    if(!saved){
      box(203,51,5,15,coral);box(203,69,5,5,coral);
    } else {
      ctx.save();ctx.translate(204,62);ctx.scale(2,2);check(0,0,blue);ctx.restore();
    }
    const gap=round(13*(1-ease((t-.42)/1)));
    for(const mirrored of [false,true]){
      ctx.save();
      if(mirrored){ctx.translate(256,0);ctx.scale(-1,1);}
      const end=127-gap, color=mirrored&&!connected?coral:blue;
      box(82,69,8,10,ink);
      for(let j=0;j<end-89;j++){
        const y=73+(5+gap*.36)*sin(j/(end-90)*Math.PI);
        box(89+j,y-1,1,7,ink);box(89+j,y,1,4,color);box(89+j,y,1,1,ivory);
      }
      box(end-11,68,12,14,ink);box(end-10,70,10,10,color);box(end-8,70,6,1,ivory);
      if(!mirrored){box(end,72,4,2,ivory);box(end,77,4,2,ivory);}
      ctx.restore();
    }
    if(t>1.4&&t<1.85)for(let i=0;i<8;i++){
      const u=i*.785;const r=11+26*(t-1.4);
      line(128+r*sin(u),75+r*Math.cos(u),128+(r+4)*sin(u),75+(r+4)*Math.cos(u),gold,2);
    }
    if(connected&& !saved){
      const x=90+76*ease((t-1.65)/1);
      glow(x,73,16,'#ffff8988');box(x-5,71,11,8,ivory);
      line(x-5,72,x,75,shadow);line(x,75,x+5,72,shadow);
    }
    if(saved){
      glow(205,62,30,'#97efff42');
      if(t<3.55){spark(175,36,ivory);spark(229,30,gold);}
    }
    plant(9,114);plant(246,111);
    for(let i=0;i<4;i++)box(85-i*2,114+i*3,86+i*4,3,'#6c6174');
    for(let x=86;x<169;x+=6)for(let y=114;y<124;y+=3)box(x,y,5,2,'#c3b1a9');
    box(113,123,32,2,ivory);
  }

  // Same little ticket printer at both resolutions. The paper feeds up
  // through the slot. Only the part above the rollers is visible.
  function ticketPrinter(cx,base,u,feed) {
    const part=(x,y,w,h,c)=>box(cx+x*u,base+y*u,Math.max(1,w*u),Math.max(1,h*u),c);
    const shell='#6966aa',edge='#b8baff',face='#2e295c';
    part(-9,-17,18,17,ink);part(-7,-13,14,12,face);
    part(-6,-11,2,10,shell);part(-12,-3,24,3,ink);part(-10,-3,20,1,shell);
    part(-15,-33,30,20,ink);part(-13,-36,26,24,ink);
    part(-13,-33,26,18,shell);part(-12,-35,24,4,edge);
    part(-12,-30,24,14,face);part(-11,-34,22,3,ink);
    for(let col=0;col<3;col++)for(let row=0;row<3;row++)
      part(-10+4*col,-28+4*row,3,2,row===2?'#898bd2':'#b6b7ec');
    part(4,-28,6,10,ink);part(5,-27,4,4,feed>.9?'#9ef0ff':'#fbbea9');
    part(5,-21,4,1,'#e1dfff');
    const rise=round(21*feed);
    if(!rise)return;
    const top=-32-rise;
    part(-10,top-1,20,rise+1,ink);part(-9,top,18,rise,'#fff6dd');
    for(let i=-8;i<9;i+=4)part(i,top,2,1,'#c8bfea');
    if(rise>12){
      const stroke=(x,y,X,Y)=>line(cx+x*u,base+(top+y)*u,cx+X*u,base+(top+Y)*u,'#45468c',Math.max(1,2*u));
      stroke(-6,7,-2,11);stroke(-2,11,4,4);
    }
    if(rise>15)part(-6,top+14,12,1,shell);
    if(rise>18)part(-6,top+17,8,1,shell);
    if(feed>.9)glow(cx,base-41*u,20*u,'#ffefd329');
  }

  // Project scenes use the same people and shoreline, seen from other locations.
  const frost='#def9ff',foam='#9adfff';
  function logo(name,cx,cy,width) {
    const asset=marks[name];
    if(!asset)return;
    const height=width*asset.naturalHeight/asset.naturalWidth;
    ctx.drawImage(asset,round(cx-width/2),round(cy-height/2),width,height);
  }
  function stars(t,n,h) {
    for(let i=0;i<n;i++){
      const x=random(256), y=random(h), bright=sin(i*4.7+t*3);
      if(i%14===0 && bright>-.55) spark(x,y,frost);
      else box(x,y,1,1,bright<.3?'#f0f6ff7d':frost);
    }
  }
  function tide(t,top,colors,sunX,light) {
    bands(top,144,colors);
    for(let i=0;i<285;i++){
      const y=top+random(144-top),w=1+random(10);
      let x=random(256)+round(2*sin(i+t*2.3));
      if(i%6===1)x=sunX+random(30)-17+round(3*sin(t*2+i));
      const reflected=Math.abs(x+w*.5-sunX)<12;
      box(x,y,w,1,reflected?light:i%2?'#96ddff4d':'#070a343a');
    }
  }
  function plane(x,y,scale=1) {
    ctx.save(); ctx.translate(round(x),round(y));ctx.scale(scale,scale);
    for(let i=0;i<23;i++){
      const w=i<9?i*.73:10+(i-9)*.36;
      box(i-11,1-i*.45,1,round(w)+1,frost);
    }
    line(-4,4,10,-8,'#5284db',2);
    line(-4,6,0,3,'#a0ccff',2);
    line(-3,4,7,9,'#98bdff');
    ctx.restore();
  }
  function pier(t) {
    seed=431;
    if(day) morning(t,96,32,13,79);
    else {
      bands(0,79,['#161749','#3b3e99','#797de3','#f1b2e8']);
      stars(t,87,53);
      glow(96,32,35,'#88b7ff96');oval(96,32,13,13,'#d2dcff');
      oval(96,32,11,11,'#fcf7ff');
      for(const [x,y,w] of [[8,29,33],[68,41,32],[102,36,22],[112,46,29],[164,14,26],[232,45,27]]){
        const left=x+round(t*1.2);
        box(left,y,w,2,'#a29bf0');box(left+6,y-2,w*.48,3,'#a29bf0');
        box(left-4,y+2,w+5,1,'#eccbf8');box(left+12,y+5,9,1,'#d3c9ff');
      }
    }
    ridge([[0,55],[30,51],[58,63],[92,71],[120,62],[137,66],[171,52],[256,51]],80,(day?'#97b7ce':'#6954a3'));
    ridge([[0,55],[24,61],[47,64],[78,75],[103,78],[125,70],[149,69],[194,53],[256,60]],81,(day?'#7190ad':'#393971'));
    seed=317;
    for(let i=0;i<44;i++){
      const x=random(256),h=2+random(10);
      box(x,81-h,6,h,(day?'#466883':'#272856'));box(x+1,83-h,2,1,i%2?'#f3bc9e':'#7ea0ff');
    }
    tide(t,80,day?['#83d8df','#4292ae','#216086','#20335a']:['#7776d1','#39469b','#181e55','#101233'],97,'#eee6ffb0');
    for(let i=0;i<14;i++)box(177+random(44)+round(sin(t*2+i)*3),118+random(25),random(8)+1,1,'#ffdeb197');
    palm(242,103,72,-14,(day?'#205757':'#141837'));
    // Timber pier, piles and reflections.
    for(let x=5;x<256;x+=26){
      box(x,107,6,20,ink);box(x+1,115,1,10,'#48508b');
      for(let j=0;j<4;j++)box(x+round(sin(j+t*3)*2),127+j*3,6,2,'#10113095');
      line(x+4,122,x+15,111,ink,2);
    }
    box(0,105,256,10,'#11112d');box(0,106,256,3,(day?'#e3af86':'#a890cd'));box(0,110,256,1,'#514880');
    for(let x=1;x<256;x+=10)box(x,106,1,3,'#5b5889');
    // The lounge at the far end of the pier.
    box(160,53,70,53,ink);box(165,54,60,49,(day?'#427c80':'#3d3474'));
    for(let j=60;j<106;j+=4)box(165,j,60,1,(day?'#356669':'#272455'));
    for(let j=0;j<33;j++){
      const w=round(j*1.4);
      box(194-w,23+j,w*2+1,1,j%5===0?(day?'#853d38':'#191947'):(day?'#d06c43':'#333875'));
      if(j%5===1)for(let x=-w;x<w-3;x+=9)box(194+x,24+j,1,3,(day?'#9f4936':'#202252'));
    }
    line(147,55,194,21,'#121336',3);line(194,21,241,55,'#121336',3);
    line(146,55,194,20,(day?'#ffdfa7':'#b3c7ff'));line(194,20,242,55,(day?'#ffc583':'#8999f8'));
    box(147,55,96,5,ink);box(149,55,91,1,'#786ecd');
    // Windows, gathering inside and a single unlocked entry.
    box(191,64,31,30,ink);bandsWindow(193,66,27,26);
    for(let i=1;i<3;i++){
      const x=198+i*9,y=83+i%2*3;
      oval(x,y,3,3,'#453058');oval(x,y+6,4,3,'#453058');
    }
    box(193,74,27,2,shadow);box(205,66,2,26,shadow);box(190,94,33,2,'#8981b8');
    box(166,64,22,42,ink);bandsWindow(168,66,18,39);
    const inside=t-3.04;
    if(inside>0)joinClub(inside,177,105,18,193,76,107);
    const close=ease((inside-.6)/.31);
    const open=ease((t-2.17)/.58)*(1-close);
    box(168,66,18*(1-open),39,'#312d63');
    if(open>.3)glow(177,84,22,'#ffcc8855');
    plant(225,107);plant(235,108);
    // Telegram sign and the pass travelling to it.
    oval(194,45,14,14,ink);oval(194,45,12,12,'#26598d');
    if(marks.telegram)logo('telegram',194,45,25);
    else plane(194,45,.73);
    box(141,83,5,23,ink);box(139,81,9,5,'#5797e7');
    const lift=ease((t-1.92)/.53)*(1-close)*Math.PI*.49;
    const tipX=143+17*Math.cos(lift),tipY=84-17*sin(lift);
    line(143,84,tipX,tipY,ink,4);line(144,85,tipX+1,tipY+1,open>.6?foam:'#ec92bb',2);
    palm(1,109,83,16,'#131333');
    ticketPrinter(46,106,1,ease(t/.63));
    if(t>.64&&t<1.16)spark(58,54,ivory);
    const progress=ease((t-1.78)/1.26);
    const guest=83+94*progress;
    if(inside<=0){
      oval(guest,106,8,2,'#19132f99');
      person(guest,107,'#8879e9','#de936b','#1c1830',Math.PI*10*progress);
    }
    if(t>.82){
      const f=ease((t-.82)/1.33);
      const arc=v=>39+6*v+18*sin(v*Math.PI);
      for(let i=0;i<22*f;i++){
        const q=i/22;
        box(68+126*q,arc(q)+1,2,1,'#423378');
        box(68+126*q,arc(q),2,1,'#e7f7ff');
      }
      const px=69+125*f,py=arc(f)-1;
      if(f<1){glow(px,py,17,'#4c5cc9cc');plane(px,py,1.06-.34*f);}
      if(f===1 && t<3.2){spark(179,38,ivory);spark(209,51,foam);}
    }
    if(inside>.86)bubble(222,53,'ok');
    for(let i=0;i<28;i++)line(i,143,i+random(24)-10,120+random(22),'#0c102c',3);
  }
  function stack(x,y,count) {
    const covers=['#714c99','#448497','#d37485','#615184','#4f80a4'];
    for(let j=0;j<count;j++){
      const w=23+random(7),left=x+random(5),yy=y-j*5;
      box(left-1,yy-5,w+2,6,ink);box(left,yy-4,w,4,covers[j%covers.length]);
      box(left+2,yy-3,w-3,2,j%2?'#f0d29d':'#bda6c0');
      box(left+3,yy-2,11,1,'#957896');
    }
  }
  function shelves(x) {
    box(x,0,55,105,(day?'#513031':'#150f2b'));
    for(let y=13;y<108;y+=19){
      for(let a=3;a<49;){
        const w=random(4)+2,h=8+random(9);
        const color=['#79549a','#5c4a86','#b56180','#db8774','#4b7895','#655592'][random(6)];
        box(x+a,y-h,w,h,color);
        box(x+a,y-h+2,w,1,'#ffdeaa8c');box(x+a,y-2,w,1,'#35244895');
        box(x+a,y-h,1,h,'#110d2566');a+=w+1;
      }
      box(x,y,55,3,(day?'#774437':'#39263f'));box(x,y,55,1,'#a06066');
    }
    for(const a of [0,51]){
      box(x+a,0,4,103,(day?'#7c4737':'#312040'));box(x+a+1,0,1,103,(day?'#d88d5c':'#815168'));
      box(x+a-1,95,6,9,shadow);
    }
  }
  function archive(t) {
    seed=59;
    bands(0,106,day?['#854730','#ffca80','#90543e']:['#2c193c','#764063','#523058']);
    shelves(0);shelves(201);
    // A tall, arched reading room window overlooking the same bay.
    for(let i=0;i<4;i++){
      const tone=(day?['#4e2e35','#ffca80','#713e35','#bc7245']:[ink,'#955476','#472a51','#a266a0'])[i],r=57-3*i;
      oval(128,59,r,r,tone);box(128-r,59,2*r+1,44,tone);
    }
    for(let j=0;j<89;j++){
      const half=j<46?round(Math.sqrt(46*46-(j-46)**2)):46;
      const c=(day?['#72aded','#8ec9f4','#b7e1f6','#e0efff','#fff5ce','#ffeebc','#aad9df','#66b0cc','#5089af']:['#574699','#8262b8','#bd86cf','#e29bcc','#ffb4c2','#ffe8c7','#cda0d4','#c18ab7','#9071a3'])[Math.floor(j/10)];
      box(128-half,13+j,half*2+1,1,c);
    }
    oval(115,53,14,14,'#ffe3bf');glow(115,53,28,'#fff2c482');
    for(let j=0;j<6;j++){
      box(87+random(59)+sin(t*.66+j)*3,42+j*5,random(17)+9,1,'#fff4eaa6');
    }
    ridge([[82,74],[100,62],[132,81],[155,68],[175,73]],98,(day?'#88b7be':'#9061a3'));
    ridge([[82,73],[94,75],[115,84],[150,76],[174,66]],98,(day?'#427578':'#493d78'));
    box(83,84,91,12,(day?'#6ba4c6':'#9377b7'));
    for(let i=0;i<36;i++)box(84+random(84),84+random(10),5,1,(day?'#fff1d0':'#efbcee'));
    for(const [x,y] of [[128,13],[106,19],[88,36],[149,19],[168,36]])line(128,57,x,y,'#472c56',2);
    for(let i=-44;i<=44;i++)box(128+i,59-Math.sqrt(43**2-Math.min(43**2,i*i)),1,2,'#583769');
    box(81,57,95,3,'#493159');
    for(const dx of [-24,0,24])box(127+dx,58,3,39,shadow);
    box(77,95,102,7,shadow);box(77,95,102,2,'#e19e8e');
    for(const x of [64,192]){
      box(x-4,0,9,103,shadow);box(x-3,0,2,103,'#724568');
      box(x-6,0,13,17,'#39213e');box(x-6,15,13,2,'#ac696b');
      box(x-5,92,11,9,'#331f3d');
    }
    // Lamps, ladder, library stacks.
    for(const x of [32,222]){
      box(x,0,1,37,ink);box(x-2,31,5,8,ink);
      for(let j=0;j<7;j++)box(x-3-j,36+j,7+2*j,1,j===6?'#ffc18e':'#372342');
      box(x-3,43,7,4,ivory);glow(x,45,21,'#ffb76d9e');
    }
    for(let i=0;i<6;i++)line(208+i*2,61+i*8,225+i*2,61+i*8,'#bb795e',2);
    for(const x of [207,224])line(x,56,x+11,108,'#573950',3);
    plant(91,96,true);plant(165,96,true);
    for(let i=0;i<36;i++){
      const x=49+random(155),y=94-(random(63)+t*5)%62;
      box(x+sin(t+i),y,1,1,ivory);
    }
    for(const [x,shirt,skin,hair,long] of [[66,'#488eaf','#efa579','#27223d',false],[186,'#a66ed5','#e39164','#46213b',true]]){
      ctx.save();ctx.translate(x,114);ctx.scale(1.32,1.32);person(0,0,shirt,skin,hair,0,x>128,long);ctx.restore();
    }
    // A recurring question becomes a pinned guide.
    if(t<1.7)bubble(66,58,'ask');
    if(t>.45 && t<2.1)bubble(187,58,'ask');
    bands(103,144,['#945066','#4d2949','#241732']);
    for(let j=0;j<53;j++)box(random(254),104+random(39),2+random(15),1,'#fb947526');
    stack(30,120,4);stack(49,127,2);stack(186,125,3);plant(229,126,true);plant(12,119);
    oval(130,127,56,7,'#180f30');
    box(79,123,100,5,'#26152f');
    const opening=ease(t/.92);
    for(const side of [-1,1]){
      for(let i=0;i<46;i++){
        const u=i/45;
        const x=128+side*i;
        const top=93+9*u-8*sin(Math.PI*u)+round(7*(1-opening));
        const bottom=124-4*sin(Math.PI*u);
        box(x,top,1,bottom-top+4,'#8c4d7e');
        box(x,top,1,bottom-top+1,'#be8d90');
        box(x,top,1,bottom-top-3,'#f1c7a8');
        box(x,top,1,bottom-top-6,i<4?'#e1abba':side===-1?'#fff2c8':'#f8dfb9');
        if(i>6&&i<39){
          for(let j=0;j<4;j++)if(i<39-j*4)box(x,top+6+4*j,1,1,'#a97483');
        }
      }
    }
    box(127,94,2,31,'#a66a78');box(140,113,10,19,'#a74372');
    box(141,113,1,19,'#ff9c94');
    for(let i=0;i<2;i++){
      box(144+i*3,117,1,7,ivory);box(143,119+i*3,6,1,ivory);
    }
    const rise=ease((t-1)/1.45);
    if(rise){
      const y=87-37*rise;
      const x=128+round(sin(rise*Math.PI)*6);
      glow(x,y,37,'#fff5bd70');
      ctx.save();ctx.translate(x,round(y));ctx.scale(.45+.55*rise,.45+.55*rise);
      box(-15,-19,31,39,shadow);box(-18,-16,37,33,shadow);
      box(-14,-17,29,35,'#f2e3ff');box(-16,-15,33,31,'#f2e3ff');
      box(-15,-15,31,30,'#fff');
      logo('discord',0,1,26);
      if(t>2.28){
        const yPin=-21-14*(1-ease((t-2.28)/.52));
        line(11,yPin,7,yPin+10,ink,2);
        box(6,yPin-4,14,7,'#953650');box(9,yPin-7,10,9,'#ff6b7e');
        box(12,yPin-6,6,2,'#ffcab3');box(6,yPin-3,12,3,'#ff9c87');
      }
      ctx.restore();
      if(t>2.63){spark(103,42,ivory);spark(152,60,ivory);}
    }
    if(t>3)bubble(66,58,'ok');
  }
  function lighthouse(t) {
    seed=212;
    if(day) morning(t,93,26,10,86);
    else {
      bands(0,86,['#091533','#143760','#196293','#6bc6e0','#ffcbbe']);
      // Northern light over the high coastal range.
      for(let x=0;x<256;x++){
        const u=sin(.032*x+t*.25)+sin(.065*x+1.4)*.46;
        const edge=round(25+12*u-5*sin(x*.021));
        const high=24+random(10);
        for(let j=0;j<high;j+=2){
          const a=(1-j/high)*(.26+.12*sin(x*.078+t))+.03;
          ctx.globalAlpha=a;
          box(x,edge-j,1,2,x<136?'#64eaff':'#76cfed');
        }
      }
      ctx.globalAlpha=1;
      stars(t,83,43);
      glow(93,26,21,'#affbff4a');
      oval(93,26,9,9,frost);oval(97,23,8,8,'#1b4971');
    }
    const mountains=[[0,62],[16,47],[46,73],[69,52],[89,66],[111,48],[135,76],[152,60],[174,69],[204,38],[240,67],[256,46]];
    ridge(mountains,87,(day?'#709bc3':'#3875a0'));
    for(const [x,y] of [[16,47],[69,52],[111,48],[204,38]]){
      for(let j=0;j<18;j++){
        let w=round(j*.92);
        box(x-w,y+j,w+1,1,j>10?'#75b7d7':'#d7f6fc');
        box(x,y+j,j+1,1,j>6?'#4885b1':'#addef0');
        if(j>6)box(x-w/2,y+j,j*.28,1,'#529cca');
      }
    }
    ridge([[0,72],[24,60],[47,74],[62,69],[91,80],[132,64],[143,83],[164,74],[193,69],[212,58],[234,67],[256,55]],88,(day?'#386994':'#1c5079'));
    ridge([[0,70],[34,76],[61,84],[73,82],[98,87],[138,74],[180,81],[214,71],[256,65]],89,(day?'#205371':'#163950'));
    tide(t,88,day?['#82d9e2','#418cae','#296786','#123853']:['#4381a9','#154a72','#1c4972','#112949'],94,'#c3f6ff92');
    // Rocks below the tower.
    ridge([[79,117],[102,106],[115,105],[124,96],[151,97],[162,102],[176,106],[193,119]],121,'#13283f');
    for(let i=0;i<38;i++){
      const x=95+random(82);
      box(x,112+random(9),2+random(8),1,'#215077');
    }
    box(91,119,97,2,'#74b1c2');
    const scanned=ease((t-.2)/1.88);
    const beamY=13+85*scanned-44*ease((t-2.08)/.68);
    for(let x=0;x<139;x++){
      const d=1-x/139, half=1+d*15;
      const y=55+(beamY-55)*d;
      box(x,y-half,1,half*2,'#93edff65');
      box(x,y-half*.54,1,half*1.08,'#ccffff67');
    }
    // Painted masonry and lantern.
    for(let j=0;j<40;j++){
      const w=8+Math.floor(j/7),c=j>10&&j<22;
      box(138-w,63+j,2*w+1,1,ink);
      box(139-w,63+j,2*w-1,1,c?'#31537e':'#a4c7dd');
      box(139-w,63+j,w,1,c?'#4078b1':'#e7f2fa');
      box(137+w-2,63+j,3,1,c?'#213b68':'#7396bc');
    }
    box(134,92,7,11,ink);box(135,93,4,9,'#ffcf85');
    for(let y=67;y<86;y+=9)box(136,y,3,5,shadow);
    box(137,30,2,14,ink);box(138,30,7,4,'#88dbfc');
    for(let j=0;j<9;j++)box(137-j*1.5,38+j,3+3*j,1,j<7?'#102444':'#30628a');
    box(125,46,27,16,ink);box(128,47,21,13,'#318bb5');
    box(130,48,17,11,frost);box(133,49,11,10,'#76d5ff');
    box(122,61,33,4,ink);box(123,61,31,1,'#77bada');
    for(let i=0;i<6;i++)box(122+i*6,56,1,6,ink);
    box(122,56,33,1,ink);glow(138,53,21,'#a0faff8f');
    box(134,50,8,6,'#ecffff');
    // The workflow runs between the public feed and the receiver.
    box(117,91,43,24,ink);box(118,92,41,22,'#586089');
    box(119,93,39,20,'#18152c');logo('n8n',138,103,32);
    // Three posts, one match.
    const selected=t>2.18;
    for(let i=0;i<3;i++){
      const x=19+round(3*sin(i*2)),y=23+i*31;
      const hot=selected?i===1:Math.abs(beamY-y)<15;
      if(hot)glow(x+22,y,28,'#91eeff61');
      box(x+2,y-10,43,21,hot?'#adf4ff':'#6084a6');
      box(x,y-8,47,17,hot?'#adf4ff':'#6084a6');
      box(x+1,y-7,45,15,hot?'#114161':'#112742');
      box(x+3,y-9,41,19,hot?'#114161':'#112742');
      for(let j=0;j<4;j++)box(x+3,y+10+j,6-j,1,hot?'#adf4ff':'#6084a6');
      oval(x+9,y,3,3,hot?'#91fbff':'#61778d');
      box(x+17,y-4,23,2,hot?frost:'#8396b2');
      box(x+17,y+2,i===0?17:13,2,hot?foam:'#8396b2');
    }
    if(selected){
      const progress=ease((t-2.18)/1.02);
      for(let i=0;i<22*progress;i++){
        const u=i/22;
        const dx=71+u*139,dy=54+(u>.5?23*ease((u-.5)*2):0);
        if(dx<125 || dx>151){
          box(dx,dy+1,3,1,'#316e99');
          box(dx,dy,3,1,frost);
        }
      }
      if(progress<1){
        const x=71+progress*139,y=54+23*ease((progress-.5)*2);
        glow(x,y,10,'#abf6ffbb');oval(x,y,2,2,frost);
      }
    }
    // Pier and notification receiver in the foreground.
    for(let j=0;j<19;j++){
      box(153-j*3,125+j,130,1,j%4?'#1e3850':'#0d1b32');
    }
    box(175,113,8,28,ink);box(173,112,12,3,'#536980');
    box(238,107,10,33,ink);box(236,106,14,3,'#536980');
    const alerted=t>=3.2;
    const x=211,y=94;
    oval(x,126,27,3,'#11172e');
    box(x-18,61,37,66,'#9ababf');box(x-21,64,43,60,'#9ababf');
    box(x-17,62,35,64,ink);box(x-20,65,41,58,ink);
    box(x-17,66,35,54,alerted?'#144b70':'#18304b');box(x-4,64,9,2,'#42657d');
    box(x-5,122,11,1,'#d5edee');
    if(alerted)glow(x,y,26,'#4ee6ff66');
    const bell='#7592ac';
    ctx.save();ctx.translate(x+round(3*sin((t-3.2)*24)*(1-ease((t-3.2)/.8))*(alerted?1:0)),y);
    if(alerted && marks.telegram)logo('telegram',0,0,26);
    else {
      oval(0,-2,8,8,bell);box(-8,-1,17,9,bell);box(-11,6,23,3,bell);
      box(-1,-12,3,3,bell);oval(0,11,3,2,bell);
    }
    ctx.restore();
    if(alerted){
      oval(x+15,72,11,11,ink);oval(x+15,72,9,9,'#91eeff');
      box(x+14,67,3,11,ink);box(x+12,68,3,2,ink);box(x+12,76,7,2,ink);
      spark(183,81,frost);spark(235,90,frost);
      if(t<3.95) {
        const spread=3*ease((t-3.2)/.75);
        for(const d of [-1,1])for(let j=0;j<9;j++){
          box(x+d*(9+2*sin(j*.37)+spread),y-10+j,1,1,foam);
        }
      }
    }
    for(let j=0;j<12;j++){
      const x=random(85);
      oval(x,141+random(6),random(11)+5,7,'#071a30');
    }
  }
  // A shared waterfront backdrop for the three case studies.
  function waterfront(t, sunX, sky, hills, sea) {
    seed=583+sunX;
    if(day) morning(t,sunX,30,13,76);
    else {
      bands(0,77,sky);
      stars(t,110,54);
      glow(sunX,30,37,'#ffcf9873');
      oval(sunX,30,13,13,'#ffedcd');
      for(let i=0;i<9;i++) box(sunX-20+random(35)+t,36+random(16),8+random(25),1,'#ffddb398');
    }
    ridge([[0,44],[19,51],[33,47],[63,62],[87,49],[126,63],[163,47],[192,58],[213,43],[243,57],[256,48]],78,day?'#82b1c0':hills[0]);
    ridge([[0,56],[20,63],[50,53],[79,68],[135,56],[170,69],[212,57],[256,69]],78,day?'#4f8193':hills[1]);
    for(let i=0;i<59;i++){
      const x=random(256),y=63+random(12);
      box(x,y,4+random(7),78-y,day?'#426780':hills[2]);
      if(i%3) box(x+1,y+2,2,1,day?'#ddf2ef':gold);
    }
    tide(t,78,day?['#94e3f1','#4e9fc4','#236387']:sea,sunX,day?'#fff6d6b5':'#ffddab90');
    const boat=round(sunX+t*4-14),y=87+round(sin(2*t));
    box(boat-10,y,21,2,ink);box(boat-8,y+2,17,2,ink);
    box(boat-4,y-4,9,4,ivory);box(boat+1,y-3,3,2,ink);
    box(boat,y-14,1,10,ink);box(boat+1,y-13,5,3,'#fc7270');
    box(boat-17,y+2,6,1,'#e5fcfdbb');
  }
  function deskEdge(y) {
    const board=day?'#ad6851':'#5c3857';
    bands(y,144,[day?'#edb37c':'#ad646b',board,day?'#794454':'#2e203f']);
    box(0,y,256,1,'#ffca99');
    for(let i=0;i<80;i++) box(random(256),y+random(144-y),random(18)+3,1,i%2?'#421e493d':'#ffdf9931');
    box(0,140,256,4,ink);
  }
  function envelope(x,y,paper) {
    box(x-13,y-8,26,17,ink);box(x-12,y-7,24,15,paper);
    line(x-12,y-7,x,y+1,'#a1596d');line(x,y+1,x+11,y-7,'#a1596d');
    line(x-12,y+7,x-4,y-1,'#bb7580');line(x+4,y-1,x+11,y+7,'#bb7580');
  }
  function padlock(x,y,open) {
    const release=round(open*6);
    const top=y-13-release;
    box(x-6,top,13,3,frost);
    box(x-8,top+2,3,12+release,frost);
    box(x+6,top+2,3,11,frost);
    box(x-6,top,11,1,'#93c1df');
    box(x-12,y-2,25,19,ink);box(x-11,y-1,23,16,open?'#68ebc1':gold);
    box(x-11,y-1,23,2,ivory);box(x-11,y+13,23,2,open?'#329689':'#c97262');
    if(open) check(x,y+7,ink);
    else {oval(x,y+5,2,2,ink);box(x-1,y+6,3,5,ink);}
  }
  function triage(t) {
    waterfront(t,38,['#111331','#3d3b82','#bc679b','#ffb089'],['#8a5891','#563f79','#322a56'],['#bd688c','#544877','#27204c']);
    // A brass sorting rack. The middle slot gets the next reply even
    // though replay requests, on the left, are the largest group.
    const brass=day?'#b86e4b':'#bc7370',wood=day?'#8a4a41':'#462844';
    for(const x of [8,244]){ box(x,0,5,115,ink);box(x,0,1,115,brass); }
    for(const [x,y] of [[64,49],[192,37]]){
      box(x,0,1,y,ink);box(x-3,y-2,7,5,ink);
      for(let i=0;i<7;i++) box(x-5-i,y+2+i,11+i*2,1,wood);
      box(x-11,y+8,23,2,brass);oval(x,y+11,4,3,ivory);glow(x,y+11,20,'#ffc771a1');
    }
    deskEdge(113);
    box(25,124,206,5,'#1913388c');
    box(26,73,204,52,ink);box(28,74,200,49,wood);box(29,74,198,2,brass);
    const glyphs={2:[7,1,7,4,7],4:[5,5,7,1,1],5:[7,4,7,1,7],6:[7,4,7,5,7],7:[7,1,2,2,2],9:[7,5,7,1,7]};
    for(const [i,x,count] of [[0,62,'79'],[1,128,'64'],[2,194,'52']]){
      box(x-30,79,60,40,ink);box(x-28,80,56,1,brass);
      for(let k=0;k<3;k++){
        box(x-21+k*3,84+k*3,36,15,k%2?'#af7ba2':'#e7ac8b');
        box(x-21+k*3,84+k*3,36,1,ivory);
      }
      const progress=ease((t-[0,1.42,.69][i])/.88);
      const y=round((1-progress)*42+progress*91);
      envelope(x,y,ivory);
      box(x-28,95,56,22,i===1?'#a54159':'#413353');
      box(x-28,95,56,2,brass);
      box(x-15,99,30,16,'#cf8966');box(x-14,100,28,14,ivory);
      for(let j=0;j<2;j++)glyphs[count[j]].forEach((row,k)=>{
        for(let col=0;col<3;col++)if(row&(4>>col))box(x-7+j*8+col*2,102+k*2,2,2,ink);
      });
    }
    if(t>2.25){
      const y=round(51+14*(1-ease((t-2.25)/.47)));
      glow(128,y,29,'#ffbf6669');
      oval(128,y,15,15,ink);oval(128,y,13,13,'#d74850');
      box(126,y-8,4,10,ivory);box(126,y+5,4,3,ivory);
      for(const sign of [-1,1]) for(let k=0;k<2;k++){
        const x=128+sign*(19+k*5);
        if(t>2.6+k*.21) box(x,y-5+k,2,11-2*k,gold);
      }
    }
    plant(13,129,day);plant(242,129,day);
  }
  function signIn(t) {
    waterfront(t,32,['#0d1c3b','#116184','#39a8b1','#f7bc9b'],['#4289a0','#27658a','#1a3458'],['#4ab1c3','#296c90','#17274a']);
    const mint='#8ef8d4',done=ease((t-2.54)/.44);
    deskEdge(112);
    // From the authenticator on the phone to a successful sign-in.
    box(104,117,134,5,'#26163173');box(109,25,124,89,ink);
    box(112,23,118,92,ink);box(113,28,116,77,'#799bbc');
    box(116,31,110,71,'#172d50');box(116,31,110,8,'#36577c');
    for(let i=0;i<3;i++)box(120+i*5,34,3,2,[gold,ivory,mint][i]);
    box(133,34,79,2,'#567ea5');
    box(101,111,140,5,ink);box(104,116,134,2,ink);
    box(101,111,140,2,'#c3def1');box(157,111,27,2,'#7488a1');
    glow(171,60,30,done?'#41ffd549':'#81beff47');
    padlock(171,61,done);
    for(let i=0;i<6;i++){
      const x=143+i*10;
      box(x,84,7,9,'#456483');
      if(t>1.28+.194*i) oval(x+3,88,2,2,mint);
    }
    box(40,121,56,4,'#221432a8');
    box(42,45,50,75,ink);box(46,41,42,83,ink);
    box(45,47,44,70,'#77a9ca');box(47,49,40,66,'#133053');
    box(61,44,12,1,'#77a9ca');box(59,119,16,1,'#77a9ca');
    oval(67,72,14,14,done?mint:foam);oval(67,72,11,11,'#183857');
    if(done)check(67,72,mint);
    else {
      line(67,72,67+7*sin(t*3),72-7*Math.cos(t*3),gold,2);
      oval(67,72,2,2,ivory);
    }
    for(let i=0;i<6;i++)box(51+i*6,95,3,4,mint);
    box(56,106,22,2,'#729ec1');
    if(t>.49&&t<2.7) {
      const p=ease((t-.49)/2.04),x=round(93+42*p);
      for(let i=0;i<4;i++)box(x-4*i,88,2,2,mint);
      glow(x,88,7,'#88ffbeaf');spark(x,88,ivory);
    }
    if(t>3) {spark(151,48,ivory);spark(193,62,mint);}
    plant(20,128,day);
  }
  function replyTest(t) {
    waterfront(t,209,['#17133a','#5e4298','#c477af','#ffc387'],['#93609f','#543e79','#30284d'],['#dc869d','#684485','#261c53']);
    // Compare the proposed reply with the pinned note, then keep the
    // direct lesson path and remove the detour to the missing email.
    const mint='#85f3d2',red='#f65d68',fixed=ease((t-2.5)/.53);
    for(const x of [5,160,246]){box(x,0,5,104,ink);box(x,0,1,104,'#eaae92');}
    box(0,99,256,7,ink);box(0,99,256,1,'#f5ae89');
    deskEdge(106);
    // A lamp over the editor's desk.
    box(30,0,2,30,ink);box(26,24,10,7,ink);
    for(let i=0;i<12;i++)box(24-i,29+i,14+2*i,1,'#744064');
    box(12,39,38,3,ink);box(14,41,34,2,gold);
    oval(31,44,6,3,ivory);glow(31,44,32,'#ffbb6494');
    box(48,124,129,5,'#2c16477a');
    box(88,93,38,22,ink);box(92,97,30,16,'#6b5885');
    box(72,112,70,6,ink);box(75,112,64,2,'#ceb0ba');
    box(49,20,114,80,ink);box(52,17,108,86,ink);
    box(52,21,108,78,'#957eab');box(53,20,106,74,'#d5bdd1');
    box(54,20,104,2,'#fff1d4');box(56,25,100,65,ink);
    box(59,28,94,59,'#1d294b');box(59,28,94,9,'#474772');
    for(let i=0;i<3;i++)box(63+i*5,31,3,3,[red,gold,mint][i]);
    box(81,31,60,2,'#7e7cb3');
    box(141,94,8,2,mint);
    const reveal=ease(t/.78);
    box(65,43,81,37,'#fff3d6');box(69,79,7,4,'#fff3d6');
    for(let i=0;i<3;i++)box(72,49+i*6,[51,64,43][i]*reveal,2,'#59466a');
    const extra=round(62*ease((t-.64)/.52)*(1-fixed));
    if(extra) box(72,70,extra,3,'#a86367');
    if(t>1.64 && extra) box(70,71,(extra+4)*ease((t-1.64)/.6),1,'#d72a40');
    // The pinned reference only takes the reader back to the envelope.
    const noteY=round(48+fixed*6);
    box(175,noteY+3,48,41,'#2919428c');
    box(172,noteY,48,40,'#ffcf93');box(172,noteY,48,2,ivory);
    oval(196,noteY+1,4,4,ink);oval(196,noteY,3,3,red);
    envelope(196,noteY+21,ivory);
    if(t>1.3) {
      const p=ease((t-1.3)/.42);
      line(181,noteY+10,181+29*p,noteY+10+22*p,red,2);
      line(210,noteY+10,210-29*p,noteY+10+22*p,red,2);
    }
    if(fixed){
      const x=round(142-10*fixed);
      oval(x,72,10,10,'#17776c');check(x,72,ivory);
      if(t>3.13){spark(x+9,60,mint);spark(x-12,82,foam);}
    }
    box(52,118,111,12,ink);
    for(let k=0;k<3;k++)for(let i=0;i<17;i++){
      const pressed=(t<1.19 || (t>2.38&&t<3.12)) && Math.floor(t*24)%17===i && k===i%3;
      box(57+i*6,120+k*3,5,2,pressed?mint:'#d6afbb');
    }
    box(88,126,34,2,ivory);plant(26,121,day);
    // Open lesson book with a numbered tab.
    box(171,114,65,12,ink);box(173,113,61,10,'#b4746c');
    for(let i=0;i<30;i++){
      const y=104-round(4*sin(i*.11));
      box(174+i,y,1,16,ivory);box(233-i,y,1,16,'#ffe1b5');
      for(let j=0;j<3;j++)if(i>3&&i<25)box(174+i,y+4+j*4,1,1,'#ba7f70');
    }
    box(215,101,12,21,'#754b96');box(220,105,2,10,ivory);
    box(219,106,2,2,ivory);box(218,114,6,1,ivory);
  }
  return {fix,pier,archive,lighthouse,triage,signIn,replyTest};
  }

  // Keep the inline project SVGs as the no-script fallback. Use the final
  // drawing for reduced motion and while a picture is out of view.
  for (const art of document.querySelectorAll('#work [data-picture]')) {
    const screen = document.createElement('canvas');
    screen.width = 256;
    screen.height = 144;
    screen.setAttribute('aria-hidden', 'true');
    const context = screen.getContext('2d');
    if (!context) continue;
    const painter = () => scenesFor(context,document.documentElement.dataset.theme==='day')[art.dataset.picture];
    let paint = painter();
    document.addEventListener('harbourtheme', () => {
      paint = painter();
      if (!animation) settle();
    });
    const duration = 4.2;
    let animation = 0;
    function settle() {
      if (animation) cancelAnimationFrame(animation);
      animation = 0;
      paint(duration);
    }
    function play() {
      if (motion.matches || document.hidden) return;
      if (animation) cancelAnimationFrame(animation);
      let start, previous = -100;
      function tick(now) {
        if (start === undefined) start=now;
        const time = Math.min(duration, (now-start)/1000);
        if (now-previous >= 32 || time === duration) {
          paint(time);
          previous=now;
        }
        animation = time === duration ? 0 : requestAnimationFrame(tick);
      }
      animation=requestAnimationFrame(tick);
    }
    settle();
    loaded.then(() => { if (!animation) settle(); });
    const trigger = document.createElement('button');
    trigger.type='button';
    trigger.className='art-replay';
    trigger.setAttribute('aria-label','Replay animation for '+art.closest('.project').querySelector('h3').textContent);
    const mark = document.createElement('span');
    mark.className='rerun';
    mark.setAttribute('aria-hidden','true');
    mark.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 10a8 8 0 1 1 .6 6M4.5 4v6h6"/></svg>';
    trigger.append(mark);
    trigger.addEventListener('pointerenter', event => {
      if (event.pointerType==='mouse' && !animation) play();
    });
    trigger.addEventListener('click', play);
    art.replaceChildren(screen, trigger);
    art.classList.add('postcard');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < .28) {
          if (animation) settle();
        } else if (!animation) play();
      }, {threshold:.28});
      observer.observe(art);
    }
    motion.addEventListener('change',settle);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animation) settle();
    });
  }
})();

// The same buildings catch light from the east. Only the short change of
// time needs intermediate colours. Cache those colours once per frame.
const harbourLight = (() => {
  const daylight = {
    // Sky, high cirrus, sun and three receding headlands.
    '#080d20':'#a8ddfa','#141a39':'#7dc7f1','#293064':'#88cff8',
    '#554985':'#a4e0fc','#a968a0':'#c6effe','#ee8d93':'#e2f7fd',
    '#ffc592':'#ffedd0','#ffe3ae':'#fff5d4','#ffa57089':'#fff6cdb0',
    '#ffb36791':'#fff4b7a0','#ffdc98':'#fff1a2','#fff1bc':'#fffde0','#fff6c747':'#fff5b3ad',
    '#ae6289':'#b9d8d9','#714b81':'#87baca','#433d6b':'#5188a4',
    '#39284e':'#315579','#ffd19b94':'#fffff792',
    // Distant skyline and lotus tower.
    '#473961':'#85a7be','#352f5b':'#a3c3ce','#303262':'#729eb6',
    '#ff9c855c':'#fff2cfcc','#ffc69797':'#fff8e74d','#2b2554':'#688ca6',
    '#be698b':'#fcf0d6','#472c62':'#557394','#493055':'#626f93',
    '#ad5290':'#c46575','#262446':'#6196a4','#ac78a3':'#8dc3c7','#ffbc82':'#f2e7c3',
    '#f59884':'#fff1dc','#6864a0':'#6aacc3',
    // Lagoon, foam and the shadow of the boat.
    '#f8a29c':'#87dfec','#936199':'#50c5db','#474780':'#2699c2',
    '#2a3262':'#247697','#121932':'#1f5a7b','#090e1d':'#244967',
    '#ffdfb49c':'#ffffefdf','#ffcc8ea5':'#fff7d9bb','#95b1ee48':'#ddfff47a',
    '#301e514b':'#13679d45','#fff4be':'#fffef7','#ffd69172':'#ffffedcc',
    '#ffdab2':'#fffbed','#c87c96':'#187ca8','#ffc996aa':'#dbf2ecac',
    // Sunlit rocks, lighthouse and ferry lights.
    '#262852':'#5b827b','#202144':'#3f6670','#dc9ca1':'#d6fffa','#ffaca6':'#84e2e7',
    '#fff8c34d':'#fff8c300','#66528f':'#b34047','#f17c82':'#f65342',
    '#a8b1e5':'#b6d0e2','#fff1c9':'#fffbed','#372658':'#c54539',
    '#ffcb81':'#abdef1','#fffadd':'#defbfe','#ffe68d98':'#ffe68d00',
    // Foliage, overhead lights, terracotta roofs, arch and window glass.
    '#0d1128':'#23605b','#48304c':'#bc7755','#e59b67':'#9c6147',
    '#ffb35b88':'#ffb35b00','#ffb74a8a':'#ffb74a00','#ffab5f3f':'#ffab5f00',
    '#ffbb6d49':'#ffbb6d00','#191931':'#7aa4b2','#68334c':'#da8b72',
    '#cd746b':'#e7f0df','#795f92':'#508197','#0d1024':'#2a6a61',
    '#8b334a':'#8d2632','#c26b51':'#fff2c8','#ffdf98':'#2c5e79','#ffd298':'#83c2cd',
    '#f0b08b':'#ffedd0','#ffca86':'#dc4436',
    '#644468':'#638d9a','#bf7990':'#ffefd7','#b35276':'#d33f40',
    '#302240':'#f3b38c','#211932':'#d98569','#41416b':'#e06b54','#313057':'#b8423b',
    '#bf939c':'#ffe4ab','#8a455b':'#a35545','#fcaf7b':'#a9dce4','#835275':'#bf7951',
    '#417fba':'#208dcc','#5a3451':'#eab78a','#79445c':'#ffdfae','#ee9a78':'#fff6d6',
    '#784157':'#fed392','#914857':'#e1996b','#ffb966':'#90d5ea','#fc9172':'#4e8cac',
    '#ffcb7f':'#71b6ce','#ce7473':'#40738f','#ffb480':'#8acee1','#c77684':'#fff4cc',
    '#262343':'#96c7bc','#ce738b':'#e9ffeb','#735176':'#43748a','#2f294e':'#295365',
    '#ff55559d':'#ff555528','#64b9ff89':'#64b9ff2d','#ff607090':'#ff607035',
    // Foreground, sail, and the white paper below the harbour.
    '#090d20':'#21354c','#12132f':'#243e57','#1a2041':'#335a72','#fff0be':'#fff9db',
    '#ff907d':'#f65147','#c07658':'#d38a59','#2c3156':'#457597','#394466':'#596f85',
    '#ad6362':'#d89162','#0c102500':'#faf9f600','#0c1025':'#faf9f6'
  };
  const rgba = hex => [1,3,5,7].map(i => parseInt(hex.slice(i,i+2) || 'ff',16));
  const ramps = Object.entries(daylight).map(([key,end]) => [key,rgba(key),rgba(end)]);
  const mixed = Object.create(null);
  let palette = null;
  function set(level) {
    if (level===0 || level===1) {
      palette = level ? daylight : null;
      return;
    }
    palette = mixed;
    for (const [key,from,to] of ramps) {
      mixed[key]='#'+from.map((v,i)=>Math.round(v+(to[i]-v)*level).toString(16).padStart(2,'0')).join('');
    }
  }
  return {set, colour: value => palette && typeof value==='string' ? palette[value] || value : value};
})();

(() => {
  // A visitor can read, email or open any case without starting the animation.
  const bay=document.querySelector('.bay');
  const canvas=bay.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)return;
  const toggle=bay.querySelector('.sea-motion');
  const {min,max,round,floor,abs,PI,sin,cos,sqrt}=Math;
  const midnight='#090d20',ink='#12132f',navy='#1a2041',cream='#fff0be',
    rose='#ff907d',sunlight='#ffcb81',shell='#f4c0b0',blue='#8fceff';
  let W,H,top,horizon,sunX,sunY,sunTravel,portrait,seed,anchors;
  let paused=false,visible=true,focus='',anim=0,time=0,last=0;
  const themeLevel=()=>document.documentElement.dataset.theme==='day'?1:0;
  let day=themeLevel(),target=day,origin=day,dawnStart=0;
  const colour=harbourLight.colour;
  const rnd=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return floor(n*seed/4294967296)};
  // Scale the small waterfront sprites on the pixel grid. A fractional canvas
  // transform blends adjacent colours, especially on one-pixel window frames.
  let spriteScale=1;
  function b(x,y,w,h,c){
    ctx.fillStyle=colour(c);
    if(spriteScale===1){
      ctx.fillRect(round(x),round(y),round(w),round(h));
      return;
    }
    const left=round(x*spriteScale),upper=round(y*spriteScale);
    ctx.fillRect(left,upper,max(1,round((x+w)*spriteScale)-left),max(1,round((y+h)*spriteScale)-upper));
  }
  function line(x,y,x1,y1,c,w=1){
    const n=max(1,round(max(abs(x-x1),abs(y-y1))));
    for(let j=0;j<=n;j++)b(x+(x1-x)*j/n,y+(y1-y)*j/n,w,w,c);
  }
  function oval(x,y,rx,ry,c){
    for(let j=-ry;j<=ry;j++){
      const a=round(rx*sqrt(1-j*j/(ry*ry)));
      b(x-a,y+j,a*2+1,1,c);
    }
  }
  function grad(y,y2,...colors){
    const g=ctx.createLinearGradient(0,y,0,y2);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),colour(c)));
    b(0,y,W,y2-y,g);
  }
  function light(x,y,r,c){
    c=colour(c);
    const cx=x*spriteScale,cy=y*spriteScale;
    const g=ctx.createRadialGradient(cx,cy,0,cx,cy,r*spriteScale);
    g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');
    b(x-r,y-r,r*2,r*2,g);
  }
  function star(x,y,c,n=2){b(x-n,y,n*2+1,1,c);b(x,y-n,1,n*2+1,c)}
  function at(x,y,z=1){ctx.save();ctx.translate(round(x),round(y));spriteScale=z}
  function done(){spriteScale=1;ctx.restore()}
  // Rim light follows each bank of clouds, broken up with high wisps.
  function clouds(x,y,w,h,fill,rim){
    for(let i=0;i<w;i++){
      const u=i/w,profile=sin(PI*u)**.7*(.78+.25*sin(u*15)+.12*sin(u*29+1.6)+.04*cos(u*88));
      const rise=round(h*profile);
      b(x+i,y-rise,1,1+rise,fill);
      b(x+i,y-rise,1,1,rim);
      if(i%11<7)b(x+i,y-round(rise*.37),1,1,rim+'55');
    }
    for(let i=0;i<8;i++)b(x-9+rnd(w),y+rnd(6),3+rnd(19),1,rim+'9c');
  }
  // Stepped cloud banks. Each lobe shares a flat base and a shaded underside.
  function cumulus(x,y,k,flip=1){
    at(x,y);ctx.scale(k*flip,k);
    const lobes=[[-48,5,14,6],[-35,0,15,11],[-22,-4,13,13],[-3,-10,19,19],[13,-4,15,14],[31,0,13,9],[43,4,14,6]];
    for(const [u,v,rx,ry] of lobes)oval(u,v,rx,ry,'#fffdf2');
    for(const [u,v,rx,ry] of lobes){
      oval(u-3,v+4,rx-3,ry-3,'#e8f7fb');
      oval(u-4,v+7,rx-5,ry-6,'#cbe7f6');
    }
    for(const [u,v,rx,ry] of [[-32,6,18,6],[-20,3,9,7],[-10,6,10,7],[5,2,14,9],[17,4,9,6],[31,7,12,6]]){
      oval(u,v,rx,ry,'#fffcf0');oval(u-2,v+2,rx-2,ry-2,'#e6f2f4');
    }
    b(-58,9,109,3,'#fff8e9');b(-38,12,86,2,'#fee6ce');
    b(-56,16,54,1,'#fffffc');b(16,17,20,1,'#fff7e6');b(-68,6,27,1,'#fffcf5');
    done();
  }
  function marineAir(t){
    const offset=round(7*sin(t*.068));
    const s=portrait?.62:1;
    cumulus(sunX+round(91*s)+offset,sunY+round(12*s),s,-1);
    cumulus(sunX-round(88*s)+offset,sunY+round(8*s),s*.85);
    cumulus(sunX-round(33*s)-offset,horizon-25,s*.52,-1);
    cumulus(sunX+round(33*s)-offset,horizon-18,s*.4);
    if(!portrait){
      cumulus(round(.48*W)+offset,sunY-47,.5);
      cumulus(round(.96*W)+offset,sunY-46,.62,-1);
    }
  }
  function dayDetails(t) {
    // A second sail on the far side of the bay.
    const x=sunX+round((portrait?28:48)+5*sin(t*.14)),y=horizon+9;
    b(x-4,y,8,1,'#274b63');b(x,y-9,1,9,'#486e86');
    for(let i=1;i<=7;i++)b(x-round(i*.51),y-8+i,round(i*.51),1,'#fffef0');
    b(x-5,y+1,12,1,'#ebffff');b(x-4,y+3,5,1,'#d2ffff');
    // Short reflected glints. No extra timers while the scene is paused.
    for(let i=0;i<12;i++){
      const phase=sin(t*2+i*7.9);
      if(phase>.56)star(round(W*.56+(i*37)%(W*.31)),horizon+13+(i*7)%45,'#fffef9',phase>.95?2:1);
    }
  }
  function planters(){
    // Low clusters of sea grape and coral flowers along the front of the promenade.
    seed=209;
    for(const [u,w] of [[.012,15],[.22,10],[.50,18],[.547,12],[.825,8],[.99,14]]){
      const x=round(u*W),y=216;
      for(let i=-w;i<=w;i++){
        const h=round((w-abs(i))*.67)+rnd(6);
        b(x+i,y-h,2,h+4,'#22555a');
        b(x+i,y-h,2,3,rnd(2)?'#40866a':'#448060');
        if(rnd(3)===0)b(x+i,y-h,2,1,'#abca68');
        if(rnd(7)===0){b(x+i,y-h-1,3,3,'#e84e48');b(x+i+1,y-h-2,2,2,'#ffb270')}
      }
    }
  }
  function sky(t){
    const sunset=portrait?98:76;
    sunY=round(sunset-day*sunTravel);
    const night=1-day;
    seed=336;
    const tone=portrait?77:36;
    grad(top,tone,'#080d20','#141a39','#293064');
    grad(tone,horizon+1,'#293064','#554985','#a968a0','#ee8d93','#ffc592','#ffe3ae');
    light(sunX,sunY,104,'#ffa57089');
    ctx.globalAlpha=night;
    for(let i=0;i<W*.39;i++){
      const x=rnd(W),y=top+rnd(max(1,round((horizon-top)*.7)));
      const c=sin(t*1.5+i)>.3?'#fff4d8bf':'#e5d4ff7d';
      if(i%23===0)star(x,y,c,1);else b(x,y,1,1,c);
    }
    ctx.globalAlpha=1;
    const r=round((portrait?15:23)-day*(portrait?2:3));
    light(sunX,sunY,r*3,'#ffb36791');
    oval(sunX,sunY,r,r,'#ffdc98');oval(sunX,sunY-1,r-1,r-1,'#fff1bc');
    light(sunX,sunY,r*1.5,'#fff6c747');
    ctx.globalAlpha=night;
    const edge=portrait?20:50;
    clouds(sunX+edge,portrait?81:54,88,18,'#66487d','#e68da4');
    clouds(sunX-(portrait?111:159),sunY+3,portrait?84:113,13,'#995985','#fc9d99');
    clouds(sunX+13,sunY+21,95,16,'#c16c90','#ffbc91');
    clouds(sunX-(portrait?80:97),horizon-18,69,7,'#ec8794','#ffcc98');
    if(!portrait){
      clouds(W*.43,46,76,10,'#514576','#b06f99');
      clouds(W*.32,74,67,8,'#765082','#d08ba2');
      clouds(sunX+34,17,99,17,'#252758','#805390');
    }
    ctx.globalAlpha=day;
    if(day>0)marineAir(t);
    ctx.globalAlpha=1;
    for(let i=0;i<14;i++){
      const x=sunX-64+rnd(110),y=sunY-14+rnd(44);
      b(x,y,4+rnd(26),1,'#ffd19b94');
    }
    for(const [dx,dy,z] of [[-19,-19,1],[-9,-25,2],[-36,-22,1]]){
      const x=sunX+dx+round(day*(5*sin(t*.19)-6)),y=sunY+dy+round(day*(3*sin(t*.42+dx)+5));
      line(x-z*2,y,x,y+z,'#39284e');line(x,y+z,x+z*2,y-1,'#39284e');
    }
    // Layered headlands recede into the open water.
    for(let i=0;i<3;i++){
      for(let x=0;x<W;x++){
        const fade=min(1,abs(x-sunX)/(portrait?50:82)),y=horizon-(3-i)*3;
        const crest=round((11+sin(x*.12+i)*3+5*cos(x*.049+i*1.67)+2*sin(x*.31))*fade);
        b(x,y-crest+i*2,1,crest+16,['#ae6289','#714b81','#433d6b'][i]);
      }
    }
  }
  function town(){
    seed=538;
    // Dense coastal skyline with the profile of a lotus-shaped tower.
    const east=round(W*(portrait?.43:.52));
    for(let x=-4;x<east;){
      const w=5+rnd(10),bottom=horizon+2;
      const h=9+rnd(15)+round(8*cos(.03*x));
      const c=['#473961','#352f5b','#303262'][rnd(3)];
      b(x,bottom-h,w,h,c);b(x+w-2,bottom-h,2,h,'#ff9c855c');
      if(rnd(2))b(x+2,bottom-h-3,w-4,3,c);
      for(let j=0;j<5;j++)if(rnd(2))b(x+2+rnd(w-3),bottom-rnd(max(1,h-3)),2,1,'#ffc69797');
      x+=w+2;
    }
    const mast=east-14;
    b(mast-1,horizon-46,3,44,'#2b2554');
    b(mast+1,horizon-33,1,30,'#be698b');b(mast,horizon-57,1,15,'#472c62');
    oval(mast,horizon-39,6,5,'#493055');b(mast-5,horizon-43,11,2,'#f28491');
    b(mast-4,horizon-42,9,1,cream);b(mast,horizon-57,1,1,rose);
    for(let i=-1;i<=1;i++)line(mast,horizon-33,mast+i*6,horizon-39,'#ad5290');
    for(let x=0;x<east+9;x+=6){
      const y=horizon-rnd(8);
      b(x,y,7,12,'#262446');b(x+1,y+2,2,1,peach());
    }
    function peach(){return rnd(2)?'#ffbc82':'#ac78a3'}
    for(let x=round(W*.88);x<W;x+=8){
      const y=horizon-10-rnd(22)-round((x-W*.88)*.5);
      b(x,y,9,horizon-y+2,navy);
      for(let i=y+3;i<horizon;i+=4)b(x+1+rnd(3),i,3,1,rnd(2)?'#f59884':'#6864a0');
    }
  }
  function water(t){
    seed=267;
    grad(horizon,230,'#f8a29c','#936199','#474780','#2a3262','#121932','#090e1d');
    b(0,horizon,W,1,'#ffdfb49c');
    for(let i=0;i<W*1.3;i++){
      const x=rnd(W),y=rnd(85),shift=round(1.4*sin(i+t*1.48));
      const hot=abs(x-sunX)<6+y*.34;
      b(x+shift,y+horizon,2+rnd(9),1,hot?'#ffcc8ea5':i%2?'#95b1ee48':'#301e514b');
    }
    for(let i=0;i<92;i++){
      const depth=rnd(58),side=round(sin(i*23.7)*(2+depth*.26));
      b(sunX+side+sin(i+t),depth+horizon,2+rnd(7),1,depth<16?'#fff4be':'#ffd69172');
    }
    if(day){ctx.globalAlpha=day;dayDetails(t);ctx.globalAlpha=1}
    // One boat crossing the reflection is the main motion at rest.
    const x=round(sunX-15+17*sin(.126*t)),y=horizon+29+round(sin(t*1.6));
    b(x-8,y,17,2,ink);b(x-6,y+2,12,1,ink);b(x,y-17,1,18,ink);
    for(let j=1;j<=13;j++){
      b(x+1,y-15+j,round(j*.45),1,cream);
      b(x-round(j*.52)-1,y-13+j,round(j*.52),1,rose);
    }
    b(x+1,y-17,4,2,rose);b(x-10,y+3,18,1,'#ffdab2');
    for(let i=0;i<8;i++)b(x-6+rnd(6),y+4+i,3+rnd(8),1,i%2?'#c87c96':'#ffc996aa');
  }
  function beacon(t){
    const [x,y]=anchors.monitor;
    at(x,y);
    for(let j=0;j<11;j++){
      const r=9+j*2+2*sin(j);
      b(-r,j,2*r,1,j<4?'#262852':'#202144');
    }
    b(-27,11,56,2,'#dc9ca1');b(-14,15,21,1,'#ffaca6');
    const radius=day===1&&focus!=='monitor'?0:portrait?54:86;
    for(let j=0;j<radius;j++){
      const r=j/radius;
      const y=-39+round(j*(.08+.22*sin(.42*t)));
      b(j,y-1-r*6,1,2+r*12,focus==='monitor'?'#ffe89a8f':'#fff8c34d');
    }
    for(let j=0;j<30;j++){
      const w=4+floor(j/10);
      b(-w,j-28,2*w+1,1,midnight);
      const stripe=j>9&&j<16;
      b(1-w,j-28,2*w-1,1,stripe?'#66528f':'#a8b1e5');
      b(0,j-28,w-1,1,stripe?'#f17c82':'#fff1c9');
    }
    b(-1,-5,3,7,ink);b(-1,-17,2,3,ink);
    b(-8,-30,17,3,ink);b(-6,-41,13,11,navy);b(-4,-40,9,8,sunlight);
    b(-2,-39,5,6,'#fffadd');b(-8,-42,17,2,ink);
    for(let j=0;j<6;j++)b(-6+j,-43-j,13-2*j,1,'#372658');
    b(0,-52,1,5,ink);b(0,-53,1,1,rose);
    light(0,-36,focus==='monitor'?40:17,'#ffe68d98');
    done();
  }
  function lights(x,X,y,dip){
    for(let i=0;i<=X-x;i++){
      const j=y+round(dip*sin(i*PI/(X-x)));
      b(x+i,j,1,1,midnight);
      if(i%7===2){b(x+i,j+1,1,3,'#e59b67');b(x+i,j+2,2,2,cream);light(x+i,j+3,4,'#ffb35b88')}
    }
  }
  function palm(x,y,h,lean){
    const dim='#0d1128';
    let tip=x;
    for(let j=0;j<h;j++){
      tip=round(x+lean*sin(j/h*1.6));
      b(tip,y-j,1+round(4-3*j/h),1,dim);
      if(day){ctx.globalAlpha=day;b(tip+1,y-j,2,1,'#925954');ctx.globalAlpha=1}
      if(j%6===0)b(tip,y-j,2,1,'#48304c');
    }
    const z=y-h;
    for(const dir of [-1,1]){
      for(const [n,dy] of [[.53,.26],[.45,.03],[.24,-.18],[.28,.36]]){
        const length=round(h*n);
        for(let j=0;j<length;j++){
          const u=j/length,a=tip+j*dir,q=z+dy*h*u-sin(PI*u)*h*.13;
          b(a,q,2,2,dim);
          if(day){ctx.globalAlpha=day;b(a,q,1,1,j%3?'#69a76c':'#e0d47b');ctx.globalAlpha=1}
          if(j%2===0){
            const end=q+2+rnd(7)*(1-u)+u*3;
            line(a,q,a-dir*(2+u*4),end,dim);
            if(day){
              ctx.globalAlpha=day;
              line(a-dir,q+1,a-dir*(3+u*4),end-1,j%4?'#397958':'#509a64');
              ctx.globalAlpha=1;
            }
          }
        }
      }
    }
  }
  function train(t){
    // The bridge ends at the hillside. Clip every carriage, its lamps and
    // the gaps between them to the same portal in both directions.
    const end=round(W*(portrait?.445:.467)),y=portrait?151:160;
    const gap=portrait?27:36,body=gap-2,windowCount=portrait?4:6;
    const leg=11,travel=8.75;
    const clock=t+2.55,returning=floor(clock/leg)%2===1;
    const front=round((end+gap*3+14)*min(1,clock%leg/travel))-6;
    for(let j=5;j<end;j+=26){
      b(j,y,4,27,navy);line(j-5,y,j,y+6,ink,2);line(j+7,y,j+2,y+6,ink,2);
    }
    b(0,y,end,4,ink);b(0,y+1,end,1,'#644468');
    ctx.save();
    ctx.beginPath();ctx.rect(0,y-16,end,16);ctx.clip();
    if(returning){ctx.translate(end,0);ctx.scale(-1,1)}
    for(let car=0;car<3;car++){
      const nose=front-gap*car,tail=nose-body;
      if(nose<-6||tail>end)continue;
      b(tail-2,y-4,gap,2,midnight);
      b(tail+3,y-2,4,2,midnight);b(nose-7,y-2,4,2,midnight);
      b(tail,y-10,body,8,'#8b334a');
      b(tail+1,y-11,body-3,1,'#f0b08b');
      b(tail+1,y-9,body-2,5,'#c26b51');
      b(tail,y-5,body,1,'#ffca86');
      for(let i=0;i<windowCount;i++){
        const left=tail+2+5*i;
        b(left,y-9,4,4,ink);
        b(left,y-8,3,3,i===1&&car===1?'#ffd298':'#ffdf98');
      }
      b(nose-3,y-9,2,4,'#ffdf98');
      if(!car){
        b(nose-1,y-6,2,4,'#b34540');b(nose-1,y-5,2,2,'#fff7cb');
        light(nose,y-4,6,'#ffeb9c78');
      }else if(car===2)b(tail,y-4,2,2,'#ff594c');
    }
    ctx.restore();
    // A stone cutting hides the train before the lighthouse.
    b(end,y-13,7,16,midnight);
    b(end-2,y-14,11,2,'#644468');b(end-1,y-12,2,12,ink);
    b(end+2,y-12,5,12,navy);
    b(end+5,y-15,13,24,'#262852');b(end+7,y-18,7,4,'#262852');
    b(end+11,y-12,10,34,'#202144');b(end+1,y-14,8,1,'#bf939c');
    if(day){
      ctx.globalAlpha=day;
      b(end+6,y-17,10,6,'#407b67');b(end+9,y-19,5,4,'#539261');
      b(end+10,y-19,3,1,'#bfd56d');b(end+5,y-16,4,2,'#98bd60');
      ctx.globalAlpha=1;
    }
  }
  function block(x,y,w,h,c){
    b(x,y,w,h,midnight);b(x+2,y+2,w-4,h-4,c);b(x+2,y+2,w-4,1,'#c77684');
  }
  function windowPane(x,y,w,h,hot){
    b(x-1,y-1,w+2,h+2,midnight);
    b(x,y,w,h,hot?'#ffdc88':'#ce7473');b(x+1,y+1,w-2,h-2,hot?'#fff0bb':'#ffb480');
    b(x+floor(w*.5),y,1,h,navy);b(x,y+3,w,1,navy);
    light(x+w*.5,y+h*.4,w*1.1,hot?'#ffc3668f':'#ffab5f3f');
  }
  function lounge(){
    const [x,y]=anchors.build;
    const hot=focus==='build';
    at(x,y,portrait?.78:1);
    block(-31,-31,63,32,'#302240');
    for(let i=0;i<6;i++)b(-29,-27+i*4,59,1,'#211932');
    for(let j=0;j<21;j++){
      const w=round((21-j)*1.68);
      b(-w,-30-j,w*2+1,2,midnight);b(-w+3,-30-j,w*2-5,1,j%4?'#41416b':'#313057');
      b(-w,-30-j,3,1,'#bf939c');
    }
    b(-35,-29,71,3,ink);
    if(day){
      ctx.globalAlpha=day;
      for(let j=1;j<20;j++)b(round(1.68*j)-1,j-50,3,1,'#ffd097');
      b(-35,-29,71,1,'#f9bf8a');ctx.globalAlpha=1;
    }
    for(let i=-31;i<33;i+=5){b(i,-27,2,2,cream);light(i,-26,4,'#ffb74a8a')}
    b(-24,-22,15,23,midnight);b(-22,-21,11,21,hot?'#ffdf94':'#8a455b');
    b(-21,-20,9,7,hot?cream:'#fcaf7b');b(-14,-11,2,1,cream);
    windowPane(-3,-19,27,15,hot);
    for(let j=0;j<3;j++){
      const a=j*8;
      oval(a+1,-10,2,2,ink);b(a-1,-8,6,4,ink);
    }
    oval(0,-36,9,9,midnight);oval(0,-36,7,7,'#417fba');
    for(let i=0;i<9;i++)b(i-4,-35-round(i*.39),1,max(1,round(i*.7)),cream);
    b(1,-38,1,3,'#b3dafb');
    b(-32,-1,67,3,'#835275');b(-37,2,76,4,ink);
    for(let j=-31;j<36;j+=17)b(j,5,4,10,midnight);
    done();
  }
  function library(){
    const [x,y]=anchors.manage,hot=focus==='manage';
    at(x,y,portrait?.82:1);
    block(-35,-41,71,43,'#5a3451');
    for(let i=-33;i<=33;i+=4)b(i,-38,1,39,'#79445c');
    b(-38,-42,77,4,ink);b(-36,-41,72,1,'#ee9a78');
    oval(0,-33,24,24,ink);oval(0,-33,22,22,'#784157');oval(0,-33,19,19,navy);
    b(-23,-36,47,38,ink);b(-21,-36,43,34,'#914857');b(-19,-36,39,35,navy);
    oval(0,-32,16,16,hot?'#fff3b9':'#ffb966');b(-16,-32,33,26,hot?'#ffe6ac':'#fc9172');
    b(-16,-31,33,12,hot?cream:'#ffcb7f');
    if(day){
      ctx.globalAlpha=day;
      for(let i=0;i<5;i++)line(-12+i*4,-23,-1+i*4,-31,'#a9e1e5');
      b(-22,-36,2,31,'#ffd49e');b(20,-36,2,31,'#f5b376');ctx.globalAlpha=1;
    }
    for(let i=1;i<6;i++)line(0,-31,16*cos(i*PI/6),-31-16*sin(i*PI/6),navy);
    for(let i=-12;i<=12;i+=6)b(i,-30,1,25,navy);
    b(-17,-32,35,2,navy);b(-16,-16,32,1,navy);
    for(const a of [-31,24]){
      windowPane(a,-32,8,15,hot);windowPane(a,-13,8,10,hot);
    }
    for(const a of [-11,1,9]){oval(a,-12,2,2,ink);b(a-3,-10,7,5,ink)}
    b(-19,-6,38,5,ink);b(-36,-1,74,6,midnight);
    light(0,-25,27,hot?'#ffdf7b8a':'#ffbb6d49');
    done();
  }
  function studio(){
    const [x,y]=anchors.fix,hot=focus==='fix';
    at(x,y,portrait?.71:1);
    block(-29,-54,66,57,'#262343');
    b(-33,-55,74,4,midnight);b(-32,-54,70,1,'#ce738b');
    b(6,-62,21,7,ink);b(8,-62,18,1,rose);
    b(14,-83,1,23,ink);b(7,-77,15,1,ink);b(10,-73,10,1,ink);
    b(14,-84,1,2,rose);light(14,-83,6,'#ff55559d');
    b(-24,-47,56,30,midnight);b(-22,-45,52,25,hot?'#b47185':'#735176');
    for(let i=-20;i<=30;i+=6)b(i,-43,rnd(3)+3,19,'#2f294e');
    for(const a of [-18,9]){
      block(a,-35,16,14,'#c3b3ad');b(a+2,-33,12,8,navy);
      b(a+3,-32,10,6,a<0?'#75b2fc':hot?cream:rose);
      b(a+5,-21,6,3,midnight);
      light(a+7,-28,12,a<0?'#64b9ff89':'#ff607090');
    }
    b(-22,-20,53,2,navy);
    for(let a=-23;a<29;a+=10)windowPane(a,-12,7,9,a===7||hot);
    done();
  }
  function balcony(){
    const x=round(W*(portrait?.715:.756)),y=215;
    at(x,y,portrait?.72:1);
    // Bhagya at his laptop on the terrace, with a warm edge from the setting sun.
    b(-50,-2,101,17,midnight);b(-45,-17,99,2,ink);
    for(let i=-44;i<53;i+=10)b(i,-16,2,16,ink);
    b(1,-19,19,19,ink);b(6,-21,15,21,midnight);
    b(-5,-23,14,15,midnight);b(-4,-23,5,9,'#2c3156');
    b(0,-26,7,5,'#ab6254');
    b(-6,-36,15,12,'#261933');b(-7,-33,12,8,'#c07658');b(-8,-31,2,3,'#ffbc80');
    b(-7,-34,2,6,'#ffb87d');b(-5,-31,1,2,ink);b(-6,-27,4,1,'#87404b');
    b(-7,-39,17,7,midnight);b(-5,-41,11,4,midnight);b(1,-37,10,12,midnight);
    b(-5,-40,9,1,'#bb6865');b(-8,-38,5,3,ink);b(-6,-38,8,1,'#493354');
    b(0,-30,3,4,'#df8d5e');b(2,-25,6,4,'#392d48');
    b(-15,-14,16,3,'#e09579');b(-6,-18,8,7,ink);
    b(-34,-11,34,2,'#ad6362');b(-33,-9,32,3,midnight);b(-31,-8,3,12,midnight);
    for(let i=0;i<10;i++)b(-29+i*.31,-22+i,14,1,i===0?'#ffc796':'#394466');
    b(-21,-18,2,2,cream);b(-26,-12,19,1,'#899bd1');
    light(-12,-22,18,'#88caff42');b(-2,-3,56,4,'#201d3b');
    if(day){
      ctx.globalAlpha=day;
      b(-14,-16,5,5,'#fffcdd');b(-15,-15,2,3,'#ecf4eb');b(-13,-16,3,1,'#a86246');
      b(-30,-11,16,1,'#ffcc8a');b(-5,-40,10,1,'#e89061');
      ctx.globalAlpha=1;
    }
    done();
  }
  function paint(){
    if(!W)return;
    const t=time;
    ctx.setTransform(1,0,0,1,0,H-230);
    harbourLight.set(day);
    sky(t);town();water(t);beacon(t);
    seed=172;
    for(let x=-7;x<W*.52;){
      const w=rnd(24)+12,h=16+rnd(25);
      b(x,194-h,w,h,'#191931');b(x+2,194-h,8,2,'#68334c');
      for(let i=3;i<w-2;i+=4)for(let j=0;j<3;j++)
        if(rnd(3))b(x+i,197-h+j*6,2,2,rnd(2)?'#cd746b':'#795f92');
      x+=w;
    }
    b(0,194,W*.52,37,ink);
    train(t);
    const scale=portrait?.7:1;
    palm(round(W*.022),202,round(69*scale),7);
    palm(round(W*.251),202,round(55*scale),-3);
    palm(round(W*.493),210,round(67*scale),5);
    lights(W*.02,W*.28,177,9);lights(W*.29,W*.503,178,8);
    lounge();library();studio();
    if(!portrait)lights(W*.82,W,144,12);
    palm(W-6,214,portrait?100:130,1);
    balcony();
    seed=670;
    for(let i=0;i<W;i++){
      const y=215+round(3*sin(i*.061))-rnd(5);
      b(i,y,1,230-y,'#0d1024');
      if(i<.52*W&&i%5===1)b(i,y+1,1,1,peach());
    }
    function peach(){return rnd(3)?'#ea896c':'#ffcd82'}
    if(day){ctx.globalAlpha=day;planters();ctx.globalAlpha=1}
    grad(205+round(day*14),230,'#0c102500','#0c1025');
    if(focus){
      const [x,base]=anchors[focus];
      const raise={build:56,manage:65,monitor:56,fix:63}[focus];
      const y=round(base-raise*(portrait&&focus!=='monitor'?.78:1));
      light(x,y+18,34,'#fff3ad65');
      for(let i=0;i<6;i++)b(x-6+i,y+i,13-2*i,1,cream);
      star(x-12,y-4,cream,2);star(x+11,y+1,cream,1);
    }
  }
  function size(){
    const w=bay.clientWidth,h=bay.clientHeight;
    if(!w||!h)return;
    portrait=w<=760;
    W=portrait?round(min(345,max(282,w*.69))):round(min(645,max(456,w/2.46)));
    H=round(h*W/w);top=230-H;
    horizon=portrait?136:129;
    sunTravel=portrait?max(5,min(25,round(61-w*.091))):31;
    sunX=round(W*(portrait?.665:.744));
    anchors={build:[round(W*.135),205],manage:[round(W*.37),209],monitor:[round(W*(portrait?.53:.6)),horizon+14],fix:[round(W*.892),211]};
    canvas.width=W;canvas.height=H;paint();
  }
  function tick(now){
    anim=0;
    if(!visible||paused||motion.matches||document.hidden)return;
    const changing=day!==target;
    if(changing){
      const f=min(1,max(0,(now-dawnStart)/1100));
      day=f===1?target:origin+(target-origin)*f*f*(3-2*f);
    }
    if(!last||now-last>(changing?30:40)||changing&&day===target){
      if(last)time+=min(.12,(now-last)/1000);
      last=now;paint();
    }
    anim=requestAnimationFrame(tick);
  }
  function runBay(){
    cancelAnimationFrame(anim);last=0;
    if(motion.matches||paused||!visible||document.hidden)day=target;
    toggle.hidden=motion.matches;
    toggle.classList.toggle('still',paused);
    toggle.setAttribute('aria-label',paused?'Play harbour animation':'Pause harbour animation');
    paint();
    if(!motion.matches&&!paused&&visible&&!document.hidden)anim=requestAnimationFrame(tick);
  }
  for(const link of document.querySelectorAll('.destinations a')){
    const highlight=()=>{focus=link.dataset.case;paint()};
    const clear=()=>{focus='';paint()};
    link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')highlight()});
    link.addEventListener('pointerleave',clear);
    link.addEventListener('focus',highlight);
    link.addEventListener('blur',clear);
  }
  document.addEventListener('harbourtheme',()=>{
    origin=day;target=themeLevel();dawnStart=performance.now();runBay();
  });
  toggle.addEventListener('click',()=>{paused=!paused;runBay()});
  canvas.hidden=false;
  size();runBay();
  if('ResizeObserver' in window)new ResizeObserver(size).observe(bay);
  else window.addEventListener('resize',size);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;runBay()}).observe(bay);
  }
  motion.addEventListener('change',runBay);
  document.addEventListener('visibilitychange',runBay);
})();
