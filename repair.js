// Night shift. The email, sockets and receiving CRT tell the story of the
// same submission as the text. No canvas interaction or timing is required.
window.makeRelay=function makeRelay(bench){
  const stage=bench.querySelector('.relay-stage'),canvas=stage.querySelector('canvas');
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const {min,max,abs,sin,cos,PI,round,floor,sqrt}=Math;
  const ink='#0b0e22',lineColor='#24203b',shadow='#161932',red='#ff716e',
        lemon='#ffd36d',ice='#8ccaff',white='#fff4d9',peach='#ee9d82';
  let W,H,L,top,d,s,seed,view=true,frame=0,start=0,last=0,key='rejected';
  const rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return floor(seed*n/4294967296)};
  const limit=x=>max(0,min(1,x));
  const ease=x=>{x=limit(x);return x*x*(3-2*x)};
  // Day palette for this landscape. Keep the current interaction and clock.
  let day=document.documentElement.dataset.theme==='day';
  const daylight={
    '#0d1328':'#fff9ed','#172342':'#aedbfb','#334276':'#7cc9f8','#69649a':'#ffe0ba',
    '#ed8894':'#ffe1ad','#514e7b':'#b4cfe4','#373962':'#829ebf','#1c2348':'#53779f',
    '#191832':'#38527a','#111831':'#556a87','#343252':'#395875','#283153':'#96d6f1',
    '#0a0f25':'#3c5170','#262b48':'#8197a0','#0c0f26b8':'#ffd59733','#17133500':'#fff6d600',
    '#573748':'#ecc190','#422638':'#d99b6d','#1c172c':'#c18362','#0b0e19':'#faf9f6',
    '#0b0e1900':'#faf9f600','#533b50':'#244264','#877891':'#efe5c4','#ffe1a4':'#528399',
    '#464563':'#78747e','#847f96':'#d5bd97'
  };
  function pigment(c){return day && typeof c==='string' ? daylight[c] || c : c}
  document.addEventListener('harbourtheme',()=>{
    day=document.documentElement.dataset.theme==='day';
    size();
  });
  function b(x,y,w,h,c){
    ctx.fillStyle=pigment(c);ctx.fillRect(round(x),round(y),round(w),round(h));
  }
  function wire(x,y,X,Y,c,n=1){
    const count=max(1,round(max(abs(x-X),abs(y-Y))));
    for(let i=0;i<=count;i++)b(x+(X-x)*i/count,y+(Y-y)*i/count,n,n,c);
  }
  function oval(x,y,w,h,c){
    for(let j=-h;j<=h;j++){
      const a=round(w*Math.sqrt(1-j*j/(h*h)));
      b(x-a,y+j,2*a+1,1,c);
    }
  }
  function gradient(y,Y,...colors){
    const g=ctx.createLinearGradient(0,y,0,Y);
    colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),pigment(c)));
    b(-L,y,W,Y-y,g);
  }
  function halo(x,y,r,c){
    const g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+'00');
    b(x-r,y-r,2*r,2*r,g);
  }
  function glint(x,y,c,r=2){b(x-r,y,r*2+1,1,c);b(x,y-r,1,r*2+1,c)}
  function aerial(x,y,h,c){
    b(x,y,1,h,c);b(x-1,y+h-6,3,6,c);
    b(x-2,y+3,5,1,c);b(x-3,y+5,7,1,c);
    b(x,y,1,1,'#f88385');
  }
  function skyline(t){
    seed=177;
    b(-L,top,W,H,'#0b1021');
    gradient(top,69,'#0d1328','#172342','#334276','#69649a','#ed8894');
    if(day){
      const sun=round(L*.51);
      halo(sun,9,51,'#ffef9ddd');oval(sun,9,12,12,'#fffad4');
      for(let i=0;i<13;i++)b(rand(W)-L,rand(33)-22,rand(44)+12,2,'#fff9ed94');
    }else halo(6,44,89,'#ff948952');
    for(let i=0;i<39;i++){
      const x=rand(W)-L,y=rand(86)-51;
      b(x,y,rand(48)+12,rand(3)+1,'#bacfff11');b(x-12,y+3,rand(47)+7,1,'#fac8c334');
    }
    for(let layer=0;layer<3;layer++){
      let x=-L;
      while(x<L){
        const w=10+rand(16),base=44+layer*25;
        const y=base-rand(26+layer*11)-round(7*cos(x*.055));
        const wall=['#514e7b','#373962','#1c2348'][layer];
        b(x,y,w,103-y,wall);b(x,y,w,1,'#ffbfc147');
        b(x+w-4,y,4,102-y,'#15142e42');
        if(rand(3))b(x+2,y-4,7,4,wall);
        if(rand(4)===0)aerial(x+w-6,y-11,11,wall);
        for(let v=y+3;v<76;v+=5)for(let u=2;u<w-3;u+=4){
          if(!rand(3))b(x+u,v,rand(2)+1,2,rand(4)?'#afc2ee6e':'#ffb889b5');
        }
        x+=w+1;
      }
    }
    // The broadcast mast is a fixed point between the two terminals.
    const rise=round(14*max(0,(s-.72)/.18));
    ctx.save();ctx.translate(0,rise);ctx.scale(1,1-rise/64);
    for(let side of [-1,1]){
      for(let i=0;i<52;i++) {
        const x=round((1+i*.065+i*i*.0028)*side);
        b(x-1,i+10,3,1,ink);b(x,i+10,1,1,i%11<5?red:'#ffb198');
        if(i%6===0&&i>16)wire(0,6+i,x,10+i,'#503654');
      }
    }
    b(0,-11,1,25,lineColor);b(-1,1,3,12,red);b(0,0,1,13,white);
    for(let y of [12,25]){
      const w=y===12?5:8;
      b(-w,y,w*2+1,6,lineColor);b(-w+1,y+1,2*w-1,2,'#ffab86');b(-w-1,y+4,w*2+3,1,ink);
      for(let x=-w+2;x<w;x+=3)b(x,y+1,1,2,'#a74964');
    }
    if(sin(t*4)>.08||t>4.3){glint(0,-10,'#ff7964',1);halo(0,-10,9,'#ff5468a2')}
    ctx.restore();
    // Lit commuter cars slide behind the glass and disappear into the next block.
    const y=57;
    b(-L,y,W,6,'#191832');b(-L,y+1,W,1,'#9582a4');
    for(let x=-L+18;x<L;x+=68){
      b(x,y+5,5,34,'#1b1837');wire(x-8,y+4,x,y+13,shadow,2);
      b(x,y-21,1,21,lineColor);b(x-4,y-21,12,1,lineColor);
    }
    b(-L,y-18,W,1,'#2e2c51');
    const drive=round(-L-13+((t+.45)/5.2)*(W+167));
    for(let i=0;i<4;i++){
      const a=drive-i*47;
      b(a-45,y-12,44,12,'#292443');b(a-44,y-11,42,8,'#877891');
      b(a-44,y-5,43,2,'#e75f62');b(a-43,y-12,38,1,'#d6b7ae');
      for(let j=0;j<6;j++){b(a-41+j*6,y-10,4,4,'#533b50');b(a-41+j*6,y-10,3,3,j===3?peach:'#ffe1a4')}
      if(i===0){b(a-2,y-6,2,2,white);halo(a,y-6,12,'#ffc06499')}
    }
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      const x=min(L-42,d+74*s);
      b(x+14,9,53,93,'#111831');b(x+11,9,61,3,'#343252');
      b(x+21,3,19,6,shadow);aerial(x+35,-15,18,ink);
      for(let row=18;row<91;row+=10)for(let j=0;j<5;j++){
        b(x+17+j*9,row,6,6,'#283153');
        if(rand(3))b(x+17+j*9,row,5,5,rand(3)?'#9ab2ef94':'#feb57b');
        b(x+19+j*9,row,1,6,shadow);
      }
      for(let j=0;j<2;j++){
        const a=L-10-j*14;
        for(let k=0;k<96;k++)b(a-k,7+sin(k*PI/111)*16-j*7,2,1,shadow);
      }
      b(x+7,19,12,35,ink);b(x+8,20,10,33,side===1?'#ad3b59':'#4363ae');
      for(let j=0;j<4;j++)b(x+10,23+7*j,6,3,side===1?'#ff987e':'#97cfff');
      halo(x+10,35,22,side===1?'#ff626831':'#647aff50');
      ctx.restore();
    }
    // Glass, rain trails, and the sill. Never flash the whole frame.
    if(!day)for(let i=0;i<W*.72;i++){
      const x=rand(W)-L, y=(rand(163)+t*(34+rand(42)))%163-65;
      const len=2+rand(6);
      b(x,y,1,len,i%3?'#c0d8ff42':'#b5d9ff65');
      if(len>5)b(x-1,y+len,1,3,'#a7cfff5c');
    }
    for(const x of [-d,d]){
      b(x-4,top,9,102-top,'#0a0f25');b(x-3,top,2,101-top,'#262b48');
    }
    for(const x of [-L,L-6])b(x,top,7,100-top,'#12152d');
    b(-L,91,W,11,ink);b(-L,92,W,2,'#454065');b(-L,94,W,1,'#87516d');
    gradient(70,95,'#17133500','#0c0f26b8');
    gradient(96,143,'#573748','#422638','#1c172c','#0b0e19');
    b(-L,96,W,2,'#9d5c59');
    for(let j=0;j<W/3;j++)b(rand(W)-L,98+rand(39),rand(24)+1,1,j%3?'#ffb58519':'#100b2463');
  }
  const letters={
    '#':['01010','11111','01010','11111','01010'],
    '1':['00100','01100','00100','00100','01110'],
    '2':['11110','00001','01110','10000','11111'],
    '4':['10010','10010','11111','00010','00010']
  };
  function type(text,x,y,z,c){
    for(const a of text){
      letters[a].forEach((row,i)=>{for(let j=0;j<5;j++)if(row[j]==='1')b(x+j*z,y+i*z,z,z,c)});
      x+=6*z;
    }
  }
  function envelope(x,y,k){
    ctx.save();ctx.translate(round(x),round(y));ctx.scale(k,k);
    b(-20,-12,40,24,ink);b(-18,-14,36,28,ink);b(-18,-11,36,22,white);
    b(-18,-11,5,23,'#649dff');b(13,-11,5,23,'#fcdc63');
    wire(-15,-9,0,2,'#d3afad',4);wire(13,-9,0,2,'#d3afad',4);
    wire(-18,-12,-2,0,'#f15457',4);wire(14,-12,-2,0,'#f15457',4);
    b(-17,-12,3,1,'#ffb09a');b(-13,10,26,2,'#e7ccd1');
    ctx.restore();
  }
  function alert(){
    for(let j=0;j<23;j++){
      const a=round(j*.60);
      b(-a,j-19,a*2+1,1,red);
      if(j>5&&j<20)b(3-a,j-19,max(0,a*2-5),1,'#502038');
    }
    b(-1,-11,3,6,'#ffc3a3');b(-1,-3,3,2,white);
    type('422',-17,8,2,'#ffa291');
  }
  function contact(matched){
    const c=matched?lemon:ice;
    b(-28,-14,56,28,c);b(-26,-16,52,32,c);
    b(-26,-12,52,24,ink);b(-24,-14,48,28,ink);
    oval(-14,-4,5,5,c);b(-22,5,17,5,c);b(-20,3,13,4,c);
    type('#1',2,-5,2,white);
    b(17,8,16,14,ink);b(19,6,12,18,ink);b(18,9,14,12,c);b(20,8,10,14,c);
    wire(20,14,23,17,ink,2);wire(23,17,28,11,ink,2);
  }
  function terminal(side,t,arrived){
    const left=side===-1,good=!left&&key!=='rejected';
    const hue=left?ice:good?key==='matched'&&arrived?lemon:ice:red;
    const y=109;
    ctx.save();ctx.translate(d*side,y);ctx.scale(s,s);
    oval(0,1,66,6,'#080b1cbf');
    b(-17,-21,34,17,ink);b(-15,-18,30,15,'#464563');b(-14,-15,6,11,'#827996');
    b(-34,-7,68,8,ink);b(-31,-9,62,9,ink);b(-30,-7,60,4,'#847f96');b(-28,-7,49,1,'#c9b3ac');
    // Rounded CRT shell with the heavier side turned away from the other machine.
    ctx.translate(0,-57);
    b(-53,-36,107,72,ink);b(-49,-40,99,80,ink);b(-51,-38,103,76,ink);
    b(-51,-34,103,68,'#56526f');b(-48,-37,96,74,'#837c91');
    b(-50,-33,100,62,'#a39aab');b(-48,-36,94,68,'#c2b9bb');
    b(-46,-36,89,2,'#ffe1c6');b(-49,-32,2,60,'#f4d6ca');
    b(44,-32,5,63,'#8a8297');b(-47,34,94,1,'#454260');
    b(-44,-30,87,52,'#76657b');b(-41,-32,80,56,'#564d66');
    b(-42,-28,83,48,'#181830');b(-39,-30,77,52,'#181830');
    ctx.save();ctx.translate(0,-4);
    const glass=left?'#162d55':good?key==='matched'&&arrived?'#3c2930':'#172b51':'#441c36';
    b(-40,-21,79,42,glass);b(-37,-24,73,48,glass);
    halo(0,0,34,hue+'3a');
    for(let j=-21;j<=21;j+=4)b(-37,j,74,1,'#edf3fd0b');
    b(-35,-22,30,1,'#ecfbff26');b(-38,-19,2,15,'#ecfbff23');
    if(left)envelope(0,-1,1+sin(min(1,t/.43)*PI)*.12);
    else if(key==='saved'&&!arrived){
      // The test result is already available to the reader. Retire the stale
      // rejection immediately while the signal travels across the desk.
      for(let j=-1;j<=1;j++){
        const lit=round(t*6)%3===j+1;
        b(j*11-3,-6,6,6,lit?white:ice);
      }
      b(-23,8,46,3,ink);b(-23,8,46*ease(t/1.45),3,ice);
    }else if(good) {
      contact(key==='matched'&&arrived);
      if(key==='matched'&&t<1.25){
        const sy=-20+round(t*34);
        b(-35,sy-3,70,5,'#ffd26438');b(-35,sy,70,1,lemon);
      }
    }else alert();
    const beat=t-(key==='rejected'?.49:key==='saved'?1.45:1.25);
    if(!left&&beat>0&&beat<.4)halo(0,0,40,hue+'66');
    for(let i=0;i<7;i++)b(-36,-16+i,12-i,1,'#c5ddff0c');
    ctx.restore();
    for(let j=0;j<9;j++)b(-41+j*3,26,2,4,'#655e74');
    b(10,26,19,4,'#8a8092');b(11,26,17,2,'#554b67');b(14,26,5,2,'#cfbbaa');
    b(33,25,9,6,ink);b(35,26,5,3,hue);halo(37,27,8,hue+'66');
    ctx.restore();
  }
  function cable(t){
    const failed=key==='rejected',same=key==='matched',fixed=same?1:failed?0:ease(t/.46);
    const gap=round((1-fixed)*min(14,d*.11)),edge=round(d-52*s),y=109-round(48*s);
    const h=round(3*s),thick=2*h+1;
    const route=x=>y+round(8*s*sin(PI*limit((abs(x)-gap)/(edge-gap))));
    for(const dir of [-1,1]) {
      const c=dir===1&&fixed<1?red:ice;
      ctx.save();ctx.scale(dir,1);
      for(let i=gap;i<=edge+1;i++){
        const cy=route(i);
        b(i,cy-h-1,1,thick+3,ink);b(i,cy-h+1,1,thick-1,c);b(i,cy-h+1,1,1,white);
        b(i,cy+h,1,1,'#26194468');
      }
      b(edge-3,y-7,6,15,ink);b(edge-2,y-5,3,11,'#535572');b(edge-2,y-4,3,2,c);
      b(gap,y-8,14,17,ink);b(gap+2,y-6,12,13,c);
      b(gap+3,y-6,10,2,white);b(gap+3,y+4,10,2,'#381b4294');
      for(let j=0;j<3;j++)b(gap+7+2*j,y-3,1,7,ink);
      b(gap,y-9,4,19,ink);b(gap+1,y-7,2,15,'#cdcad6');
      if(dir<0&&gap>0)for(const n of [-4,2])b(gap-min(5,gap*2),y+n,min(gap*2,5),3,lemon);
      ctx.restore();
    }
    const a=failed?t/.49:same?(t-.1)/1.15:(t-.5)/.95;
    const burst=failed?t-.44:t-.37;
    if(a>=0&&a<=1) {
      const x=-edge + (failed?edge-gap:2*edge)*ease(a);
      const cy=route(x);
      halo(x,cy,18,'#fff3b7b2');
      b(x-10,cy-3,10,6,'#ffda825a');b(x-6,cy-3,10,6,white);b(x-4,cy-4,7,8,white);
    }
    if(!same&&burst>0&&burst<.43)for(let i=0;i<10;i++){
      const angle=PI*i*.2,r=7+burst*45;
      wire(r*cos(angle),y+r*sin(angle),(r+4)*cos(angle),y+(r+4)*sin(angle),i%2?lemon:white,2);
    }
    if(failed&&t>.65){
      const n=y+17+round(1.5*sin(t*4));
      wire(-4,n-4,3,n+3,ink,4);wire(3,n-4,-4,n+3,ink,4);
      halo(0,n,14,'#ff756855');
      wire(-4,n-4,3,n+3,red,3);wire(3,n-4,-4,n+3,red,3);
    }else if(!failed&&fixed===1) {
      b(-2,y-6,5,13,lemon);halo(0,y,10,'#ffdc6375');
    }
  }
  function desk(t){
    // The little duck on the form terminal gives the operator a debugging partner.
    ctx.save();ctx.translate(-d,109);ctx.scale(s,s);
    const x=-29;
    oval(x,-101,10,5,ink);oval(x,-102,8,4,lemon);b(x-11,-106,6,5,lemon);
    b(x+1,-113,10,11,ink);b(x+2,-114,8,11,ink);b(x+2,-112,8,10,lemon);
    b(x+7,-110,2,2,ink);b(x+10,-108,5,3,'#ff7956');b(x-5,-102,7,2,'#e79346');
    ctx.restore();
    // Mechanical keyboard and coiled lead, a notebook and a coffee mug.
    ctx.save();ctx.translate(0,120);ctx.scale(s,s);
    for(let i=0;i<76;i++)b(8+i*.95,-5-sin(i*.16)*4-i*.17,3,3,ink);
    for(let i=0;i<14;i++){
      const w=40+round(i*.40);
      b(-w,i-8,w*2,1,i<2||i===13?ink:'#a89eb0');
      if(i<12)b(-w+2,i-6,w*2-4,1,'#4b455e');
    }
    for(let j=0;j<3;j++)for(let i=0;i<16;i++) {
      const c=i===0&&j===0?red:i===15&&j>0?ice:'#c9baba';
      b(i*5-39,j*3-5,4,2,c);
    }
    b(-13,1,28,2,'#e2d6cb');b(-44,5,88,2,'#74637c');b(-44,7,88,1,ink);
    ctx.restore();
    if(L>d+89*s){
      const x=d+69*s;
      ctx.save();ctx.translate(round(x),113);ctx.scale(s,s);
      oval(0,1,17,3,'#100e22');
      b(10,-19,9,13,ink);b(11,-17,6,9,'#e9ab93');b(11,-15,4,5,'#552c42');
      b(-11,-23,23,24,ink);b(-10,-21,21,20,'#b75055');b(-9,-21,5,20,'#ec7564');
      b(-10,-22,21,3,white);b(-10,-10,21,3,'#fcce96');b(-10,-5,21,1,'#fa9674');
      for(let j=0;j<2;j++)for(let i=0;i<13;i++)b(-3+6*j+2*sin(t*3+i*.47+j),-25-i,2,1,'#fff1ec83');
      ctx.restore();
      ctx.save();ctx.translate(-round(x),113);ctx.scale(s,s);
      for(let j=0;j<3;j++){
        b(-18+j*2,-6-j*5,35,7,ink);b(-17+j*2,-5-j*5,32,5,[ice,red,lemon][j]);
        b(-12+j*2,-4-j*5,26,3,'#dac2aa');
      }
      b(-17,-17,39,2,'#743c4c');b(7,-19,12,3,'#e98378');
      ctx.restore();
    }
    if(L>d+113){
      // Adjustable task lamp.
      const x=-L+24;
      b(x-18,103,39,6,ink);b(x-14,101,31,3,'#6e5870');
      wire(x,100,x-10,54,ink,6);wire(x,100,x-10,54,'#594561',2);
      wire(x-10,54,x+27,22,ink,6);wire(x-10,54,x+27,22,'#8b6072',2);
      for(const [a,z] of [[x-8,55],[x+29,25]]){
        oval(a,z,5,5,ink);oval(a,z,2,2,'#be7764');
      }
      for(let i=0;i<14;i++){
        b(x+31-i,25+i,15+2*i,1,ink);b(x+32-i,25+i,10+i*2,1,'#a34253');b(x+34-i,25+i,4,1,'#fe9473');
      }
      b(x+19,39,39,2,lemon);b(x+24,41,29,2,white);
      for(let i=0;i<60;i++)b(x+18-i*.25,43+i,40+i*.5,1,'#ffad4f18');
      halo(x+38,42,38,'#ff91498c');
      // Headphones on the right, hanging from a stack of reference binders.
      const end=L-41;
      for(let j=0;j<5;j++){
        const y=105-j*7;
        b(end-19+j%2*4,y-7,47,8,ink);b(end-18+j%2*4,y-6,45,5,j%2?'#526795':'#a4525c');
        b(end-10,y-5,32,3,'#b2a3a4');
      }
      for(let i=-16;i<17;i++)b(end+i-1,66-round(sqrt(256-i*i)),4,6,ink);
      for(let i of [-15,15]){b(end+i-3,63,10,18,ink);b(end+i,65,5,14,'#626186');b(end+i+1,67,2,5,ice)}
    }
    gradient(125,142,'#0b0e1900','#0b0e19');
  }
  function draw(now){
    const t=reduced.matches?4.8:limit((now-start)/4800)*4.8;
    if(!W)return;
    ctx.setTransform(1,0,0,1,L,-top);
    skyline(t);
    terminal(-1,t,true);
    terminal(1,t,t>=(key==='saved'?1.45:1.25));
    cable(t);
    desk(t);
  }
  function tick(now){
    frame=0;
    if(!view||document.hidden)return;
    const done=reduced.matches||now-start>=4800;
    if(now-last>=42||done){last=now;draw(now)}
    if(!done)frame=requestAnimationFrame(tick);
  }
  function play(){cancelAnimationFrame(frame);last=-Infinity;tick(performance.now())}
  function size(){
    const w=stage.clientWidth,h=stage.clientHeight,sky=bench.offsetTop;
    if(!w||!h)return;
    stage.style.setProperty('--sky',sky+'px');
    const unit=min(w/252,h/142);
    W=round(w/unit);H=round((h+sky)/unit);top=142-H;L=floor(W/2);
    d=round(min(W*.245,118));s=min(.9,W/354);
    bench.style.setProperty('--separation',2*d/W*100+'%');
    if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
    play();
  }
  function show(state){key=state;start=performance.now();play()}
  stage.hidden=false;
  bench.closest('.feature').classList.add('powered');
  size();
  if('ResizeObserver' in window){
    const resize=new ResizeObserver(size);
    resize.observe(stage);resize.observe(bench.previousElementSibling);
  }else window.addEventListener('resize',size);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([item])=>{view=item.isIntersecting;play()}).observe(stage);
  }
  document.addEventListener('visibilitychange',play);
  reduced.addEventListener('change',play);
  return {show};
};

window.makeRelaySound = function makeRelaySound(button, current) {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!button || !Audio) {
    if (button) button.hidden = true;
    return () => {};
  }

  // Seconds from replay, duration, frequency, level, and instrument.
  const telegram = [[.055, .064, 659, .047, 'key'], [.146, .104, 659, .041, 'key']];
  const phrases = {
    rejected: [...telegram, [.49, .085, 392, .061, 'key'], [.605, .185, 294, .059, 'key']],
    saved: [[.407, .06, 784, .056, 'plug'], [.461, .095, 330, .062, 'plug'],
            [1.45, .15, 494, .062, 'ring'], [1.537, .265, 740, .056, 'ring']],
    matched: [...telegram, [1.25, .099, 740, .058, 'ring'], [1.368, .165, 740, .051, 'ring']]
  };

  function render(key) {
    const rate = audio.sampleRate, notes = phrases[key];
    const [start, length] = notes[notes.length - 1];
    const buffer = audio.createBuffer(1, Math.ceil((start + length) * rate) + 1, rate);
    const samples = buffer.getChannelData(0);
    // Brief wash of filtered rain behind the message, fading out with the last tap.
    let fast = 0, slow = 0;
    for (let i = 0; i < samples.length - 1; i++) {
      fast += (Math.random() * 2 - 1 - fast) * .27;
      slow += (fast - slow) * .065;
      const fade = Math.min(1, i / (.07 * rate), (samples.length - 1 - i) / (.19 * rate));
      samples[i] = .012 * (fast - slow) * fade;
    }
    for (const [offset, duration, hz, strength, voice] of notes) {
      const at = Math.round(offset * rate), count = Math.round((offset + duration) * rate) - at;
      for (let i = 0; i < count; i++) {
        const t = i / rate, p = 2 * Math.PI * hz * t, u = i / count;
        let body;
        if (voice === 'plug') {
          const snap = (Math.random() * 2 - 1) * Math.exp(-125 * t);
          body = (Math.sin(p) + .42 * Math.sin(2.6 * p) + snap) * Math.exp(-5 * u);
        } else if (voice === 'key') {
          body = (Math.sin(p) + .18 * Math.sin(3 * p)) * (1 - .5 * u);
        } else {
          body = (Math.sin(p) + .19 * Math.sin(2 * p)) * Math.exp(-2.7 * u);
        }
        const fade = Math.min(1, t / (voice === 'plug' ? .001 : .005), (1 - u) * 5);
        samples[at + i] += strength * body * fade;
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
      gain.gain.value = 4; // Keep room for two cues during the short crossfade.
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

// A browser-only reconstruction. Match replays by submission ID in this model.
const submission = Object.freeze({id:'DEMO-014', work_email:'alex@example.test'});
const contacts = new Map();

function submit(payload, mapped) {
  const email = mapped ? payload.work_email : '';
  if (!email) return {state:'rejected', email:''};
  const existing = contacts.get(payload.id);
  if (existing) return {state:'matched', ...existing};
  const contact = {id:contacts.size + 1, email};
  contacts.set(payload.id, contact);
  return {state:'saved', ...contact};
}

const bench = document.querySelector('#demo');
const step = bench.querySelector('#step');
const relay = window.makeRelay(bench);
const sound = bench.querySelector('#relay-sound');
const playCue = window.makeRelaySound(sound, () => bench.dataset.run);
sound.addEventListener('click', () => {
  if (sound.getAttribute('aria-pressed') === 'true') relay?.show(bench.dataset.run);
});
function show(result) {
  const {state, id, email} = result;
  const [number, title, detail, action] = {
    rejected:['01','Submission rejected','The CRM returned HTTP 422. Map the email to the required field and try again.','Map email and retest'],
    saved:['02',`Contact #${id} saved`,'Alex’s email is on the contact. Send the same submission again to check for a duplicate.','Replay submission'],
    matched:['03',`Contact #${id} matched`,'The CRM recognised submission DEMO-014. The replay kept the same contact ID and added no duplicate.','Start over']
  }[state];
  bench.dataset.run = state;
  bench.querySelector('#crm-value').textContent = email || 'Empty field';
  bench.querySelector('#run').textContent = 'Run ' + number;
  bench.querySelector('#total').textContent = contacts.size + (contacts.size === 1 ? ' contact' : ' contacts');
  bench.querySelector('#outcome').textContent = title;
  bench.querySelector('#explain').textContent = detail;
  step.querySelector('span').textContent = action;
  relay?.show(state);
  playCue(state);
}

bench.querySelector('#form-value').textContent = submission.work_email;
step.addEventListener('click', () => {
  const reset = bench.dataset.run === 'matched';
  if (reset) contacts.clear();
  show(submit(submission, !reset));
});
show(submit(submission, false));
step.hidden = false;
