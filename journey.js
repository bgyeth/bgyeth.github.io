// The pier is laid out from the actual five step buttons. The skyline is
// cached once per layout. Only the actors, water and lights move on a visit.
window.makePier = function makePier(journey) {
  const scene=journey.querySelector('.pier-stage');
  const canvas=scene.querySelector('canvas'), view=canvas.getContext('2d');
  if(!view) return;
  const backdrop=document.createElement('canvas');
  const route=[...journey.querySelectorAll('.journey-route button')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {sin,cos,PI,round,min,max,abs,floor}=Math;
  const ink='#100f2b', deep='#1a1744', ice='#dcdeff', lit='#ffe5b2', pink='#ff98c2';
  const telegram=new Image();
  const stops={payment:0,match:1,hold:1,review:1,invite:2,welcome:3,manage:4};
  let width,height,top,sea,deck,end,scale,moon,wheel,kiosk,gate,door,lounge;
  let ctx,seed,key='payment',since=0,actionStart=0,visible=true,frame=0,prev=-100,origin,raised=0;
  const points=[],stars=[],glints=[];
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  const pick=n=>floor(rand()*n);
  function ease(t){t=max(0,min(1,t));return t*t*(3-2*t);}
  // Day palette for this landscape. Keep the current interaction and clock.
  let day=document.documentElement.dataset.theme==='day';
  const daylight={
    '#08091b':'#faf9f6','#15173a':'#f5faff','#25265c':'#dbefff','#5255aa':'#85cffa',
    '#a383d9':'#8adef2','#f6afc3':'#ffe6ac','#7661ad':'#aed0d7','#272355':'#5688aa',
    '#4f498f':'#89b2cc','#8d79cb':'#84dfea','#4f54a6':'#36adc7','#1e2863':'#167491',
    '#101029':'#125b72','#0c0c1e':'#f5f6f5','#090909':'#faf9f6','#09091500':'#f5f6f500',
    '#131338':'#206356','#282049':'#825a45','#4c4576':'#76ae5c','#dcc0df':'#fff1b9',
    '#a988bf':'#e9b479','#8e79b3':'#b9785b','#a287b8':'#e6a273','#614f89':'#a6664e',
    '#36346f':'#4b8a98','#211f53':'#396975','#393a79':'#dd674e','#151737':'#a43f35',
    '#1e2051':'#c85342','#c0baff':'#fffada','#9da0f7':'#ffdb9c','#9c95dc':'#ffe2bb',
    '#ffe4ad':'#d5f4ff','#fe9795':'#80c8e1','#dbace5aa':'#ffffffcc','#a6a3fc77':'#ffffffa6',
    '#c9baff':'#a3e9f2','#cdb0f3':'#fffbe8'
  };
  function pigment(c){return day && typeof c==='string' ? daylight[c] || c : c}
  document.addEventListener('harbourtheme',()=>{
    day=document.documentElement.dataset.theme==='day';
    compose();
  });
  function box(x,y,w,h,c){
    ctx.fillStyle=pigment(c);
    ctx.fillRect(round(x),round(y),max(1,round(w)),max(1,round(h)));
  }
  function line(x,y,b,d,c,n=1){
    const steps=max(1,round(max(abs(b-x),abs(d-y))));
    for(let i=0;i<=steps;i++)box(x+(b-x)*i/steps,y+(d-y)*i/steps,n,n,c);
  }
  function oval(x,y,rx,ry,c){
    ry=max(1,round(ry));
    for(let j=-ry;j<=ry;j++){
      const side=round(Math.sqrt(1-j*j/(ry*ry))*rx);
      box(x-side,y+j,side*2+1,1,c);
    }
  }
  function sparkle(x,y,c){
    box(x-1,y,3,1,c);box(x,y-2,1,5,c);
  }
  function glow(x,y,r,c){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');
    box(x-r,y-r,2*r,2*r,g);
  }
  function fade(y1,y2,colors){
    const g=ctx.createLinearGradient(0,y1,0,y2);
    for(const [at,c] of colors)g.addColorStop(at,pigment(c));
    return g;
  }
  function logo(asset,x,y,size){
    if(!asset.naturalWidth)return;
    const n=round(size);
    ctx.drawImage(asset,round(x-n/2),round(y-n/2),n,n);
  }

  function dusk(){
    const horizon=sea-top;
    box(0,0,width,sea,fade(0,sea,[[0,'#08091b'],[.39,'#15173a'],[.61,'#25265c'],
      [.78,'#5255aa'],[.92,'#a383d9'],[1,'#f6afc3']]));
    if(!day)for(let j=0;j<width*sea/305;j++){
      const a=pick(width),b=pick(sea);
      ctx.globalAlpha=b<top?.09+.14*rand():.43+rand()*.57;
      if(j%17===0&&b>top){sparkle(a,b,'#fff4fc');stars.push([a,b]);}
      else box(a,b,1,1,j%3?ice:lit);
    }
    ctx.globalAlpha=1;
    const r=round(min(width*.046,horizon*.235)),cy=round(top+horizon*.39);
    if(day){
      glow(moon,cy,r*3.4,'#fff4bdde');
      oval(moon,cy,r,r,'#fff2a8');oval(moon,cy-1,r-2,r-2,'#fffde4');
      for(const [dx,dy,n] of [[-1.7,-.23,3],[1.36,.2,2],[1.8,-.12,4]]){
        const u=round(moon+r*dx),v=round(cy+r*dy);
        line(u-n,v-n*.5,u,v,'#344563');line(u,v,u+n,v-n*.5,'#344563');
      }
    }else{
    glow(moon,cy,r*3.3,'#e3bbff73');glow(moon,cy,r*1.7,'#efe6ffac');
    oval(moon,cy,r+1,r+1,'#c5caff');oval(moon,cy,r,r,'#fff1e2');
    oval(moon+1,cy-1,r-2,r-2,'#fff8eb');
    for(const [dx,dy,s] of [[-.45,.12,.12],[-.1,.59,.13],[.12,.49,.07],[.58,-.22,.1],[-.3,-.45,.17]]){
      oval(moon+r*dx,cy+r*dy,r*s,r*s,'#f0dfe581');
    }
    }
    // Horizontal windswept clouds and the last light over the water.
    for(let j=0;j<19;j++){
      const x=pick(width),y=sea-horizon*(.1+.74*rand()),span=10+pick(width*.116);
      const c=y>cy?'#dbace5aa':'#a6a3fc77';
      ctx.globalAlpha=.34+rand()*.46;
      for(let a=0;a<6;a++)box(x+pick(span),y-pick(6),4+pick(span*.7),1+pick(2),c);
      box(x+4,y,span,1,'#ffe4e7cc');box(x-5,y+3,span*.3,1,c);
    }
    ctx.globalAlpha=1;
    box(moon-r*1.5,cy+r*.72,r*1.68,2,'#e9d0f9');
    box(moon-r*2,cy+r*.85,r*2.55,1,'#ffdeec');
    for(let x=0;x<width;x++){
      const p=x/width;
      const ht=horizon*(.16+.057*sin(p*23)+.07*cos(p*32)+.021*sin(p*70));
      box(x,sea-ht,1,ht+1,'#7661ad');
    }
    for(let j=0;j<2;j++){
      for(let x=0;x<width;){
        const w=4+pick(7),d=1+pick(12)+round(horizon*((1+cos(x*.045+j*3))*.061));
        const c=j?'#272355':'#4f498f';
        box(x,sea-d,w,d,c);
        if(rand()>.48)box(x+1,sea-d-2,w-3,3,c);
        if(d>15&&rand()>.6){box(x+3,sea-d-8,1,8,c);box(x+3,sea-d-8,1,1,pink);}
        for(let a=1;a<w-2;a+=3)for(let b=2;b<d-1;b+=4)
          if(rand()>.51)box(x+a,sea-b,2,1,rand()>.32?'#ffcdb3':'#99cfff');
        x+=w+pick(3);
      }
    }
    box(0,sea,width,end-sea,fade(sea,end,[[0,'#8d79cb'],[.24,'#4f54a6'],[.58,'#1e2863'],[1,'#101029']]));
    box(0,sea,width,1,'#cdb0f3');
    for(let j=0;j<width*1.15;j++){
      const y=sea+1+pick(end-sea),v=(y-sea)/(end-sea);
      const x=j%5===0?moon+round((rand()-.5)*(18+35*v)):pick(width);
      const ref=abs(x-moon)<7+v*18,span=1+pick(3+11*v);
      box(x-span/2,y,span,1,ref?'#ffe7e5aa':(j%2?'#27276988':'#bfb6ff63'));
      if(j%8===0)glints.push([x,y,span,ref]);
    }
    // The fairground on the other side of the bay.
    const radius=round(scale*14);
    for(let j=0;j<2;j++)line(wheel,sea-radius-2,wheel+(j?1:-1)*radius*.67,sea-1,deep,2);
  }
  function fair(t){
    const r=round(scale*14),y=sea-r-2;
    for(let j=0;j<12;j++){
      const a=j*PI/6+t*.07,dx=cos(a)*r,dy=sin(a)*r;
      line(wheel,y,wheel+dx,y+dy,'#554884');
      line(wheel+dx,y+dy,wheel+cos(a+PI/6)*r,y+sin(a+PI/6)*r,'#524077');
      box(wheel+dx-1,y+dy,2,2,j%2?'#ffe1ba':'#f895c2');
    }
    sparkle(wheel,y,lit);
  }
  function palm(a,b,h,lean){
    const c='#131338',x=a+lean,y=b-h;
    for(let j=0;j<h;j++){
      const u=j/h,k=a+lean*u*u;
      box(k,b-j,h*(.075-.04*u),1,c);
      if(j%6===1)box(k-1,b-j,h*.055,1,'#282049');
    }
    for(const [dx,dy,bow] of [[-.46,.2,.17],[-.46,-.05,.15],[-.31,-.19,.11],[-.1,-.32,.03],
      [.16,-.26,.08],[.36,-.17,.1],[.54,.06,.21],[.39,.24,.16],[.13,.32,.12],[-.21,.25,.16]]){
      let px=x,py=y;
      for(let i=1;i<=25;i++){
        const v=i/25,fx=x+h*dx*v,fy=y+h*(dy*v-4*bow*v*(1-v));
        const length=h*(.03+sin(v*PI)*(.065+.055*rand()));
        line(px,py,fx,fy,c,1.5);
        if(i%5!==1)line(fx,fy,fx+Math.sign(dx)*length*.61,fy+length,c);
        if(i%3===0)box(fx,fy-1,2,1,'#4c4576');
        px=fx;py=fy;
      }
    }
  }
  function boardwalk(){
    const spacing=round(max(17,scale*32));
    for(let a=5;a<width;a+=spacing){
      const b=deck+15+pick(6);
      box(a,deck,6,b-deck+6,ink);box(a+1,deck+7,1,10,'#605187');
      line(a+3,deck+18,a+14,deck+6,ink,3);
      for(let i=0;i<4;i++)box(a+pick(3),b+7+i*2,5,1,'#10102ea1');
    }
    box(0,deck,width,10,ink);
    for(let i=0;i<5;i++)box(0,deck+i,width,1,['#dcc0df','#a988bf','#8e79b3','#a287b8','#614f89'][i]);
    box(0,deck+7,width,1,'#584273');
    for(let a=0;a<width;a+=12)line(a,deck,a+2,deck+4,'#43345f');
    for(let i=0;i<width/6;i++)box(pick(width),deck+pick(4),2+pick(6),1,'#ecd3f461');
    for(let a=8;a<width;a+=spacing){
      box(a,deck+5,5,5,deep);box(a+1,deck+6,3,2,'#ffd294');glow(a+2,deck+7,9,'#fd996653');
    }
    box(0,end-20,width,height-end+21,fade(end-20,end+1,[[0,'#09091500'],[1,'#0c0c1e']]));
    box(0,end,width,height-end,fade(end,height,[[0,'#0c0c1e'],[.94,'#090909']]));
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

  function sign(a,b,s,asset){
    const edge=round(s*.58);
    oval(a,b,edge+2,edge+2,ink);oval(a,b,edge,edge,'#529dd0');
    logo(asset,a,b,s);
  }
  function canopy(x1,y1,x2,y2,dip){
    const len=max(1,round(x2-x1));
    for(let j=0;j<=len;j++){
      const t=j/len,b=y1+(y2-y1)*t+dip*4*t*(1-t);
      box(x1+j,b,1,1,ink);
      if(j%max(6,round(scale*10))===2){
        box(x1+j,b,1,3,ink);box(x1+j,b+2,2,2,j%3?lit:'#ffd0ef');
        glow(x1+j,b+3,5,'#ffb47191');
      }
    }
  }
  function clubhouse(){
    const u=scale,x=lounge;
    const part=(a,b,w,h,c)=>box(x+a*u,deck+b*u,w*u,h*u,c);
    const roof=(a,b,c,d,color,n)=>line(x+a*u,deck+b*u,x+c*u,deck+d*u,color,n*u);
    // Slatted walls, a shingled roof and an illuminated lintel.
    part(-46,-57,92,57,ink);part(-44,-55,88,55,'#36346f');
    for(let j=-52;j<0;j+=4)part(-44,j,88,1,'#211f53');
    for(let i=0;i<=36*u;i++){
      const v=i/u,half=round(v*1.64*u);
      box(x-half,deck-92*u+i,half*2+1,1,floor(v)%5?'#393a79':'#151737');
      if(floor(v)%5===2)
        for(let a=-half+5;a<half;a+=9)box(x+a,deck-92*u+i,1,2,'#1e2051');
    }
    roof(-60,-56,0,-94,ink,4);roof(0,-94,59,-56,ink,4);
    roof(-60,-57,0,-95,'#c0baff',1);roof(0,-95,60,-57,'#9da0f7',1);
    part(-60,-56,121,6,ink);part(-59,-56,119,1,'#9c95dc');
    part(-46,-50,92,2,'#58487b');
    for(let a=-51;a<=52;a+=8){part(a,-53,2,2,lit);glow(x+a*u,deck-52*u,5*u,'#ffbb7078');}
    sign(x,deck-71*u,22*u,telegram);
    // An original five-row sign so the lettering snaps to the artwork grid.
    const letters=['100100100100111','111101101101111','101101101101111','101111111111101','111100101101111','111100110100111'];
    const pixel=max(1,floor(38*u/23));
    for(let i=0;i<letters.length;i++)for(let j=0;j<15;j++){
      if(letters[i][j]==='1')
        box(x+18*u+(4*i+(j%3)-11.5)*pixel,deck-41*u+(floor(j/3)-2.5)*pixel,pixel,pixel,lit);
    }
    part(-3,-37,42,28,ink);
    const light=fade(deck-35*u,deck-10*u,[[0,'#ffe4ad'],[1,'#fe9795']]);
    part(-1,-35,38,24,light);
    glow(x+18*u,deck-24*u,34*u,'#ffb15844');
    // Leave the left pane free for Maya.
    for(let i=1;i<3;i++){
      const cx=x+(5+i*12)*u,cy=deck-(20+i%2*2)*u;
      oval(cx,cy,3.3*u,3.7*u,'#483059');
      oval(cx,cy+8*u,5*u,4.3*u,'#483059');
    }
    part(-2,-29,40,1.5,deep);part(10,-35,2,26,deep);part(24,-35,2,26,deep);
    part(-4,-10,44,3,'#191733');part(-5,-11,45,1,'#c797b8');
    for(const a of [-44,41]){part(a,-50,3,50,ink);part(a,-49,1,49,'#6c5b94');}
    part(-36,-45,27,45,ink);part(-35,-45,25,1,lit);
    part(-34,-43,23,43,light);part(-32,-42,2,41,'#ae616c');
    for(let j=0;j<3;j++)pot(x+(41+j*7)*u,deck,1-j*.16);
  }
  function pot(a,b,size){
    const u=size*scale;
    for(let i=-3;i<=3;i++){
      const h=14-abs(i*2);
      line(a,b-6*u,a+i*2*u,b-(h+5)*u,'#487990',2*u);
      line(a+i*2*u,b-(h+5)*u,a+i*2.7*u,b-(h+3)*u,'#86bcb6',2*u);
    }
    box(a-4*u,b-6*u,8*u,6*u,'#8d5365');box(a-5*u,b-7*u,10*u,2*u,'#ecaa8e');
  }
  function entrance(lift,open){
    const u=scale;
    const panel=round((1-open)*23*u);
    if(panel>0){
      const left=round(lounge-34*u);
      box(left,deck-43*u,panel,43*u,'#23204c');
      box(left,deck-42*u,panel,39*u,'#443878');
      if(panel>11*u) {
        box(left+2*u,deck-39*u,panel-4*u,13*u,'#e99c96');
        box(left+3*u,deck-39*u,panel-6*u,9*u,'#ffc9a4');
        box(left+panel-4*u,deck-20*u,2*u,3*u,lit);
      }
    }
    if(open>.4)glow(door,deck-18*u,28*u,'#ffca7890');
    const lamp=key==='hold'?'#ff699d':lift>.6?'#a6f6ff':'#f6adc5';
    box(gate-4*u,deck-26*u,8*u,26*u,ink);
    box(gate-3*u,deck-19*u,6*u,18*u,'#575382');
    box(gate-5*u,deck-29*u,10*u,11*u,ink);
    box(gate-3*u,deck-27*u,6*u,5*u,lamp);
    const angle=lift*PI*.48;
    const arm=t=>[gate+t*u*cos(angle),deck-(23+t*sin(angle))*u];
    line(...arm(1),...arm(26),ink,4*u);
    line(...arm(2),...arm(25),lamp,2*u);
    for(let i=5;i<25;i+=7)line(...arm(i),...arm(i+2),'#6b5283',2*u);
    glow(gate,deck-25*u,13*u,lift>.6?'#a3faff65':'#ff609464');
  }

  // Maya's silhouette, satchel and scarf stay recognizable across the pier.
  function maya(a,walk,dir,blink,depth=0){
    const u=scale*(1-.28*depth),b=deck-round(abs(sin(walk))*u+5*scale*depth);
    const px=(x,y,w,h,c)=>box(a+(dir===1?x:-x-w)*u,b+y*u,w*u,h*u,c);
    const swing=round(sin(walk)*3);
    if(!depth)oval(a,deck+1,10*u,1.7*u,'#14133199');
    for(const d of [-1,1]){
      const foot=d*(swing+2);
      px(foot-1,-9,3,8,deep);px(foot-1,-2,4,2,'#fce3d9');
    }
    px(-6,-18,12,10,ink);px(-5,-18,10,9,'#8679f8');
    px(-8,-17,4,7,'#3a2954');px(-8,-16,3,5,'#ba689c');
    px(3,-15-swing*.34,3,6,'#ecab83');px(2,-17,4,4,'#b3a4ff');
    px(-5,-21,10,4,'#d38669');
    px(-6,-30,13,11,ink);px(-4,-32,10,4,ink);
    px(-8,-29,4,6,'#2c2042');
    if(depth>0 && depth<.9){
      // Turn away from the pier and step up over the threshold.
      px(-5,-30,7,1,'#654575');px(-6,-20,12,2,'#fa799f');
      px(-4,-17,9,8,'#43234a');px(-3,-16,7,6,'#ba689c');
      px(-3,-15,7,2,'#ffbbbd');
      return;
    }
    px(-3,-27,10,7,'#efb38d');px(-2,-26,10,4,'#ffd1a2');
    px(4,-26,1,blink?1:3,ink);
    px(-4,-28,8,2,'#2b1a39');px(-5,-26,3,4,ink);px(-5,-30,7,1,'#654575');
    px(-6,-20,12,2,'#fa799f');px(-10,-19,6,2,'#db5681');
    px(-12,-20+swing*.4,4,2,'#ffc2b7');
  }

  function badge(a,b,type){
    const u=scale,c=type==='hold'?'#ffbed2':'#e2eaff';
    const px=(x,y,w,h,col)=>box(a+x*u,b+y*u,w*u,h*u,col);
    const sl=(x,y,z,v,col,n=1)=>line(a+x*u,b+y*u,a+z*u,b+v*u,col,n*u);
    glow(a,b,25*u,type==='hold'?'#eb668852':'#d6ccff69');
    px(-16,-10,32,20,ink);px(-14,-12,28,24,ink);
    px(-15,-9,30,18,c);px(-13,-11,26,22,c);
    if(type==='hold'){
      sl(-14,-8,0,2,'#8b416a',2);sl(0,2,13,-8,'#8b416a',2);
      px(6,1,12,12,'#5c264e');px(9,3,2,8,pink);px(13,3,2,8,pink);
    } else if(type==='invite'){
      px(-13,-8,18,16,'#156db4');
      for(let i=0;i<4;i++)px(7,-8+5*i,1,2,'#656195');
      for(let i=0;i<6;i++)px(9,-8+3*i,4,1,'#3c3a73');
      logo(telegram,a-4*u,b,14*u);
    } else if(type==='welcome'||type==='manage'){
      px(-9,10,6,5,c);px(-9,14,3,2,c);
      for(let i=-1;i<=1;i++)px(i*7-1,-2,3,3,'#38396c');
    } else {
      oval(a-7*u,b-3*u,3*u,3*u,'#6352a6');
      oval(a-7*u,b+4*u,5*u,3*u,'#6352a6');
      sl(0,-1,4,3,'#403f8b',2);sl(4,3,10,-5,'#403f8b',2);
    }
  }
  function flight(t){
    // The lounge sends a private invitation back to the waiting member.
    const from=lounge-14*scale,to=gate-16*scale;
    const position=v=>[from+(to-from)*v,deck-scale*(73-19*v+15*sin(PI*v))];
    for(let i=0;i<18*t;i++){
      const [a,b]=position(i/18);
      box(a,b,2,1,'#f5f1ff');
    }
    const [a,b]=position(t);
    glow(a,b,19*scale,'#97dfffbc');
    for(let j=0;j<16*scale;j++)box(a-9*scale+j,b-j*.32,1,1+j*.64,ice);
    line(a-8*scale,b,a+6*scale,b+scale,'#7893e8',1);
    line(a+scale,b,a+4*scale,b+7*scale,'#9ea8fc',2);
  }
  function compose(){
    const area=scene.getBoundingClientRect(),rect=canvas.getBoundingClientRect();
    if(!area.height||!rect.width||!rect.height)return;
    const pitch=max(1.5,min(2.55,rect.width/248),rect.width/600,rect.height/675);
    width=round(rect.width/pitch);height=round(rect.height/pitch);
    top=round((area.top-rect.top)*height/rect.height);
    end=round((area.bottom-rect.top)*height/rect.height);
    const depth=end-top;
    points.length=0;
    for(const button of route){
      const bounds=button.getBoundingClientRect();
      points.push(round((bounds.left+bounds.width/2-rect.left)*width/rect.width));
    }
    scale=min(depth/127,width/326,(points[4]-points[0])/218);
    if(scale<=0){width=0;return;}
    kiosk=points[0];door=points[3];lounge=round(door+22.5*scale);
    gate=round(door-51*scale);
    deck=end-round(max(21,depth*.177));
    sea=round(deck-min(depth*.28,scale*43));
    moon=round(points[1]+(points[2]-points[1])*.49);
    wheel=round(kiosk+(points[1]-kiosk)*.66);
    canvas.width=backdrop.width=width;canvas.height=backdrop.height=height;
    ctx=backdrop.getContext('2d');seed=1403;stars.length=glints.length=0;
    dusk();
    // The tallest leaf sweeps above its trunk. Keep the crown below the copy.
    const frondLimit=(deck-top-6)/1.41;
    palm(-6,deck,min(scale*110,frondLimit),round(width*.043));
    palm(width-6,deck,min(scale*101,frondLimit),-round(width*.04));
    palm(width+12,deck,min(frondLimit,scale*71),-round(width*.044));
    boardwalk();
    clubhouse();
    canopy(0,deck-65*scale,kiosk-21*scale,deck-57*scale,10*scale);
    box(kiosk-21*scale,deck-59*scale,2*scale,59*scale,ink);
    canopy(lounge+51*scale,deck-54*scale,width,deck-78*scale,15*scale);
    for(const [a,n] of [[kiosk-25*scale,.87],[kiosk-33*scale,.7],[lounge+48*scale,.82]])pot(a,deck,n);
    draw(performance.now());
  }

  function inside(a,walk,depth,blink){
    // The wall hides the walk from the door to the window. Keep the
    // character behind the frame, with only her upper body above the sill.
    ctx.save();
    ctx.beginPath();
    const cut=(x,y,w,h)=>ctx.rect(round(lounge+x*scale),round(deck+y*scale),round(w*scale),round(h*scale));
    cut(-34,-43,23,43);
    cut(-1,-27,11,16);
    ctx.clip();
    maya(a,walk,1,blink,depth);
    ctx.restore();
  }
  const indoors=step=>step==='welcome'||step==='manage';
  function state(now){
    const elapsed=reduced.matches?5:max(0,(now-since)/1000);
    const target=[kiosk+32*scale,points[1]+7*scale,gate-16*scale,door,door][stops[key]];
    const from=origin===null?kiosk+27*scale:kiosk+(door-kiosk)*origin;
    const duration=min(1.7,.39+abs(target-from)/(95*scale));
    const progress=ease(elapsed/duration);
    const entry=indoors(key)?elapsed-duration:-1;
    const lift=Number(key==='invite'||indoors(key));
    const open=(raised+(lift-raised)*ease((elapsed-(key==='invite'?.85:0))/.54))*(1-ease((entry-.52)/.38));
    const panel=indoors(key)?ease((entry+.51)/.42)*(1-ease((entry-.72)/.35)):0;
    return {elapsed,guest:from+(target-from)*progress,open,panel,entry,progress,dir:target<from?-1:1,dist:abs(target-from)};
  }
  function draw(now){
    if(!width)return;
    const {elapsed:t,guest,open,panel,entry,progress,dir,dist}=state(now);
    ctx=view;ctx.drawImage(backdrop,0,0);
    fair(t);
    for(const [a,b] of stars)if(sin(a+t*3)>.22)sparkle(a,b,'#fff5e8');
    for(const [a,b,n,ref] of glints){
      ctx.globalAlpha=.5+cos(a+b+t*3)*.46;
      box(a+sin(t*2+b)*2,b,n,1,ref?'#fff8eb':'#c9baff');
    }
    ctx.globalAlpha=1;
    if(!day&&t<1.5){
      const f=ease(t/1.45);
      ctx.globalAlpha=sin(f*PI);
      const a=width*(.66-.24*f),b=top+f*13;
      line(a,b,a+12,b-4,'#9fabff');sparkle(a,b,'#f5f1fc');
      ctx.globalAlpha=1;
    }
    const walk=progress===1||dist<scale?0:progress*PI*2*max(1,round(dist/(scale*21)));
    if(entry>0){
      const across=ease((entry-.36)/.77);
      inside(door+(lounge+4.5*scale-door)*across,entry<1.13?entry*PI*6:0,ease(entry/.46),entry>1.52&&entry<1.65);
    }
    ticketPrinter(kiosk,deck,scale,key==='payment'?ease(t/.58):1);
    entrance(open,panel);
    if(entry<=0)maya(guest,walk,progress===1?1:dir,t>1.8&&t<1.96);
    const bob=sin(t*3)*1.6;
    if(key==='payment'){
      if(t>.55&&t<1.18)sparkle(kiosk+12*scale,deck-(50+5*t)*scale,lit);
    }else if(key==='invite'&&t<1.05)flight(ease(t/1.05));
    else if(indoors(key)){
      const talking=reduced.matches?5:(now-actionStart)/1000;
      if(entry>1)badge(lounge-32*scale,deck-(62+bob)*scale,key);
      if(key==='manage'&&entry>1.23&&talking>.28){
        badge(lounge+33*scale,deck-(64-bob)*scale,'manage');
        for(const j of [-2,-1,1,2])sparkle(lounge+j*19*scale,deck-(86+6*sin(talking+j))*scale,j<0?lit:pink);
      }
    }else{
      const delay=key==='invite'?1.05:0;
      const by=deck-(49+bob+5*ease((t-delay)/.42))*scale;
      badge(guest,by,key);
      if(key==='hold')glow(gate,deck-25*scale,20*scale,'#ff739a64');
    }
  }
  function tick(now){
    frame=0;
    if(!visible)return;
    if(now-prev>=38||now>=actionStart+4400){draw(now);prev=now;}
    if(!reduced.matches&&now<actionStart+4400)frame=requestAnimationFrame(tick);
  }
  function play(){
    cancelAnimationFrame(frame);prev=-100;
    tick(performance.now());
  }
  function show(next){
    const now=actionStart=performance.now();
    // Welcome and Manage share one continuous entry, even on rapid clicks.
    if(indoors(key)&&indoors(next)){key=next;play();return;}
    if(width&&!indoors(key)){
      const current=state(now);
      origin=(current.guest-kiosk)/(door-kiosk);
      raised=current.open;
    }else {origin=null;raised=0;}
    key=next;since=now;play();
  }
  telegram.onload=compose;
  telegram.src='data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iMTAwMHB4IiBoZWlnaHQ9IjEwMDBweCIgdmlld0JveD0iMCAwIDEwMDAgMTAwMCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4KICAgIDwhLS0gR2VuZXJhdG9yOiBTa2V0Y2ggNTMuMiAoNzI2NDMpIC0gaHR0cHM6Ly9za2V0Y2hhcHAuY29tIC0tPgogICAgPHRpdGxlPkFydGJvYXJkPC90aXRsZT4KICAgIDxkZXNjPkNyZWF0ZWQgd2l0aCBTa2V0Y2guPC9kZXNjPgogICAgPGRlZnM+CiAgICAgICAgPGxpbmVhckdyYWRpZW50IHgxPSI1MCUiIHkxPSIwJSIgeDI9IjUwJSIgeTI9Ijk5LjI1ODM0MDQlIiBpZD0ibGluZWFyR3JhZGllbnQtMSI+CiAgICAgICAgICAgIDxzdG9wIHN0b3AtY29sb3I9IiMyQUFCRUUiIG9mZnNldD0iMCUiPjwvc3RvcD4KICAgICAgICAgICAgPHN0b3Agc3RvcC1jb2xvcj0iIzIyOUVEOSIgb2Zmc2V0PSIxMDAlIj48L3N0b3A+CiAgICAgICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDwvZGVmcz4KICAgIDxnIGlkPSJBcnRib2FyZCIgc3Ryb2tlPSJub25lIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+CiAgICAgICAgPGNpcmNsZSBpZD0iT3ZhbCIgZmlsbD0idXJsKCNsaW5lYXJHcmFkaWVudC0xKSIgY3g9IjUwMCIgY3k9IjUwMCIgcj0iNTAwIj48L2NpcmNsZT4KICAgICAgICA8cGF0aCBkPSJNMjI2LjMyODQxOSw0OTQuNzIyMDY5IEMzNzIuMDg4NTczLDQzMS4yMTY2ODUgNDY5LjI4NDgzOSwzODkuMzUwMDQ5IDUxNy45MTcyMTYsMzY5LjEyMjE2MSBDNjU2Ljc3MjUzNSwzMTEuMzY3NDMgNjg1LjYyNTQ4MSwzMDEuMzM0ODE1IDcwNC40MzE0MjcsMzAxLjAwMzUzMiBDNzA4LjU2NzYyMSwzMDAuOTMwNjcgNzE3LjgxNTgzOSwzMDEuOTU1NzQzIDcyMy44MDY0NDYsMzA2LjgxNjcwNyBDNzI4Ljg2NDc5NywzMTAuOTIxMjEgNzMwLjI1NjU1MiwzMTYuNDY1ODEgNzMwLjkyMjU1MSwzMjAuMzU3MzI5IEM3MzEuNTg4NTUxLDMyNC4yNDg4NDggNzMyLjQxNzg3OSwzMzMuMTEzODI4IDczMS43NTg2MjYsMzQwLjA0MDY2NiBDNzI0LjIzNDAwNyw0MTkuMTAyNDg2IDY5MS42NzUxMDQsNjEwLjk2NDY3NCA2NzUuMTEwOTgyLDY5OS41MTUyNjcgQzY2OC4xMDIwOCw3MzYuOTg0MzQyIDY1NC4zMDEzMzYsNzQ5LjU0NzUzMiA2NDAuOTQwNjE4LDc1MC43NzcwMDYgQzYxMS45MDQ2ODQsNzUzLjQ0ODkzOCA1ODkuODU2MTE1LDczMS41ODgwMzUgNTYxLjczMzM5Myw3MTMuMTUzMjM3IEM1MTcuNzI2ODg2LDY4NC4zMDY0MTYgNDkyLjg2NjAwOSw2NjYuMzQ5MTgxIDQ1MC4xNTAwNzQsNjM4LjIwMDAxMyBDNDAwLjc4NDQyLDYwNS42Njg3OCA0MzIuNzg2MTE5LDU4Ny43ODkwNDggNDYwLjkxOTQ2Miw1NTguNTY4NTYzIEM0NjguMjgyMDkxLDU1MC45MjE0MjMgNTk2LjIxNTA4LDQzNC41NTY0NzkgNTk4LjY5MTIyNyw0MjQuMDAwMzU1IEM1OTkuMDAwOTEsNDIyLjY4MDEzNSA1OTkuMjg4MzEyLDQxNy43NTg5ODEgNTk2LjM2NDc0LDQxNS4xNjA0MzEgQzU5My40NDExNjgsNDEyLjU2MTg4MSA1ODkuMTI2MjI5LDQxMy40NTA0ODQgNTg2LjAxMjQ0OCw0MTQuMTU3MTk4IEM1ODEuNTk4NzU4LDQxNS4xNTg5NDMgNTExLjI5Nzc5Myw0NjEuNjI1Mjc0IDM3NS4xMDk1NTMsNTUzLjU1NjE4OSBDMzU1LjE1NDg1OCw1NjcuMjU4NjIzIDMzNy4wODA1MTUsNTczLjkzNDkwOCAzMjAuODg2NTI0LDU3My41ODUwNDYgQzMwMy4wMzM5NDgsNTczLjE5OTM1MSAyNjguNjkyNzU0LDU2My40OTA5MjggMjQzLjE2MzYwNiw1NTUuMTkyNDA4IEMyMTEuODUxMDY3LDU0NS4wMTM5MzYgMTg2Ljk2NDQ4NCw1MzkuNjMyNTA0IDE4OS4xMzE1NDcsNTIyLjM0NjMwOSBDMTkwLjI2MDI4Nyw1MTMuMzQyNTg5IDIwMi42NTkyNDQsNTA0LjEzNDUwOSAyMjYuMzI4NDE5LDQ5NC43MjIwNjkgWiIgaWQ9IlBhdGgtMyIgZmlsbD0iI0ZGRkZGRiI+PC9wYXRoPgogICAgPC9nPgo8L3N2Zz4=';
  if('ResizeObserver' in window){
    const resize=new ResizeObserver(compose);
    for(const el of [scene,canvas,route[0]])resize.observe(el);
  }else window.addEventListener('resize',compose);
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;play();});
    observer.observe(scene);
  }
  reduced.addEventListener('change',play);
  return {show};
};

// A small set of related strikes, in seconds and semitones above D4.
window.makePierSound = function makePierSound(button) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!button || !Audio) return () => {};
  const phrases = {
    payment: [[0, 7], [.10, 14]],
    match:   [[0, 4], [.075, 7]],
    hold:    [[0, 4], [.15, 0]],
    review:  [[0, 4], [.10, 7], [.20, 12]],
    invite:  [[.16, 14], [.235, 16]],
    welcome: [[0, 0], [.09, 7], [.18, 16]],
    manage:  [[0, 7], [.165, 9], [.25, 12]]
  };

  function render(key) {
    const rate = audio.sampleRate, notes = phrases[key];
    const buffer = audio.createBuffer(1, Math.ceil((notes[notes.length - 1][0] + .54) * rate), rate);
    const samples = buffer.getChannelData(0);
    if (key === 'invite') {
      // Three little folds of band-limited noise before the paper plane arrives.
      let fast = 0, slow = 0;
      for (let i = 0; i < .21 * rate; i++) {
        const t = i / rate;
        fast += (Math.random() * 2 - 1 - fast) * .43;
        slow += (fast - slow) * .11;
        samples[i] = .09 * (fast - slow) * Math.sin(Math.PI * t / .07) ** 2 * (1 - t / .21);
      }
    }
    for (const [offset, pitch] of notes) {
      const omega = 2 * Math.PI * 293.665 * 2 ** (pitch / 12);
      const start = Math.round(offset * rate);
      const volume = key === 'hold' ? .066 : .098;
      for (let i = 0; i < .46 * rate; i++) {
        const t = i / rate, phase = omega * t;
        const envelope = Math.min(1, t / .005) * Math.exp(-10 * t) * (1 - t / .46);
        const glass = .22 * Math.sin(phase * 2.012) + .065 * Math.sin(phase * 4.13);
        samples[start + i] += volume * envelope * (Math.sin(phase) + Math.exp(-21 * t) * glass);
      }
    }
    const delay = Math.round(.073 * rate);
    for (let i = samples.length - 1; i >= delay; i--) samples[i] += .12 * samples[i - delay];
    return buffer;
  }

  let audio, playing, enabled = false, generation = 0;
  function setEnabled(value) {
    enabled = value;
    button.setAttribute('aria-pressed', String(value));
    button.querySelector('span').textContent = value ? 'Sound on' : 'Sound off';
  }
  function stop(immediate) {
    generation++;
    if (!playing) return;
    const {source, gain} = playing;
    playing = null;
    if (immediate) source.disconnect();
    const now = audio.currentTime;
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + .01);
    source.stop(now + .011);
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
      gain.gain.value = 2.8; // Keep room for two cues during the short crossfade.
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
    if (enabled) cue('payment');
    else stop(true);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(true);
  });
  setEnabled(false);
  button.hidden = false;
  return cue;
};

(() => {
  const journey = document.querySelector('#journey');
  const paths = document.querySelector('.journey-paths');
  const route = journey.querySelector('.journey-route');
  const steps = [...route.querySelectorAll('button')];
  const stub = journey.querySelector('.journey-stub');
  const next = journey.querySelector('.journey-next');
  const status = journey.querySelector('.journey-status');
  const stops = [...journey.querySelectorAll('[data-stop]')];
  const stamps = [...stub.querySelectorAll('[data-stamp]')];
  const order = ['payment', 'match', 'invite', 'welcome', 'manage'];
  const sound = window.makePierSound(document.querySelector('#pier-sound'));
  const pier = window.makePier(journey);
  let step = 0;
  let differentEmail = false;
  let reviewed = false;

  function show(index, announce = true) {
    const pending = differentEmail && !reviewed;
    step = pending ? Math.min(1, index) : index;
    const key = step === 1 && differentEmail ? (pending ? 'hold' : 'review') : order[step];
    const active = stops.find(el => el.dataset.stop === key);
    const stamp = stamps.find(el => el.dataset.stamp.split(' ').includes(key));

    for (const el of stops) el.hidden = el !== active;
    for (const el of stamps) el.hidden = el !== stamp;
    [...paths.children].forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === Number(differentEmail)));
    });
    steps.forEach((button, i) => {
      button.disabled = pending && i > 1;
      if (i === step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
      button.classList.toggle('passed', i < step);
    });
    route.style.setProperty('--progress', (100 * step / (steps.length - 1)) + '%');
    journey.classList.toggle('is-held', key === 'hold');
    next.querySelector('span').textContent = active.dataset.next;
    next.classList.toggle('restart', step === steps.length - 1);
    journey.dataset.stopName = key;
    pier?.show(key);
    if (announce) {
      sound(key);
      status.textContent = [
        'Step ' + (step + 1) + ' of ' + steps.length + '.',
        stamp.textContent.trim() + '.',
        active.querySelector('h3').textContent,
        active.querySelector('p').textContent
      ].join(' ');
    }
  }

  function start(exception) {
    differentEmail = exception;
    reviewed = false;
    show(exception ? 1 : 0);
  }
  paths.children[0].addEventListener('click', () => start(false));
  paths.children[1].addEventListener('click', () => start(true));
  steps.forEach((button, i) => button.addEventListener('click', () => show(i)));
  next.addEventListener('click', () => {
    if (step === 1 && differentEmail && !reviewed) {
      reviewed = true;
      show(1);
    } else if (step === steps.length - 1) {
      start(false);
    } else {
      show(step + 1);
    }
  });
  for (const el of [paths, route, next, stub]) el.hidden = false;
  journey.classList.add('interactive');
  show(0, false);
})();
