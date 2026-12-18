// A cross-section of the reading room. Draw full-width scenery once per light
// change, then animate the people, their work and the drifting motes on top.
window.openReadingRoom = function openReadingRoom(room) {
  const stage=room.querySelector('.library-stage'), canvas=stage.querySelector('canvas');
  const view=canvas.getContext('2d');
  if(!view) return;
  const backing=document.createElement('canvas'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // Flatten each static painting once, so idle canvas buffers can be discarded
  // without losing the shelves when the animation stops or the page resumes.
  const plate=document.createElement('div');
  plate.className='library-plate';
  stage.prepend(plate);
  const {PI,min,max,round,cos,sin,abs,floor,sqrt}=Math;
  const ink='#160f22',wine='#34192b',gold='#ffcd86',paper='#fff4cb',amber='#d8895d';
  const hours={
    welcome:{sky:['#894474','#ef7772','#ffb577','#ffe796','#fff6ca'],hills:['#f6a269','#b86261','#764054'],bay:'#e49275',light:'#ffb85f',lamp:'#ffcb6e',shadow:'#391d38',disc:-39},
    updates:{sky:['#372763','#7d4b97','#de77a6','#ffa29f','#ffceaa'],hills:['#d37894','#8b497e','#522f65'],bay:'#ac6c9c',light:'#ff94ac',lamp:'#ffc483',shadow:'#261a43',disc:-45},
    resources:{sky:['#131b4e','#293e87','#415caf','#738cd3','#95c2eb'],hills:['#5376b3','#394b8e','#242953'],bay:'#394f92',light:'#a5ceff',lamp:'#ffd285',shadow:'#151632',disc:42}
  };
  let seed,ctx,W,H,L,top,key='welcome',p=hours.welcome,since=0,last=0,frame=0,visible=true;
  const rand=n=>{seed=(1664525*seed+1013904223)>>>0;return floor(seed/4294967296*n)};
  const ease=v=>{v=max(0,min(1,v));return v*v*(3-2*v)};
  // Day palette for this landscape. Keep the current interaction and clock.
  let day=document.documentElement.dataset.theme==='day';
  const daylight={
    '#34192b':'#784637','#68324a':'#ad7652','#552738':'#a86f46','#351e37':'#874d38',
    '#190f20':'#703f36','#3f2032':'#915641','#6e4357':'#598890','#535077':'#3d6694',
    '#934568':'#b95c43','#cb8354':'#edbc7b','#5d324e':'#418282','#733647':'#9c5059',
    '#61304b':'#d4956c','#794356':'#4b8b67','#634359':'#356c57','#291d36':'#504938',
    '#130b20b0':'#ffe9c22a','#99504b':'#e9b678','#53243c':'#c18458','#1d1125':'#805139',
    '#723648':'#ab6853','#442037':'#653827','#aa4851':'#be4436','#ae5f51':'#edb07a'
  };
  function pigment(c){return day && typeof c==='string' ? daylight[c] || c : c}
  document.addEventListener('harbourtheme',()=>{
    day=document.documentElement.dataset.theme==='day';
    size();
  });
  function box(x,y,w,h,c){
    ctx.fillStyle=pigment(c);
    ctx.fillRect(round(x),round(y),round(w),round(h));
  }
  function line(x,y,a,b,c,w=1) {
    const n=max(1,abs(round(a-x)),abs(round(b-y)));
    for(let i=0;i<=n;i++)box(x+(a-x)*i/n,y+(b-y)*i/n,w,w,c);
  }
  function disc(x,y,rx,ry,c){
    for(let j=-ry;j<=ry;j++){
      const d=round(rx*sqrt(1-j*j/(ry*ry)));
      box(x-d,y+j,2*d+1,1,c);
    }
  }
  function flare(x,y,r,c) {
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');
    box(x-r,y-r,r*2,r*2,g);
  }
  function band(x,y,w,h,colors) {
    const g=ctx.createLinearGradient(0,y,0,y+h);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),pigment(c)));
    box(x,y,w,h,g);
  }
  function star(x,y,c,d=2){
    box(x-d,y,2*d+1,1,c);box(x,y-d,1,2*d+1,c);
  }
  // A single round-topped window, with a view out across the same bay as the pier.
  function vault(r,c){
    disc(0,75,r,r,c);
    box(-r,75,r*2+1,34,c);
  }
  function windowView(){
    for(const [r,c] of [[96,ink],[93,'#68324a'],[91,'#a25650'],[90,wine],[86,'#db865f'],[85,'#552738'],[81,'#351e37'],[79,p.light]])vault(r,c);
    ctx.save();
    ctx.beginPath();
    for(let j=-77;j<=27;j++){
      const d=j<0?round(sqrt(77*77-j*j)):77;
      ctx.rect(-d,75+j,d*2+1,1);
    }
    ctx.clip();
    const glass=key==='welcome'?['#66beeb','#b9edff','#fff3c2']:key==='updates'?['#5ca8d9','#97dbf8','#d0fbf5']:['#79c3ee','#ffdeae','#ffbd82'];
    band(-78,-4,157,85,day?glass:p.sky);
    const night=!day&&key==='resources',sx=p.disc,sy=night?34:key==='welcome'?44:61;
    if(!day&&key!=='welcome'){
      for(let i=0;i<85;i++)box(rand(150)-75,rand(51),1,1,'#fff6e5ac');
      for(const [x,y] of [[-45,23],[17,21],[56,47],[-23,43]])star(x,y,paper,1);
    }
    flare(sx,sy,42,night?'#9acbffa8':'#fff195ac');
    disc(sx,sy,night?11:15,night?11:15,night?'#f4f5ff':'#fffac9');
    if(night){disc(sx+4,sy-3,3,3,'#dde5ff');box(sx-5,sy+5,5,2,'#dce6ff')}
    for(let i=0;i<15;i++){
      const x=rand(165)-89,y=rand(49)+20,a=rand(22)+9;
      box(x,y,a,1,'#fff1dc88');box(x+a/3,y-2,a*.7,2,'#ffeed82e');
    }
    for(let i=0;i<3;i++) {
      let bump=0;
      for(let x=-78;x<=78;x++){
        if(x%3===0)bump=rand(3)-1;
        const y=round(63+6*i+6*sin(x/11+i*3)+4*sin(x/7-i)+bump-abs(x)*.11);
        box(x,y,1,89-y,day?['#add8bd','#7eaf97','#4e8f81'][i]:p.hills[i]);
        if(i===2 && abs(x)>47){
          const h=rand(7)+1;
          box(x,y-h,1,h,p.hills[i]);
          if(rand(8)===0)box(x,y+2,1,1,gold);
        }
      }
    }
    band(-78,81,157,23,day?['#86dbe9','#61b7ce']:[p.bay,p.hills[1]]);
    for(let i=0;i<126;i++){
      const x=rand(154)-77,y=81+rand(19);
      box(x,y,rand(8)+1,1,abs(x-sx)<15?'#fff9d0bf':'#fff2de48');
    }
    // Island lookout and a tiny sail.
    const a=key==='resources'?-53:51;
    box(a,51,5,17,p.hills[2]);box(a-1,50,7,4,wine);
    box(a+1,50,3,3,paper);box(a-2,49,9,1,wine);line(a,48,a+2,45,wine,2);
    box(a+2,44,1,4,wine);flare(a,51,9,'#ffca8066');
    for(let i=0;i<7;i++)box(-53-i,82+i,1+i,1,'#fff1bc');
    box(-61,90,12,1,wine);box(-60,91,9,1,wine);
    ctx.restore();
    // Fanlight with brass bosses and heavy mullions.
    const dark='#442037';
    for(let i=1;i<8;i++){
      const a=i*PI/8;
      line(0,67,-76*cos(a),71-77*sin(a),dark,2);
      box(-65*cos(a),69-65*sin(a),2,2,gold);
    }
    for(let x=-68;x<=68;x++) {
      const y=75-sqrt(68*68-x*x);
      box(x,y,1,2, dark);box(x,y,1,1,'#ffd2a1a0');
    }
    box(-80,66,160,3,dark);box(-80,66,160,1,'#e78d69');
    for(let j=-2;j<=2;j++){box(j*26-2,68,4,36,dark);box(j*26-1,69,1,34,'#8a5260')}
    for(const x of [-78,78]){box(x-2,66,5,39,wine);box(x-2,67,5,2,amber)}
    disc(0,67,10,10,wine);disc(0,67,8,8,'#ba6261');disc(0,67,7,7,dark);
    star(0,67,paper,5);disc(0,67,2,2,gold);
    box(-94,99,188,7,ink);box(-93,99,186,2,amber);
    flare(sx,sy,52,p.light+'68');
  }
  const spines=['#aa4851','#6e4357','#c07554','#587287','#535077','#934568','#cb8354','#5d324e','#733647','#c45c59'];
  function shelf(x,w){
    box(x,top,w,130-top,ink);
    for(let y=104;y>top-2;y-=26) {
      band(x+2,y-22,w-4,23,['#190f20','#3f2032']);
      for(let i=x+3;i<x+w-7;){
        if(rand(12)===1){i+=4;continue}
        const bw=rand(4)+3,bh=rand(10)+10,col=spines[rand(spines.length)];
        box(i,y-bh,bw,bh,col);
        box(i,y-bh,1,bh,'#fff2b533');
        box(i,y-bh+2,bw,1,'#f8ae697a');box(i,y-3,bw,1,'#1e102e70');
        if(rand(3)===0)box(i+1,y-7,1,3,gold);
        i+=bw+1;
      }
      box(x,y,w,5,wine);box(x,y,w,1,'#ae5f51');box(x,y+4,w,1,ink);
    }
    for(const col of [x,x+w-3]){
      box(col,top,4,121-top,wine);box(col,top,1,121-top,'#914451');
      box(col-2,97,8,15,'#532535');box(col-2,96,8,2,amber);
    }
  }
  function light(x,y){
    line(x,top,x,y-8,ink,2);line(x+1,top,x+1,y-8,'#aa6251');
    for(let j=0;j<3;j++)box(x-1,y-19+5*j,4,2,gold);
    box(x-4,y-10,10,9,ink);box(x-2,y-9,6,5,amber);
    if(!day)flare(x,y,37,'#ffb56b50');
    for(let j=0;j<9;j++){
      box(x-5-j,y-5+j,12+2*j,1,ink);
      box(x-4-j,y-4+j,10+2*j,1,j<7?'#88433d':amber);
      box(x-2-j/2,y-4+j,2,1,'#ed9657');
    }
    if(day){
      // The unlit brass shade has a dark underside in daylight.
      box(x-13,y+4,28,2,amber);box(x-10,y+6,22,1,wine);
      return;
    }
    box(x-13,y+4,28,2,gold);box(x-10,y+6,22,1,paper);
    disc(x,y+7,5,3,'#fff6c3');
    flare(x,y+7,29,'#ffb33da6');flare(x,y+8,13,'#fff4b692');
  }
  function pot(x,y,scale=1){
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    for(let j=-3;j<=3;j++){
      const d=rand(13)+13;
      for(let k=0;k<d;k++){
        const dx=sin(k/d*PI/2)*j*5,dy=k*(1-abs(j)*.12)+sin(k/d*PI)*4;
        const w=1+round(sin(k/d*PI)*2);
        box(dx-w/2,-11-dy,w+1,2,j%2?'#436377':'#2e394c');
        box(dx-w/2,-11-dy,1,1,j%2?'#d89976':'#778ca1');
      }
    }
    box(-8,-12,17,12,ink);box(-7,-10,14,9,'#984451');box(-7,-9,4,7,'#d57550');
    box(-10,-13,21,4,wine);box(-9,-13,19,2,'#f6ac70');
    ctx.restore();
  }
  function books(x,y,n){
    for(let j=0;j<n;j++){
      const off=x+rand(6)-3,dy=y-4*j;
      box(off,dy-5,22,5,ink);box(off+1,dy-5,21,4,spines[rand(8)]);
      box(off+4,dy-4,17,2,j%2?'#b48076':'#f3c48f');box(off+2,dy-5,1,4,gold);
    }
  }
  function scenery() {
    seed=322;
    ctx=backing.getContext('2d',{willReadFrequently:true});
    ctx.setTransform(1,0,0,1,L,-top);
    box(-L,top,W,H,ink);
    for(const d of [-1,1]){
      ctx.save();ctx.scale(d,1);
      for(let i=89;i<L;i+=58)shelf(i,58);
      box(78,top,12,112-top,wine);box(80,top,3,110-top,'#ac564d');
      box(84,top,3,110-top,'#61304b');
      for(const y of [28,31,92,96])box(76,y,16,2,'#bb7058');
      // Shadow towards the outside of the shelves.
      const g=ctx.createLinearGradient(86,0,L,0);
      g.addColorStop(0,p.shadow+'29');g.addColorStop(1,pigment('#130b20b0'));
      box(86,top,L,125-top,g);
      for(let i=0;i<3;i++)box(89,6+i*2,L,1,i===1?'#a85a52':ink);
      for(let i=0;i<13;i++){
        const x=85+rand(32),height=rand(46);
        line(x,-8,x,height,'#291d36');
        for(let y=-5;y<height;y+=5){
          box(x+(y%2?-4:1),y,4,2,'#634359');box(x+(y%2?-2:1),y+2,2,2,'#794356');
        }
      }
      ctx.restore();
    }
    windowView();
    // A sliding ladder on the right, a globe on the opposite case.
    const edge=min(L-12,144);
    for(let i=0;i<8;i++)line(edge-5+2*i,34+i*10,edge+11+2*i,34+i*10,'#cb7a55',3);
    for(const x of [edge-7,edge+11]){
      line(x,28,x+16,111,ink,5);line(x+1,28,x+17,111,'#824345',3);line(x+1,28,x+17,111,'#e6a26a');
    }
    const globe=-min(151,L-21);
    disc(globe,84,16,16,'#a36051');disc(globe,84,15,15,ink);
    disc(globe,84,13,13,'#354066');disc(globe-3,80,9,8,'#686c8b');
    for(let j=0;j<31;j++) {
      const a=rand(21)-10,b=rand(21)-10;
      if(a*a+b*b<115)box(globe+a,84+b,rand(4)+1,rand(3)+1,'#ca8763');
    }
    line(globe-9,69,globe+10,99,gold,1);
    box(globe-2,99,4,7,'#ac6057');box(globe-11,105,23,3,amber);
    // Two brass reading lamps. Pull them in on the narrow crop.
    const lamp=min(123,L-22);
    light(-lamp,25);light(lamp,25);
    if(L>198){light(-min(238,L-15),51);light(min(238,L-15),51)}
    if(!day&&key==='resources')box(-L,top,W,H,'#191e5926');
    // Reflections and light shafts through the fanlight.
    for(const [x,w] of [[-49,27],[-15,8],[9,12],[32,21]]) {
      for(let y=0;y<97;y++){
        const shift=(key==='resources'?-1:1)*y*.49;
        box(x+shift,19+y,w,1,(day?'#fffed1':p.light)+(day?['5a','48','36','20']:['1a','15','11','09'])[floor(y/25)]);
      }
    }
    band(-L,106,W,31,['#99504b','#53243c','#1d1125']);
    for(let i=0;i<117;i++)box(rand(W)-L,107+rand(25),rand(23)+4,1,'#ffc47e33');
    for(let i=0;i<4;i++)box(-L,108+i*8,W,1,'#240f25aa');
    for(const d of [-1,1]){
      pot(d*72,105,.73);
      if(L>185){pot(d*184,120,1.57);books(d*164-9,122,3)}
      if(L>234)pot(d*(L-6),139,2.1);
    }
    // Bench backs and posts.
    for(const x of [-52,52]) {
      box(x-19,88,38,36,ink);box(x-17,90,34,33,'#723648');
      for(const i of [-18,15]){
        box(x+i,85,4,40,ink);disc(x+i+1,83,3,3,wine);box(x+i,81,2,2,gold);
      }
    }
    plate.style.backgroundImage='url('+backing.toDataURL('image/png')+')';
  }
  // Three hand-drawn sprites. The host stays between the two readers.
  function reader(x,y,id,t,wave) {
    const skin=['#da8356','#9d5443','#ffb581'][id],lit=['#ffb976','#ce8057','#ffd396'][id],
      hair=['#211427','#381c2d','#8b3d38'][id],coat=['#395889','#b04c58','#81509c'][id],
      trim=['#74b9d2','#ff937b','#db8dbb'][id],d=id===2?-1:1;
    const blink=(t+id*.42)%2.83>2.7;
    ctx.save();ctx.translate(round(x),round(y));ctx.scale(d,1);
    if(id===2){box(-12,-35,19,21,ink);box(-11,-34,18,19,hair)}
    box(-11,-19,22,21,ink);box(-14,-15,28,12,ink);
    box(-10,-18,20,17,coat);box(-13,-14,26,8,coat);box(-12,-15,3,7,trim);
    box(-5,-19,10,4,skin);box(-7,-17,5,3,trim);box(3,-17,5,3,trim);
    for(let j=0;j<3;j++)box(1,-12+j*4,1,1,paper);
    if(id===0){box(-7,-17,5,3,paper);box(3,-17,5,3,paper);box(-2,-14,5,3,wine);box(-1,-11,3,6,'#b74354')}
    if(id===1){box(-10,-19,20,4,'#f6a74d');box(4,-17,4,10,'#ffe185')}
    ctx.translate(0,(t>.25&&t<.62&&id===0)?1:0);
    box(-10,-36,20,17,ink);box(-8,-37,17,20,ink);
    box(-9,-32,18,12,skin);box(-6,-32,15,12,lit);box(-6,-20,13,2,skin);
    box(-11,-27,4,5,skin);box(-10,-27,2,2,lit);
    box(-11,-37,21,7,hair);box(-10,-41,16,6,hair);box(-11,-32,5,6,hair);
    if(id===0) {
      box(-10,-43,7,5,ink);box(-6,-44,12,5,ink);box(3,-42,6,8,ink);
      box(-9,-38,13,4,'#39213a');box(-6,-41,12,3,'#382038');box(-4,-42,7,1,'#855069');
      box(-6,-31,5,2,hair);box(3,-31,5,2,hair);
    }else if(id===1) {
      for(let i=-2;i<=2;i++)disc(i*4,-37+abs(i)*2,5,5,hair);
      disc(-6,-45,6,5,hair);box(-11,-42,11,2,'#ffbf62');box(-9,-46,4,1,'#81403d');
      box(-10,-24,2,3,gold);
    }else{
      box(-10,-38,21,6,'#db6447');box(-9,-41,17,3,'#de6744');box(-12,-34,24,4,'#ff9862');
      box(-11,-30,4,12,hair);box(-10,-39,10,1,'#ffbe83');
    }
    for(const i of [-3,6]) {
      box(i,-27,2,blink?1:3,ink);
      if(!blink)box(i,-27,1,1,'#fff3cf');
      if(id===0) {
        box(i-3,-29,8,1,ink);box(i-3,-23,8,1,ink);
        box(i-3,-29,1,6,ink);box(i+4,-29,1,6,ink);
        box(i-2,-28,2,1,paper);
      }
    }
    if(id===0)box(1,-27,3,1,ink);
    box(1,-21,4,1,'#833d3a');box(5,-22,1,1,'#833d3a');
    if(wave>0){
      const hand=round(sin(t*16)*3*wave);
      line(11,-10,16+hand*wave,-11-wave*14,ink,6);
      line(12,-10,17+hand*wave,-11-wave*14,coat,4);
      box(16+hand,-13-wave*14,6,6,skin);box(17+hand,-15-wave*14,5,6,lit);
    }
    ctx.restore();
  }
  function book(x,y,opening=1) {
    for(const side of [-1,1]){
      for(let j=0;j<27;j++) {
        const a=j/26,b=round(y+3*a-4*sin(a*PI));
        box(x+side*j,b,1,11,'#652840');box(x+side*j,b,1,9,'#cf8361');
        box(x+side*j,b,1,7,j<3?'#e1ab82':paper);
        if(j>4&&j<21)box(x+side*j,b+3,1,1,'#c67f68');
      }
    }
    box(x-1,y+1,2,8,'#985356');box(x+10,y+5,4,12,'#cb3859');
    if(opening<1) {
      const a=opening*PI;
      for(let j=1;j<=23;j++)box(x+j*cos(a),y-j*sin(a)*.56,1,7,'#fff7dd');
    }
  }
  function desk(t){
    box(-86,104,173,24,ink);box(-85,105,171,20,'#602638');box(-84,106,168,12,'#a35549');
    box(-84,119,169,2,'#d98255');box(-84,121,169,2,'#3b1d2d');
    for(let i=0;i<26;i++)box(rand(142)-83,107+rand(11),2+rand(22),1,'#ffb86939');
    for(const x of [-78,66]){box(x,122,12,15,ink);box(x+1,124,7,10,wine);box(x+2,124,3,10,'#a7594d')}
    books(-80,113,3);
    book(0,105,key==='resources'?ease(t/.73):1);
    if(key==='updates'){books(43,114,2);box(39,102,18,4,paper)}
    box(29,99,13,13,ink);box(29,100,12,11,'#ca575d');box(30,100,11,2,paper);
    box(41,101,4,7,amber);box(41,103,3,3,wine);
    for(let i=0;i<2;i++)for(let j=0;j<9;j++)box(32+i*5+sin(j*.62+t*4+i),97-j,1,1,'#fff9dfac');
    // A ginger cat asleep on the corner. Tail flicks once.
    const x=75;
    disc(x,108,15,7,ink);disc(x,107,13,6,'#d66c38');disc(x-7,108,8,6,'#faac52');
    for(const i of [0,5,10])box(x+i,102+(i===10?2:0),2,4,'#a44537');
    for(const i of [-14,-5])for(let j=0;j<6;j++)box(x+i+1-round(j/2),98+j,j+1,1,'#fcaf57');
    box(x-14,103,13,9,'#ffac52');box(x-12,107,3,1,ink);box(x-6,107,3,1,ink);
    box(x-10,109,5,2,'#fff0ba');
    for(let j=0;j<15;j++)box(x+11+j,107+sin(j*.33)*3+sin(t*3)*j*.22,3,3,j%7<2?'#af4736':'#eb893e');
    box(x-13,112,5,2,paper);box(x-6,112,4,2,paper);
    band(-L,120,W,16,['#100c1600','#100c16']);
  }
  function badge(x,y,symbol,pop){
    if(pop<=0)return;
    ctx.save();ctx.translate(round(x),round(y+6*(1-pop)));ctx.scale(pop,pop);
    box(-13,-12,27,25,ink);box(-16,-9,33,19,ink);box(-8,10,8,6,ink);box(-10,15,6,3,ink);
    box(-12,-10,25,21,paper);box(-14,-8,29,17,paper);box(-6,10,5,4,paper);box(-8,14,3,2,paper);
    if(symbol==='heart'){
      for(let i=0;i<7;i++)box(-7+i,i-1,15-i*2,2,'#df4560');
      for(const a of [-4,4])disc(a,-3,3,3,'#df4560');
      box(-5,-5,2,2,'#ffa396');
    }else if(symbol==='?'){
      box(-4,-7,9,3,wine);box(-6,-5,3,4,wine);box(3,-5,3,5,wine);
      box(1,-1,4,3,wine);box(-1,0,3,4,wine);box(-1,6,3,2,wine);
    }else if(symbol==='ok'){
      line(-7,-1,-2,4,'#73304c',3);line(-2,4,6,-6,'#73304c',3);
    }else{
      for(const i of [-6,0,6])box(i-1,-1,3,3,wine);
    }
    ctx.restore();
  }
  function sheet(x,y,c){
    box(x-9,y-12,19,25,ink);box(x-10,y-11,21,23,ink);box(x-8,y-10,17,21,paper);
    box(x-6,y-8,12,4,c);box(x-6,y-1,12,1,wine);box(x-6,y+2,10,1,wine);box(x-6,y+5,8,1,wine);
  }
  function scene(t){
    const motion=sin(t*3),a=ease((t-.12)/1.28),join=key==='welcome',pin=key==='resources';
    const left=join?-88+39*a:-49;
    reader(0,107,0,t,0);
    reader(left,111-(join?abs(sin(a*PI*6))*3:0),1,t,join?ease((t-.8)/.36)*(1-ease((t-2.14)/.42)):0);
    reader(51,111,2,t,join?ease((t-1.57)/.31)*(1-ease((t-2.7)/.36)):0);
    desk(t);
    if(join){
      badge(left,40+motion,t<1.4?'?':'...',ease((t-.22)/.31));
      badge(51,42-motion,t<2.3?'...':'heart',ease((t-1.22)/.34));
      const arc=ease((t-1.35)/1.03);
      if(arc>0&&arc<1)for(let j=0;j<4;j++) {
        const f=max(0,arc-j*.055);
        star(-29+f*59,42-sin(f*PI)*15,paper,j?1:2);
      }
      if(t>2.31){star(70,31,gold);star(32,50,paper,1)}
    }else if(pin){
      const q=1-ease((t-1.02)/.32);
      if(q>0){
        badge(-49,40,'?',ease(t/.26)*q);
        badge(51,42,'?',ease((t-.37)/.26)*q);
      }
      const v=ease((t-.76)/.94),y=round(91-v*55+motion);
      if(v){
        ctx.save();ctx.translate(0,y);ctx.scale(.35+v*1.08,.35+v*1.08);
        flare(0,0,36,'#bcd6ffda');sheet(0,0,'#7161ae');
        if(t>1.66){
          const h=-13-15*(1-ease((t-1.66)/.36));
          line(8,h,4,h+8,ink,2);box(5,h-2,10,6,ink);box(7,h-5,7,7,'#df4461');
          box(6,h-1,9,3,'#fb5972');box(8,h-4,4,1,paper);
        }
        ctx.restore();
      }
      if(t>2){star(-22,30,paper);star(22,49,gold,3)}
      badge(-49,40+motion,'ok',ease((t-2.07)/.35));
      badge(51,42-motion,'ok',ease((t-2.28)/.35));
    }else{
      for(const dir of [-1,1]){
        const lift=ease((t-(dir===1?.52:.1))/.65);
        const merge=ease((t-1.35)/.86);
        if(lift){
          const x=dir*(49-29*merge);
          const y=91-lift*51-6*merge-6*sin(merge*PI);
          sheet(round(x),round(y),dir===1?'#8460ac':'#da6748');
        }
      }
      if(t>2.06){
        const y=round(34+motion);
        flare(0,y,22,'#fff0a8b3');
        disc(0,y,8,8,ink);disc(0,y,6,6,'#ffd358');box(-3,y-4,3,4,paper);
        box(-4,y+5,9,6,ink);box(-2,y+6,5,2,gold);box(-2,y+9,5,1,paper);
        for(const i of [-1,0,1])line(i*6,y-9,i*8,y-12,paper,2);
      }
    }
  }
  function paint(now){
    if(!H)return;
    const t=reduced.matches?4.6:min(4.6,(now-since)/1000);
    ctx=view;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
    ctx.translate(L,-top);seed=188;
    for(let i=0;i<54;i++){
      const x=rand(205)-102,y=rand(98)+7;
      box(x+2*cos(t+i),y-3*sin(t*.87+i),1,1,i%2?'#fffeb8bc':'#fffdf677');
    }
    scene(t);
  }
  function tick(now){
    frame=0;
    if(!visible||document.hidden)return;
    const end=reduced.matches||now-since>=4600;
    if(now-last>=40||end){paint(now);last=now}
    if(!end)frame=requestAnimationFrame(tick);
  }
  function play(){cancelAnimationFrame(frame);last=-Infinity;tick(performance.now())}
  function size(){
    const crown=stage.offsetTop;
    stage.style.setProperty('--crown',crown+'px');
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    room.style.setProperty('--room-height',h+'px');
    const unit=min(w/222,max(w/620,h/136));
    W=round(w/unit);L=floor(W/2);H=round((h+crown)/unit);top=136-H;
    canvas.width=backing.width=W;canvas.height=backing.height=H;
    scenery();play();
  }
  function show(hour){
    since=performance.now();
    if(key!==hour){key=hour;p=hours[key];scenery()}
    play();
  }
  stage.hidden=false;
  room.classList.add('enhanced');
  size();
  if('ResizeObserver' in window){
    const resizer=new ResizeObserver(size);
    resizer.observe(stage);resizer.observe(room.querySelector('.feature'));
  }else window.addEventListener('resize',size);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([item])=>{visible=item.isIntersecting;play()}).observe(stage);
  }
  document.addEventListener('visibilitychange',play);
  reduced.addEventListener('change',play);
  return {show};
};

window.makeLibrarySound = function makeLibrarySound(button, current) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!button || !Audio) {
    if (button) button.hidden = true;
    return () => {};
  }

  // Start time, semitones above F4, and strike strength.
  const phrases = {
    welcome:   [[0, 0, .082], [.118, 4, .062], [.152, 7, .054]],
    updates:   [[0, 2, .065], [.064, 7, .058], [.222, 4, .068], [.295, 0, .058]],
    resources: [[.172, 16, .051]]
  };

  function render(key) {
    const rate = audio.sampleRate, notes = phrases[key];
    const pin = key === 'resources', length = pin ? .49 : .38;
    const buffer = audio.createBuffer(1, Math.ceil((notes[notes.length - 1][0] + length) * rate) + 1, rate);
    const samples = buffer.getChannelData(0);
    if (pin) {
      // Three sheets slipping past a thumb, each quicker and lighter.
      let fast = 0, slow = 0;
      for (const [offset, duration, level] of [[0, .066, .079], [.062, .052, .065], [.112, .04, .052]]) {
        const start = Math.round(offset * rate);
        for (let i = 0; i < duration * rate; i++) {
          fast += (Math.random() * 2 - 1 - fast) * .44;
          slow += (fast - slow) * .18;
          samples[start + i] += level * (fast - slow) * Math.sin(Math.PI * i / (rate * duration)) ** 2;
        }
      }
    }
    for (const [offset, pitch, strength] of notes) {
      const start = Math.round(offset * rate), omega = 2 * Math.PI * 349.228 * 2 ** (pitch / 12);
      for (let i = 0; i < length * rate; i++) {
        const t = i / rate, phase = omega * t;
        const body = pin ? Math.sin(phase) + .14 * Math.sin(phase * 2.03)
                         : Math.sin(phase) - .11 * Math.sin(phase * 3) + .18 * Math.sin(phase * 4.1) * Math.exp(-48 * t);
        const envelope = Math.min(1, t / .004) * Math.exp((pin ? -7 : -13) * t) * (1 - t / length);
        samples[start + i] += strength * body * envelope;
      }
    }
    return buffer;
  }

  let audio, playing, enabled = false, generation = 0;
  function setEnabled(value) {
    enabled = value;
    button.setAttribute('aria-pressed', String(value));
    const label = value ? 'Sound on' : 'Sound off';
    button.querySelector('span').textContent = label;
    button.setAttribute('aria-label', label);
  }
  function stop(immediate) {
    generation++;
    if (!playing) return;
    const {source, gain} = playing;
    playing = null;
    if (immediate) {
      source.disconnect();
      source.stop();
    } else {
      const now = audio.currentTime;
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0, now + .01);
      source.stop(now + .011);
    }
  }
  async function cue(key) {
    if (!enabled || document.hidden || !Array.isArray(phrases[key])) return;
    stop(false);
    const request = generation;
    try {
      if (!audio || audio.state === 'closed') audio = new Audio();
      if (audio.state !== 'running') await audio.resume();
      if (request !== generation || document.hidden) return;
      const source = audio.createBufferSource(), gain = audio.createGain();
      source.buffer = render(key);
      gain.gain.value = 4.5; // Keep room for two cues during the short crossfade.
      source.connect(gain);
      gain.connect(audio.destination);
      source.onended = () => {
        gain.disconnect();
        if (playing?.source === source) playing = null;
      };
      source.start();
      playing = {source, gain};
    } catch {
      if (request !== generation) return;
      // A temporary failure to resume audio should allow another tap.
      setEnabled(false);
    }
  }
  button.addEventListener('click', () => {
    setEnabled(!enabled);
    if (enabled) cue(current());
    else stop(true);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(true);
  });
  setEnabled(false);
  button.hidden = false;
  return cue;
};

// All posts are readable anchor destinations before this enhancement runs.
(() => {
  const room = document.querySelector('.reading-room');
  const channels = room.querySelector('.channel-list');
  const tabs = [...channels.querySelectorAll('a')];
  const posts = tabs.map(tab => document.getElementById(tab.hash.slice(1)));
  const replay = room.querySelector('#room-replay');
  let active = 0;
  const current = () => posts[active].id;
  const cue = window.makeLibrarySound(room.querySelector('#room-sound'), current);
  const stage = window.openReadingRoom(room);
  const play = () => {
    if (stage) stage.show(current());
    cue(current());
  };
  if (stage) {
    replay.hidden = false;
    replay.addEventListener('click', play);
  }
  function select(index) {
    active = index;
    document.body.dataset.hour = current();
    tabs.forEach((tab, i) => {
      const selected = i === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      posts[i].hidden = !selected;
    });
    play();
  }
  function visit(index) {
    select(index);
    if (location.hash !== tabs[index].hash) {
      try { history.replaceState(null, '', tabs[index].hash); } catch { /* local file preview */ }
    }
  }
  channels.setAttribute('role','tablist');
  tabs.forEach((tab, index) => {
    tab.setAttribute('role','tab');
    tab.setAttribute('aria-controls',posts[index].id);
    posts[index].setAttribute('role','tabpanel');
    posts[index].tabIndex = 0; // Inactive posts are hidden and leave the tab order.
    tab.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      visit(index);
    });
    tab.addEventListener('keydown', event => {
      const target = {ArrowRight:(index+1)%tabs.length, ArrowLeft:(index+tabs.length-1)%tabs.length,
                      Home:0, End:tabs.length-1, ' ':index}[event.key];
      if (!Number.isInteger(target)) return;
      event.preventDefault();
      visit(target);
      tabs[target].focus({preventScroll:true});
    });
  });
  const inside = room.querySelector('.inside');
  function frameChannel() {
    const fits = inside.getBoundingClientRect().height <= window.innerHeight;
    inside.scrollIntoView({block:fits ? 'center' : 'start'});
  }
  function revealChannel() {
    const index = tabs.findIndex(tab => tab.hash === location.hash);
    if (index < 0) return;
    if (active !== index) select(index);
    frameChannel();
  }
  const entry = tabs.findIndex(tab => tab.hash === location.hash);
  select(entry < 0 ? 0 : entry);
  if (entry >= 0) window.addEventListener('load', revealChannel, {once:true});
  window.addEventListener('hashchange', revealChannel);
  document.querySelector('.editorial a').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    visit(1);
    if (event.detail === 0) tabs[1].focus({preventScroll:true});
    frameChannel();
  });
})();
