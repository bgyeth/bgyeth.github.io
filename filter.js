// Two cached pixel layers surround the moving beam. Anchor the scene to the
// real message positions, so changing the font or wrapping a line is safe.
window.createBeacon = function createBeacon(stage, motion) {
  const canvas = stage.querySelector('.seascape');
  const view = canvas.getContext('2d');
  if (!view) return;
  const coast = document.createElement('canvas');
  const front = document.createElement('canvas');
  const field = stage.querySelector('.monitor-stage');
  const rows = [...stage.querySelectorAll('[data-id]')];
  const handset = stage.querySelector('.receiver');
  const brand = new Image();
  const plane = stage.querySelector('.messenger');
  const {sin, cos, PI, round, min, max, abs, floor} = Math;
  const bound = t => min(1,max(0,t));
  const ease = t => (t=bound(t), t*t*(3-2*t));
  const ink = '#09122a', snow = '#d3f4ff', lamp = '#ffdd9d';
  let w,h,top,depth,water,sill,x,y,foot,unit,moon,compact,phone,posts,ctx,seed;
  let phase='ready', choice=1, duration=0, started, frame, lastFrame, visible=true;
  const stars=[], ripples=[];
  const rand = () => (seed = seed*16807%2147483647) / 2147483647;
  const dice = n => floor(rand()*n);
  // Day palette for this landscape. Keep the current interaction and clock.
  let day=document.documentElement.dataset.theme==='day';
  const daylight={
    '#356593':'#89b1c6','#224574':'#5b91ac','#102d54':'#307288','#88bfd9':'#d1eeff',
    '#3b6f99':'#7bc2cc','#1a4165':'#4199a1','#427fa5':'#9ee7ef','#28639a':'#50c3dc',
    '#183d69':'#258ba7','#102545':'#215f80','#070d1c':'#164256','#09090900':'#faf9f600',
    '#090909':'#faf9f6','#173455':'#317b69','#1b3154':'#34756a','#6582a3':'#97a9ba',
    '#b4d5e9':'#cde5ec','#ffefd8':'#fffdec','#72374c':'#b23e3a','#ce4755':'#d83e38',
    '#e8dadd':'#fffbed','#0c244560':'#17657d44'
  };
  function pigment(c){return day && typeof c==='string' ? daylight[c] || c : c}
  document.addEventListener('harbourtheme',()=>{
    day=document.documentElement.dataset.theme==='day';
    compose();
  });
  function box(a,b,width,height,color) {
    ctx.fillStyle=pigment(color);
    ctx.fillRect(round(a),round(b),round(width),round(height));
  }
  function dot(a,b,color) { box(a,b,1,1,color); }
  function line(a,b,c,d,color,size=1) {
    const n=max(1,abs(round(c-a)),abs(round(d-b)));
    for(let i=0;i<=n;i++) box(a+(c-a)*i/n,b+(d-b)*i/n,size,size,color);
  }
  function disc(a,b,r,color) {
    for(let j=-r;j<=r;j++){
      const u=round(Math.sqrt(r*r-j*j));
      box(a-u,b+j,2*u+1,1,color);
    }
  }
  function spark(a,b,r,color) {
    box(a-r,b,2*r+1,1,color);box(a,b-r,1,2*r+1,color);
  }
  function glow(a,b,r,color) {
    const light=ctx.createRadialGradient(a,b,0,a,b,r);
    light.addColorStop(0,color);light.addColorStop(1,color.slice(0,7)+'00');
    box(a-r,b-r,2*r,2*r,light);
  }
  function gradient(a,b,colors) {
    const fill=ctx.createLinearGradient(0,a,0,b);
    for(const [t,color] of colors) fill.addColorStop(t,pigment(color));
    return fill;
  }
  function pine(a,b,r,c,edge) {
    box(a-1,b-r*1.04,2,r*1.07,c);
    for(let j=1;j<r;j++){
      const v=j/r, d=round(r*(.012+.19*v)*(.54+.46*((v*5)%1)))+dice(2);
      box(a-d,b-r+j,2*d+1,2,c);
      if(edge && rand()<.52)box(a-d,b-r+j,1+d*.38,1,edge);
    }
  }

  function sky() {
    if(day){
      box(0,0,w,water+1,gradient(0,water,[[0,'#faf9f6'],[.58,'#e5f7ff'],[.77,'#97dbfa'],[1,'#fff5ce']]));
      const ry=round(top+.16*depth),r=round(min(depth*.077,w*.032));
      glow(moon,ry,4*r,'#fff5b6cd');disc(moon,ry,r,'#fffbe0');
      for(let i=0;i<16;i++){
        const u=dice(w),v=round(top+depth*(.08+.25*rand()));
        for(let k=0;k<12;k++)box(u+dice(48)-20,v-dice(4),dice(28)+3,2,'#fffdf280');
      }
      for(let i=0;i<3;i++){
        const u=round(x+(moon-x)*.65)+i*9,v=ry+(i===1?3:0);
        line(u-3,v-1,u,v,'#305277');line(u,v,u+3,v-2,'#305277');
      }
      return;
    }
    // A dark reading area opens into a band of polar light as the page descends.
    const base=gradient(0,water,[[0,'#050911'],[.38,'#09132a'],[.67,'#123263'],
      [.84,'#29659a'],[.94,'#7dbbd6'],[1,'#ffc4b2']]);
    box(0,0,w,water+1,base);
    const high=top+depth*.158;
    for(let i=0;i<w;i++){
      const p=i/w;
      const sy=high+depth*(.108*sin(p*9+.75)+.034*sin(23*p)+.027*cos(p*32));
      const len=depth*(.21+.06*cos(29*p)+.09*rand());
      const alpha=.41+.27*cos(15*p)+.15*rand();
      ctx.globalAlpha=.32+.72*alpha;
      const tint=gradient(sy-len,sy+2,[[0,'#49cfff00'],[.64,'#43c1ff40'],[.96,'#73ede882'],[1,'#4edef26b']]);
      box(i,sy-len,1,len+2,tint);
      if(i%3===0)box(i,sy-len*.51,1,len*.51,'#b5fff20d');
      const by=high+depth*(.12*cos(10*p)+.2*sin(p*7+2)+.06);
      ctx.globalAlpha=.48;
      box(i,by-len*.55,1,len*.55,gradient(by-len*.55,by,[[0,'#b097ff00'],[1,'#a793ed54']]));
    }
    ctx.globalAlpha=1;
    box(0,0,w,high,gradient(0,high,[[0,'#07102300'],[.6,'#07102342'],[.84,'#071023ac'],[1,'#07102300']]));
    for(let j=0;j<w*water/350;j++){
      const a=dice(w), b=dice(water);
      ctx.globalAlpha=(b<top?.09:.42)+rand()*(b<top?.18:.57);
      if(b>top && j%29===0) spark(a,b,1,snow);
      else dot(a,b,rand()<.35?'#8acfff':'#ffffff');
      if(j%8===0 && b>top) stars.push([a,b]);
    }
    ctx.globalAlpha=1;
    const r=round(min(depth*.074,w*.032));
    const my=round(top+depth*.155);
    glow(moon,my,r*3.9,'#befbff66');
    for(let j=-r;j<=r;j++){
      const d=round(Math.sqrt(r*r-j*j));
      for(let i=-d;i<=d;i++)if((i-r*.39)**2+(j+r*.29)**2>r*r*.88)dot(moon+i,my+j,snow);
    }
    for(let i=0;i<19;i++){
      const a=dice(w),b=water-(.10+rand()*.24)*depth;
      const reach=round((.045+rand()*.07)*w);
      for(let k=0;k<6;k++){
        const offset=dice(reach);
        box(a+offset,b-dice(6),2+dice(reach*.73),1+dice(2),'#c6e3ff33');
      }
      box(a,b+1,reach*.83,1,'#fed4d783');
    }
  }

  function mountains() {
    // Broken light on the west faces of three ranges.
    for(let layer=0;layer<3;layer++){
      const size=depth*[.33,.23,.105][layer];
      const paint=['#356593','#224574','#102d54'][layer];
      const shade=['#88bfd9','#3b6f99','#1a4165'][layer];
      let i=0, level=.43;
      while(i<w) {
        const reach=round(size*(.52+rand()*.82));
        const next=level>.5?.13+.24*rand():.62+.45*rand();
        for(let j=0;j<reach;j++,i++){
          const v=level+(next-level)*j/reach;
          const edge=round(water-size*v+2*sin(i*.34)+sin(i*.95)+dice(2));
          box(i,edge,1,water-edge+1,next>level?shade:paint);
          if(layer===0 && v>.48) {
            const drifts=round(size*(v-.45)*(.48+.112*cos(i*.9)+.08*rand()));
            box(i,edge,1,drifts,next>level?'#e3f3ff':'#96c4e0');
            if((i%4)<2)box(i,edge+drifts,1,dice(5),shade);
          }
          if(next>level && v>.25)line(i,edge+size*.22,i+size*.29,edge+size*.52,paint);
          if(layer===2 && rand()<.6)pine(i,edge+5,4+dice(7),'#112b4d');
        }
        level=next;
      }
    }
    // A few windows across the sound.
    for(let i=0;i<w*.15;i++){
      const a=dice(w),b=water-dice(4);
      box(a,b,1+dice(2),1,rand()<.8?'#ffc697':'#b1efff');
    }
    for(let j=0;j<3;j++){
      const a=moon-depth*.16+j*depth*.032, b=top+depth*.28-3*sin(j*3.8);
      line(a-3,b-1,a,b+1,'#132757');line(a,b+1,a+2,b-1,'#132757');
    }
  }

  function sea() {
    box(0,water,w,h-water,gradient(water,sill,[[0,'#427fa5'],[.17,'#28639a'],[.52,'#183d69'],[.89,'#102545'],[1,'#070d1c']]));
    box(0,water,w,1,'#a8d3dd');
    for(let i=0;i<w*.98;i++){
      const a=dice(w), b=water+1+dice(sill-water), v=(b-water)/(sill-water);
      const ref=abs(a-moon)<depth*(.027+rand()*.095);
      const size=1+dice(3+v*14);
      const c=ref?'#c7f7ffae':(rand()>.5?'#75c7ee53':'#0c244560');
      box(a-size/2,b,size,1,c);
      if(i%6===0)ripples.push([a,b,size,ref]);
    }
    // A distant sail and its reflection.
    if(!compact){
      const a=round((x+posts[0].right)*.5), b=round(water+depth*.086);
      for(let j=0;j<14;j++)box(a-floor(j*.57),b-16+j,1+floor(j*.57),1,'#e8dadd');
      box(a+1,b-17,1,17,ink);box(a-9,b,16,2,'#0e2540');box(a-6,b+2,11,1,'#2d4871');
      for(let i=0;i<5;i++)box(a-dice(6),b+4+i*2,dice(8)+2,1,'#ccc9dd7a');
    }
  }
  function island() {
    const edge = foot+unit*14;
    const half = unit*(compact?32:60);
    const rock = '#17274a';
    for(let i=-round(half);i<=half;i++){
      const k=abs(i)/half, b=round(foot+(max(0,k-.42)**.85)*21*unit+sin(i*.31)*1.7+rand()*2);
      const a=x+i;
      box(a,b,1,edge-b+2,ink);
      box(a,b,1,2+dice(3),'#375679');
      if(i%3===0) box(a,b-1,3,1,'#7798b8');
      if(i%6===0)box(a,b+3,3+dice(5),dice(7),rock);
    }
    box(x-half,edge+2,half*2,1,'#719bba');
    for(let j=0;j<14;j++){
      const a=x-half+rand()*half*2;
      box(a,edge+4+dice(6),2+dice(8),1,j%3?'#32507a':'#b7ecff');
    }
    for(let i=0;i<12;i++){
      const side=i%2?1:-1, d=.42+rand()*.42;
      pine(x+side*half*d,foot+unit*(3+d*8),(7+rand()*16)*unit,ink,'#284767');
    }
    if(!compact){
      // Keeper's cottage.
      ctx.save();ctx.translate(x,foot);ctx.scale(unit,unit);
      box(8,-15,24,18,'#142446');box(13,-14,18,14,'#375373');
      box(29,-23,3,14,ink);box(28,-24,5,2,'#7499ac');
      for(let j=0;j<9;j++) {
        box(14-j,-22+j,14+2*j,1,'#442544');
        box(14-j,-22+j,9+j,1,j%3?'#da6653':'#f59b72');
      }
      box(7,-13,30,2,ink);
      for(let i=0;i<3;i++) {
        box(13+6*i,-10,5,7,ink);box(14+6*i,-9,3,5,lamp);
        box(14+6*i,-7,3,1,'#bb713f');
      }
      glow(21,-7,16,'#ffb35261');ctx.restore();
    }
  }

  function tower() {
    // Scaled from a 64-pixel shaft. Paint each course on the output grid.
    const rise=foot-y;
    const px=(a,b,width,height,c)=>box(x+a*unit,y+b*unit,max(1,width*unit),max(1,height*unit),c);
    for(let j=0;j<=rise;j++){
      const v=j/rise, half=round(unit*(7.5+5.8*v));
      const stripe=v>.34 && v<.52 || v>.75 && v<.89;
      box(x-half-1,y+j,2*half+3,1,ink);
      box(x-half,y+j,2*half+1,1,stripe?'#72374c':'#6582a3');
      box(x-half,y+j,half*1.48,1,stripe?'#ce4755':'#b4d5e9');
      box(x-half,y+j,half*.87,1,stripe?'#f07065':'#ffefd8');
      if(j>8 && rand()<.35)box(x-half+dice(half*1.6),y+j,2,1,'#152f4d36');
    }
    for(let j=0;j<3;j++){
      px(-2,13+12*j,4,7,ink);px(-1,14+12*j,2,4,j===1?'#6796ab':lamp);
    }
    px(-4,54,8,12,ink);px(-2,55,4,8,'#f99862');
    px(-2,55,3,5,lamp);px(-7,64,14,2,'#495472');
    px(0,-29,1,16,ink);px(1,-28,7,4,'#ff9376');px(6,-27,4,4,'#b0465a');
    for(let j=0;j<9;j++){
      px(-j-1,-22+j,j*2+3,1.2,ink);
      px(-j,-22+j,j+1,1.1,'#ce5354');
      px(1,-22+j,j,1.1,'#703247');
    }
    px(-11,-14,23,2,'#091933');px(-9,-12,19,17,ink);
    px(-7,-11,15,14,'#faa875');px(-5,-10,10,13,'#fff8b5');
    px(-6,-9,1,12,'#8e5741');px(5,-9,1,12,'#8e5741');
    px(-13,5,27,3,ink);px(-11,8,23,2,'#263351');
    px(-13,0,27,1,'#1a2941');
    for(let i=-12;i<=12;i+=4) px(i,0,1,6,ink);
    glow(x,y-unit*4,unit*22,'#ffd080bb');
    px(-2,-8,5,8,'#fffce9');
    // Small n8n sign on the stone wall at the waterline.
    const sign=round(unit*27), high=round(sign*.42);
    const base=foot+round(7*unit);
    box(x-sign/2-3,base-high-3,sign+6,high+6,'#071325');
    box(x-sign/2-2,base-high-2,sign+4,high+4,'#847a9c');
    box(x-sign/2-1,base-high-1,sign+2,high+2,'#180f27');
    if(brand.naturalWidth)ctx.drawImage(brand,round(x-sign/2)+1,base-high+1,sign-2,high-2);
  }

  function pier() {
    const {left:a,top:b,width:p,height:q}=phone;
    const edge=b+q, side=round(a-p*.3);
    for(let i=0;i<4;i++){
      const bx=side+round((.17+.46*i)*p);
      box(bx,edge,5,sill-edge,ink);
      box(bx,edge+9,1,12,'#51425e');
    }
    for(let j=0;j<4;j++){
      box(side-j*3,edge-2+j*3,w,3,'#0a112a');
      box(side-j*3,edge-2+j*3,w,2,j%2?'#694962':'#876370');
      for(let i=0;i<8;i++)box(side+dice(w-side),edge-1+j*3,dice(9),1,'#322944');
    }
    box(side-10,edge+10,w,4,ink);
    for(const bx of [side+3,round(a+p*1.14)]){
      box(bx,edge-10,6,16,ink);box(bx+1,edge-10,2,14,'#443f59');
      box(bx-1,edge-11,8,2,'#c59b87');box(bx-1,edge-6,8,2,'#916f64');
    }
    // A miniature alpine wallpaper on the lock screen.
    function caseLayer(d,c) {
      const r=round(p*.12);
      for(let i=d;i<q-d;i++){
        const t=max(0,r-min(i-d,q-d-1-i));
        const margin=d+r-round(Math.sqrt(r*r-t*t));
        box(a+margin,b+i,p-2*margin,1,c);
      }
    }
    caseLayer(0,'#061225');caseLayer(1,'#bce1ec');caseLayer(2,'#12263d');
    caseLayer(4,gradient(b,b+q,[[0,'#0d193f'],[.45,'#285991'],[.74,'#a0e1ed'],[1,'#4660aa']]));
    const edgeY=round(b+q*.91);
    for(let i=4;i<p-4;i++) {
      const v=i/p;
      const ridge=round(b+q*(.73-.15*cos(v*8.1)+.043*cos(v*28)));
      box(a+i,ridge,1,edgeY-ridge,'#23476f');
      box(a+i,ridge,1,max(1,round(q*(.76-.08*cos(v*12))-ridge)*.63),'#bbdeee');
      const dark=round(b+q*(.78+.045*sin(v*10)));
      box(a+i,dark,1,edgeY-dark,'#101f43');
    }
    if(plane.naturalWidth){
      const d=round(p*.30);
      ctx.drawImage(plane,round(a+(p-d)/2),round(b+q*.28),d,d);
    }
    box(a+p*.33,b+q*.048,p*.34,max(2,q*.03),'#071630');
    box(a+p*.36,b+q*.93,p*.28,1,'#defaff');
  }

  function compose() {
    const rect=canvas.getBoundingClientRect(), area=field.getBoundingClientRect();
    // A resize or navigation can briefly leave the posts and the phone
    // without separate layout boxes. Keep the last frame until they settle.
    const receiver=handset.getBoundingClientRect();
    if(!area.height || !rect.width || !rect.height || !receiver.width ||
      receiver.left - rows[0].getBoundingClientRect().right < 4) return;
    compact=rect.width<=760;
    const pitch=max(compact?1.7:2.2,rect.width/540,rect.height/615);
    w=round(rect.width/pitch);h=round(rect.height/pitch);
    const fx=w/rect.width, fy=h/rect.height;
    const relative=el=>{
      const r=el.getBoundingClientRect();
      return {left:round((r.left-rect.left)*fx),right:round((r.right-rect.left)*fx),
        top:round((r.top-rect.top)*fy),mid:round((r.top+r.height*.5-rect.top)*fy),
        width:round(r.width*fx),height:round(r.height*fy)};
    };
    posts=rows.map(relative);
    phone=relative(handset);
    depth=round(area.height*fy);
    top=round((area.top-rect.top)*fy);
    sill=top+depth;
    water=top+round(depth*.61);
    x=round(posts[0].right+(phone.left-posts[0].right)*(compact?.43:.495));
    foot=top+round(depth*.755);
    unit=min(depth*.0066,(phone.left-posts[0].right)/(compact?54:70));
    y=foot-round(unit*64);
    moon=round(x+(phone.left-x)*(compact?.93:.5));
    seed=3181;stars.length=ripples.length=0;
    for(const layer of [canvas,coast,front]){layer.width=w;layer.height=h;}
    ctx=coast.getContext('2d');
    sky();mountains();sea();
    ctx=front.getContext('2d');
    island();tower();pier();
    // Frame the water with the dark western headland.
    for(let j=0;j<w*.115;j++){
      const b=water+round(depth*(.14+j/w*1.35))+dice(3);
      box(j,b,1,sill-b,ink);
      if(j%4===1)pine(j,b+5,(.2+rand()*.33)*(1-j/(w*.13))*depth,ink,'#173455');
    }
    for(let j=0;j<w*.39;j++){
      const a=sill-round(depth*.14*(1-j/(w*.39)))-dice(5);
      box(j,a,1,sill-a,ink);
      if(j%4===0)box(j,a,4,1,'#1b3154');
    }
    box(0,sill-18,w,h-sill+18,gradient(sill-18,sill+3,[[0,'#09090900'],[1,'#090909']]));
    stage.classList.add('painted');
    draw(performance.now());
  }
  function draw(now) {
    if(!w) return;
    const elapsed=max(0,now-started);
    const t=motion.matches || !duration?1:bound(elapsed/duration);
    const scanning=phase==='checking';
    const sending=phase==='filtering';
    const quiet=phase==='quiet'||phase==='remembered';
    const target=posts[choice], start=y-round(unit*4);
    const index=scanning?2*ease(t):sending?2+(choice-2)*ease(t*3):choice;
    const from=posts[floor(index)], to=posts[Math.ceil(index)];
    const end=from.mid+(to.mid-from.mid)*(index%1);
    ctx=view;
    ctx.drawImage(coast,0,0);
    for(const [i,row] of rows.entries()){
      const lit=scanning&&i===round(index);
      if(row.hasAttribute('data-scanning')!==lit)row.toggleAttribute('data-scanning',lit);
    }
    for(const [a,b] of stars){
      if(sin(a+elapsed*.002+b)>.8)spark(a,b,1,'#c9faffb0');
    }
    for(const [a,b,len,ref] of ripples){
      ctx.globalAlpha=.5+.46*cos(a+b+elapsed*.004);
      box(a+sin(b+elapsed*.002)*2,b,len,1,ref?snow:'#6dadd7');
    }
    ctx.globalAlpha=1;
    // The light reads the IDs first. Only a new hit crosses to the phone.
    if(!quiet) {
      const reach=x-target.right;
      const intensity=scanning||sending?1:phase==='alert'?.91:.77;
      for(let i=0;i<=reach+6;i++){
        const v=i/reach, a=x-i,b=start+(end-start)*v;
        const spread=round(1+v*target.height*.43);
        ctx.globalAlpha=intensity*min(1,(reach+6-i)*.16);
        box(a,b-spread,1,spread*2+1,'#86ecff49');
        box(a,b-spread*.61,1,spread*1.22+1,'#c2ffff67');
        box(a,b-spread*.14,1,max(1,spread*.28),'#f3ffff84');
      }
      ctx.globalAlpha=1;
    }
    ctx.drawImage(front,0,0);
    glow(x,start,unit*(scanning?32:19),'#fff8d785');
    if(sending||phase==='alert') {
      const u=sending?ease((t-.27)/.73):1;
      const ax=target.right, ay=target.mid, bx=phone.left+phone.width*.46, by=phone.top+phone.height*.45;
      const pos=p=>p<.45
        ?[ax+(x-ax)*p/.45,ay+(start-ay)*p/.45]
        :[x+(bx-x)*(p-.45)/.55,start+(by-start)*((p-.45)/.55)**1.6];
      const n=max(14,round((bx-ax)/6));
      for(let i=0;i<n*u;i++) {
        const [a,b]=pos(i/n);
        if(abs(a-x)>unit*11&&a<phone.left)box(a,b,2,1,'#e4ffffeb');
      }
      if(sending && t>.27){
        const [a,b]=pos(u);glow(a,b,11,'#70f7ff');disc(round(a),round(b),2,'#ffffff');
      } else if(!sending&&t<1) {
        for(let i=0;i<8;i++){
          const rad=phone.width*(.57+t*.29),angle=i*PI/4;
          ctx.globalAlpha=1-t;
          spark(bx+rad*cos(angle),by+rad*sin(angle),2,snow);
        }
        ctx.globalAlpha=1;
      }
    }
  }
  function animate(now) {
    frame=0;
    if(now-lastFrame>34||now>=started+duration) {draw(now);lastFrame=now;}
    if(visible && !motion.matches && now<started+duration)frame=requestAnimationFrame(animate);
  }
  function play() {
    cancelAnimationFrame(frame);
    lastFrame=-100;
    if(visible)animate(performance.now());
  }
  function show(next,index,ms) {
    phase=next;choice=index;started=performance.now();
    duration=ms || (next==='ready'?3600:0);
    play();
  }
  plane.addEventListener('load',compose);
  brand.onload=compose;
  brand.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQwIiBoZWlnaHQ9Ijk2IiB2aWV3Qm94PSIwIDAgMjQwIDk2IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8ZyBjbGlwLXBhdGg9InVybCgjY2xpcDBfNTg5XzgyKSI+CjxwYXRoIGQ9Ik00OCA5NkM1Mi41IDk2IDU0IDk0LjUgNTQgOTBWNzhDNTQgNjAgNjAgNTQgNzggNTRIOTBDMTA4IDU0IDExNCA2MCAxMTQgNzhWOTBDMTE0IDk0LjUgMTE1LjUgOTYgMTIwIDk2QzEyNC41IDk2IDEyNiA5NC41IDEyNiA5MFY3OEMxMjYgNjAgMTMyIDU0IDE1MCA1NEgxNjJDMTgwIDU0IDE4NiA2MCAxODYgNzhWOTBDMTg2IDk0LjUgMTg3LjUgOTYgMTkyIDk2QzE5Ni41IDk2IDE5OCA5NC41IDE5OCA5MFY3OEMxOTggNjAgMjA0IDU0IDIyMiA1NEgyMzRDMjM4LjUgNTQgMjQwIDUyLjUgMjQwIDQ4QzI0MCA0My41IDIzOC41IDQyIDIzNCA0MkgyMjJDMjA0IDQyIDE5OCAzNiAxOTggMThWNkMxOTggMS41IDE5Ni41IDAgMTkyIDBDMTg3LjUgMCAxODYgMS41IDE4NiA2VjE4QzE4NiAzNiAxODAgNDIgMTYyIDQySDE1MEMxMzIgNDIgMTI2IDM2IDEyNiAxOFY2QzEyNiAxLjUgMTI0LjUgMCAxMjAgMEMxMTUuNSAwIDExNCAxLjUgMTE0IDZWMThDMTE0IDM2IDEwOCA0MiA5MCA0Mkg3OEM2MCA0MiA1NCAzNiA1NCAxOFY2QzU0IDEuNSA1Mi41IDAgNDggMEM0My41IDAgNDIgMS41IDQyIDZWMThDNDIgMzYgMzYgNDIgMTggNDJINkMxLjUgNDIgMCA0My41IDAgNDhDMCA1Mi41IDEuNSA1NCA2IDU0SDE4QzM2IDU0IDQyIDYwIDQyIDc4VjkwQzQyIDk0LjUgNDMuNSA5NiA0OCA5NloiIGZpbGw9IiNGRjkxQUMiLz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF81ODlfODIiPgo8cmVjdCB3aWR0aD0iMjQwIiBoZWlnaHQ9Ijk2IiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=';
  if ('ResizeObserver' in window) {
    const layout=new ResizeObserver(compose);
    for(const el of [canvas,field,handset,...rows])layout.observe(el);
  } else window.addEventListener('resize',compose);
  if ('IntersectionObserver' in window) {
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play();});
    observer.observe(field);
  }
  motion.addEventListener('change',play);
  return {show};
};

(() => {
  const panel = document.querySelector('.monitor-controls');
  const stage = document.querySelector('#demo');
  const run = panel.querySelector('#run');
  const clear = panel.querySelector('#clear-demo');
  const message = stage.querySelector('#reason');
  const outcome = stage.querySelector('#outcome');
  const push = stage.querySelector('.push');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const posts = [...stage.querySelectorAll('[data-id]')].map(el => ({
    el, id: el.dataset.id, text: el.querySelector('.post-copy').textContent,
    verdict: el.querySelector('.verdict'), time: el.querySelector('.verdict').textContent
  }));
  const beacon = window.createBeacon?.(stage, reduced);
  const seen = new Set();
  function showPhase(phase, duration=0) {
    stage.dataset.phase = phase;
    beacon?.show(phase, posts.findIndex(post => post.text.toLowerCase().includes(keyword())), duration);
  }
  let count = 0;
  let timer;

  function keyword() {
    return panel.querySelector('input:checked').value;
  }

  function report(title, line) {
    outcome.textContent = title;
    message.textContent = line;
  }

  function reset() {
    clearTimeout(timer);
    count = 0;
    seen.clear();
    showPhase('ready');
    delete stage.dataset.match;
    for (const post of posts) {
      post.el.querySelector('mark').classList.toggle('selected-word', post.text.toLowerCase().includes(keyword()));
      post.verdict.textContent = post.time;
      delete post.el.dataset.result;
    }
    stage.querySelector('.screen-time').textContent = '09:41';
    push.hidden = true;
    run.removeAttribute('aria-disabled');
    run.querySelector('span').textContent = 'Run demo';
    clear.disabled = true;
    report('Three posts, one keyword.', 'Choose a keyword, then run the monitor. Nothing is sent to Telegram.');
  }

  function check() {
    if (run.getAttribute('aria-disabled') === 'true') return;
    // Keep the button in reach when the preview falls below the fold.
    const shift = Math.min(stage.getBoundingClientRect().bottom - innerHeight, run.getBoundingClientRect().top - 12);
    if (shift > 2) window.scrollBy({top:shift, behavior:reduced.matches ? 'instant' : 'smooth'});
    const word = keyword();
    const fresh = posts.filter(post => !seen.has(post.id));
    // Each preset appears in exactly one post in this fictional channel.
    const match = fresh.find(post => post.text.toLowerCase().includes(word));
    const repeated = posts.length - fresh.length;
    const delay = reduced.matches ? 0 : 1100;
    count += 1;
    clear.disabled = false;
    run.setAttribute('aria-disabled', 'true');
    run.querySelector('span').textContent = 'Checking…';
    showPhase('checking', delay);
    delete stage.dataset.match;
    report('Checking post IDs…', 'Only posts this monitor hasn’t seen will reach the keyword filter.');
    for (const post of posts) {
      delete post.el.dataset.result;
      post.verdict.textContent = post.time;
    }

    function finish() {
      for (const post of fresh) seen.add(post.id);
      if (match) {
        stage.dataset.match = match.id;
        showPhase('alert', 800);
        push.querySelector('.push-copy').textContent = match.text;
        push.querySelector('.push-top span').textContent = 'now';
        push.hidden = false;
        report('1 new alert.', 'Post #' + match.id + ' matched “' + word + '”. Run again to check the same three posts.');
      } else {
        showPhase('quiet');
        push.querySelector('.push-top span').textContent = 'earlier';
        report('No new alerts.', 'All ' + repeated + ' post IDs were already saved. The phone still shows the first alert.');
      }
      const minutes = 41 + count - 1;
      stage.querySelector('.screen-time').textContent =
        String((9 + Math.floor(minutes / 60)) % 24).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
      run.removeAttribute('aria-disabled');
      run.querySelector('span').textContent = 'Run again';
    }

    function compare() {
      const interval = fresh.length ? delay * 1.12 : delay * .5;
      showPhase(fresh.length ? 'filtering' : 'remembered', interval);
      for (const post of posts) {
        const state = seen.has(post.id) ? 'seen' : post === match ? 'hit' : 'other';
        post.el.dataset.result = state;
        post.verdict.textContent = {seen:'Already seen', hit:'Match', other:'Other topic'}[state];
      }
      if (fresh.length) report('Checking “' + word + '”…', 'One new post matches your keyword.');
      if (delay) timer = setTimeout(finish, interval);
      else finish();
    }
    if (delay) timer = setTimeout(compare, delay);
    else compare();
  }

  run.addEventListener('click', check);
  panel.addEventListener('change', reset);
  clear.addEventListener('click', () => {
    reset();
    run.focus({preventScroll:true});
  });
  reset();
  panel.hidden = false;
  document.querySelector('.headland .feature p').append(' Choose a keyword and run the demo twice. Changing the keyword starts a new test.');
})();
