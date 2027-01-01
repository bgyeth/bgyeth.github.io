// Both workshop stories share the harbour, the illustrated handouts and the playback controls.
// Render at one resolution so the small details stay on a pixel grid.
(() => {
  const W = 260, H = 136, duration = 4.2;
  const linkStory = document.body.dataset.project === 'why-the-link-failed';
  const { round, sin, cos, PI } = Math;
  const ink = '#10152e', dusk = '#2b2548', cream = '#fff2ce';
  const gold = '#ffbf6d', salmon = '#ff827f', mint = '#78f2d4', blue = '#99ddff';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = t => {
    const u = Math.max(0, Math.min(1, t));
    return u * u * (3 - 2 * u);
  };
  // Five-bit rows for the little signs, tickets and terminal lettering.
  const letters = {
    A:[14,17,17,31,17,17,17], B:[30,17,17,30,17,17,30], C:[15,16,16,16,16,16,15],
    D:[30,17,17,17,17,17,30], E:[31,16,16,30,16,16,31], F:[31,16,16,30,16,16,16],
    G:[14,17,16,23,17,17,14], H:[17,17,17,31,17,17,17], I:[31,4,4,4,4,4,31],
    J:[7,2,2,2,2,18,12], K:[17,18,20,24,20,18,17], L:[16,16,16,16,16,16,31],
    M:[17,27,21,21,17,17,17], N:[17,25,25,21,19,19,17], O:[14,17,17,17,17,17,14],
    P:[30,17,17,30,16,16,16], Q:[14,17,17,17,21,18,13], R:[30,17,17,30,20,18,17],
    S:[15,16,16,14,1,1,30], T:[31,4,4,4,4,4,4], U:[17,17,17,17,17,17,14],
    V:[17,17,17,17,17,10,4], W:[17,17,17,21,21,21,10], X:[17,17,10,4,10,17,17],
    Y:[17,17,10,4,4,4,4], Z:[31,1,2,4,8,16,31], '?':[14,17,1,2,4,0,4],
    '1':[4,12,4,4,4,4,14], '4':[2,6,10,18,31,2,2], '7':[31,1,2,4,8,8,8],
    '#':[10,10,31,10,31,10,10], ':':[0,4,4,0,4,4,0],
    '5':[31,16,16,30,1,17,14], ' ':[], '.':[0,0,0,0,0,0,4]
  };

  function painter(ctx) {
    let day, seed;
    function rand(n) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return Math.floor(seed / 4294967296 * n);
    }
    function box(x,y,w,h,c) {
      ctx.fillStyle = c;
      ctx.fillRect(round(x), round(y), round(w), round(h));
    }
    function line(x,y,X,Y,c,w=1) {
      const n = Math.max(1,Math.abs(X-x),Math.abs(Y-y));
      for (let i=0;i<=n;i++) box(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c);
    }
    function disc(x,y,r,c) {
      for (let i=-r;i<=r;i++) {
        const dx=round(Math.sqrt(r*r-i*i));
        box(x-dx,y+i,2*dx+1,1,c);
      }
    }
    function panel(x,y,w,h,c,trim=2) {
      box(x+trim,y,w-2*trim,h,c);
      box(x,y+trim,w,h-2*trim,c);
    }
    function label(text,x,y,c,z=1) {
      let a=round(x-(text.length*6-1)*z/2);
      for (const ch of text) {
        letters[ch].forEach((row,b) => {
          for(let i=0;i<5;i++) if (row & (16>>i)) box(a+i*z,y+b*z,z,z,c);
        });
        a+=6*z;
      }
    }
    function bands(y,h,colors) {
      const fill=ctx.createLinearGradient(0,y,0,y+h);
      colors.forEach((color,i)=>fill.addColorStop(i/(colors.length-1),color));
      box(0,y,W,h,fill);
    }
    function light(x,y,r,c) {
      const fill=ctx.createRadialGradient(x,y,0,x,y,r);
      fill.addColorStop(0,c);
      fill.addColorStop(1,c.slice(0,7)+'00');
      box(x-r,y-r,2*r,2*r,fill);
    }
    function star(x,y,c) {
      box(x-1,y,3,1,c); box(x,y-2,1,5,c);
    }
    function check(x,y,c) {
      line(x-5,y,x-1,y+4,c,2); line(x-1,y+4,x+6,y-4,c,2);
    }
    function cross(x,y,c) {
      line(x-4,y-4,x+4,y+4,c,2); line(x+4,y-4,x-4,y+4,c,2);
    }

    function coast(t,sun) {
      seed=177+sun;
      bands(0,74,day ? ['#448dce','#a2daf6','#fff1d2'] : ['#0e163a','#3b397b','#be6998','#ffbb92']);
      if (day) {
        for (let i=0;i<9;i++) {
          const x=rand(264)-20+t*1.6, y=rand(44)+5;
          box(x,y,rand(25)+19,2,'#ffffff99'); box(x+6,y-2,15,2,'#fffcedc0');
          box(x+10,y-3,7,1,cream); box(x+14,y+4,12,1,'#fffef999');
        }
      } else {
        for (let i=0;i<94;i++) {
          const x=rand(W), y=rand(53);
          if (i%12===0 && sin(t*3+i)>.1) star(x,y,cream);
          else box(x,y,1,1,i%2?'#ffffffad':'#9fcaff90');
        }
      }
      light(sun,33,36,day?'#fff1a9ad':'#ffa48983');
      disc(sun,33,12,day?'#fffddc':'#ffebbf');
      for(let i=0;i<7;i++) box(sun+rand(34)-20,38+rand(9),rand(18)+4,1,day?'#fff6d6c2':'#fda1aead');
      for (let layer=0;layer<3;layer++) {
        const c=(day?['#86b9ce','#5691b1','#3c6c8e']:['#875486','#533f78','#30305e'])[layer];
        for (let x=0;x<W;x+=2) {
          const y=round(57+layer*6+sin(x*.071+layer*4)*5+sin(x*.126+3*layer)*3+rand(3));
          box(x,y,2,75-y,c);
        }
      }
      for(let i=0;i<54;i++) {
        const x=rand(W), y=rand(11)+62, w=rand(10)+3;
        box(x,y,w,75-y,day?'#426180':'#232045');
        if(i%3) box(x+1,y+2,2,1,day?cream:gold);
      }
      bands(74,62,day?['#7ccfe4','#438fb6','#285778']:['#94547f','#3f447c','#181e49']);
      for(let i=0;i<210;i++) {
        const y=rand(60)+75, x=rand(W)+sin(t*1.7+i)*2;
        box(x,y,rand(11)+1,1,i%3?'#c6eaff3b':'#1a29563d');
        if(i%5===0) box(sun+rand(24)-15+sin(i+t*2)*4,y,rand(10)+3,1,i%2?'#fff4c787':'#ffd29899');
      }
      // A boat leaving the harbour, with a reflected cabin light.
      const bx=sun+24-round(5*t), by=83+round(sin(3*t));
      box(bx,by,17,2,ink); box(bx+2,by+2,13,1,ink); box(bx+5,by-4,7,4,cream);
      box(bx+6,by-3,3,2,dusk); box(bx+10,by-8,1,4,ink);
      box(bx+9,by-8,2,1,salmon); box(bx+19,by+2,10,1,'#fff3daaa');
      box(bx+4,by+5,8,1,'#ffebba94');
    }

    // The same venue in the arrival and corrected-link scenes.
    function hall(t,sign,open) {
      const wood=day?'#94546a':'#503052', roof=day?'#365775':'#211f44';
      const shine=day?'#ffe390':'#ffa264';
      for(let i=0;i<6;i++) box(124+22*i,100,6,sign==='TODAY'?35:13,ink);
      box(108,99,152,9,ink); box(108,99,152,2,'#d58472');
      box(122,52,113,47,ink); box(125,52,107,46,wood);
      for(let y=55;y<98;y+=5) box(125,y,107,1,'#11152e61');
      for (let i=0;i<=24;i++) {
        box(143-i,32+i,70+i*2,1,roof);
        if (i%5===0) box(143-i,32+i,70+i*2,1,day?'#6187a1':'#524476');
      }
      for (let i=0;i<5;i++) line(151+14*i,32,134+22*i,55,'#12162f88');
      box(141,31,73,2,'#c67582'); box(115,55,126,5,ink); box(116,55,124,1,gold);
      box(131,20,6,25,ink); box(130,20,8,3,'#906584');
      for (let i=0;i<4;i++) box(130+i*3+t,16-i*4,5+i*2,2,'#ffeadd60');
      for (const x of [131,201]) {
        box(x-2,64,26,25,ink); box(x,66,22,20,shine);
        box(x,66,22,6,cream); box(x,74,22,2,'#954459');
        for(let j=6;j<22;j+=8) box(x+j,66,2,21,'#733656');
        for(let j=0;j<6;j++) box(x+j*4,85-j%3*2,3,2+j%3*2,'#b66464');
        box(x-3,88,28,2,'#b7696d'); light(x+10,74,22,'#ff9d543c');
      }
      box(160,61,37,39,ink); box(162,63,33,36,wood);
      box(164,65,29,34,open?cream:'#35294c'); box(165,66,27,5,shine);
      const d=round(ease(open)*12);
      for (const x of [164,179+d]) {
        box(x,66,14-d,33,'#6c3952'); box(x+1,67,12-d,16,shine);
        if(d<10) box(x+2,68,10-d,11,cream);
      }
      if (d) light(178,85,d*3,'#ffb24866');
      panel(145,37,67,19,ink); panel(147,39,63,15,open?'#244e58':'#572944');
      disc(155,46,2,open?mint:salmon); light(155,46,7,open?'#67fff783':'#ff66668a');
      label(sign,181,43,cream);
      for(let i=0;i<6;i++) {
        box(157-i*3,99+i*4,43+i*6,5,ink);
        box(157-i*3,99+i*4,43+i*6,2,'#b9686c');
        if(d) box(178-d-i,99+i*4,2*d+2*i,1,gold);
      }
    }
    function pier() {
      const board=day?'#915c60':'#452945';
      box(0,113,W,23,ink);
      for(let j=0;j<4;j++) {
        box(0,113+j*6,W,5,board);
        box(0,113+j*6,W,1,day?'#e5a478':'#965471');
        for(let x=9+j*30;x<W;x+=74) box(x,114+j*6,1,4,ink);
      }
      for (let x=0;x<125;x+=26) {
        box(x,94,4,19,ink); box(x-1,94,6,1,'#df9275');
      }
      box(0,97,126,3,ink);box(0,105,126,1,dusk);
    }
    function guest(x,y,jacket,hair,step) {
      x=round(x); y+=step%2;
      box(x-8,y+1,17,2,'#130c30aa');
      for(const p of [-1,1]) {
        const leg=x-2+p*(3+step%3);
        box(leg,y-9,4,9,ink);box(leg,y,5,1,cream);
      }
      panel(x-7,y-21,14,14,ink);
      box(x-5,y-20,10,11,jacket);box(x-5,y-19,3,10,'#fff1ce46');
      box(x+5,y-16,2,6,'#f9ad84');box(x-2,y-22,5,4,'#d07159');
      panel(x-6,y-33,13,13,ink);panel(x-4,y-31,11,10,'#ffb989');
      box(x+4,y-27,1,2,ink);panel(x-6,y-34,13,7,hair);
      box(x-6,y-30,6,7,hair);box(x-5,y-33,9,1,'#ffffff51');
      box(x+1,y-16,8,6,cream);box(x+3,y-14,4,1,'#bc6062');
    }
    function bubble(x,y,status) {
      panel(x-12,y-10,24,19,ink);panel(x-11,y-9,22,17,cream);
      box(x-5,y+7,5,5,cream);box(x-5,y+12,2,2,cream);
      if(status==='?') label('?',x,y-4,'#ac433a');
      else {
        box(x-6,y-4,12,8,'#306182');
        line(x-6,y-4,x,y,cream); line(x,y,x+5,y-4,cream);
      }
    }
    function workshop(t) {
      coast(t,52); pier(); hall(t,'LIVE',0);
      box(13,18,4,97,ink);box(13,18,1,97,'#c27678');
      for(let x=14;x<131;x++) {
        const y=22+round(16*sin((x-14)/117*PI));
        box(x,y,1,1,ink);
        if(x%13===0) {
          box(x,y,1,4,ink);disc(x,y+5,1,cream);
          light(x,y+5,7,'#ffca517d');
        }
      }
      const a=ease(t/1.65), b=ease((t-.48)/1.8);
      guest(55+65*a,120,'#b598ff','#2a2243',a===1?0:Math.floor(t*10));
      guest(22+62*b,126,'#56d6da','#663a4b',b===1?0:Math.floor(t*11));
      if(t>1.6) bubble(122,70+round((1-ease((t-1.6)/.36))*8),'?');
      if(t>2.3) bubble(85,76+round((1-ease((t-2.3)/.36))*8),'mail');
      if(t>2.9) star(134,56+round(sin(t*4)),cream);
    }

    function desk(t,sun) {
      coast(t,sun);
      const frame=day?'#374967':'#171832';
      for(const x of [4,65,191,250]) {
        box(x,0,7,103,frame);box(x,0,1,103,'#ffcea67a');
      }
      box(0,96,W,9,frame);box(0,96,W,2,'#cc8877');
      bands(105,31,day?['#d8a378','#aa675f']:['#a05763','#4c2c49']);
      for(let i=0;i<70;i++) box(rand(W),105+rand(30),rand(25),1,i%2?'#ffc1823b':'#421e4954');
      box(0,133,W,3,frame);
    }
    function plant(x,y) {
      box(x-13,y,28,3,'#17133266');
      for (const [dx,dy] of [[-13,-23],[11,-29],[-7,-37],[3,-34],[12,-21],[-4,-24]]) {
        line(x,y-13,x+dx,y+dy,'#1b3a52',2);
        for(let i=0;i<7;i++) {
          const w=round(4*sin(i*PI/7));
          box(x+dx-w,y+dy+i-4,2*w+1,1,dx>0?'#35a695':'#206277');
          box(x+dx-w,y+dy+i-4,1,1,'#88d8ac');
        }
      }
      box(x-8,y-13,17,14,ink);box(x-7,y-12,14,11,'#bf6367');
      box(x-6,y-12,4,11,'#ee9277');box(x-10,y-15,21,4,dusk);
      box(x-9,y-15,19,3,'#ffa67d');box(x-8,y-15,14,1,cream);
    }
    function cup(t,x,y) {
      box(x-10,y,25,3,'#12102966');
      panel(x+5,y-15,11,12,cream);panel(x+6,y-13,8,8,dusk);
      panel(x-10,y-17,20,18,ink);panel(x-9,y-16,18,16,'#8cb9dc');
      box(x-8,y-16,11,15,cream);box(x-8,y-16,16,2,'#764041');
      for(let i=0;i<12;i++) box(x+sin(t*3+i*.55)*2,y-20-i,2,1,'#fff5cb8c');
    }

    function receipt(x,y,order) {
      box(x+4,y+4,74,86,'#19122fb3');
      panel(x-1,y-1,76,86,ink);
      panel(x,y,74,84,order?'#fff1cc':'#d9e0ff');
      box(x+1,y+1,72,2,'#fffaf4');
      if(!order) {
        box(x+2,y+2,5,80,'#827ab8');
        for (let i=8;i<=76;i+=11) box(x-2,y+i,7,3,ink);
      } else {
        for(let i=3;i<72;i+=6) box(x+i,y+82,3,3,dusk);
      }
      const mid=x+(order?37:40);
      label(order?'CHECKOUT':'GUIDE',mid,y+9,ink);
      box(x+11,y+22,53,1,order?'#c38172':'#9285bb');
      disc(mid,y+39,12,order?'#127978':'#5a5099');
      if(order) {
        disc(mid,y+39,3,cream);
        for (const s of [-1,1]) {
          box(mid+6*s,y+35,1,9,cream);box(mid+8*s,y+37,1,5,cream);
        }
      } else {
        for(let i=-5;i<=5;i++) box(mid-3,y+39+i,9-Math.abs(i)*1.5,1,cream);
      }
      label(order?'LIVE':'REPLAY',mid,y+58,order?'#065859':'#4d3679');
      box(x+15,y+73,42,2,order?'#e7b092':'#afa9d2');
    }
    function rae(t) {
      desk(t,34);plant(20,113);cup(t,232,119);
      receipt(45,26+round(82*(1-ease(t/.72))),true);
      receipt(140,26+round(82*(1-ease((t-.44)/.78))),false);
      // The checkout offer and the guide disagree. Leave the decision open.
      const a=ease((t-1.15)/.5), b=ease((t-1.96)/.5);
      if(a) box(66,94,32*a,2,'#118078');
      if(b) box(156,94,48*b,2,'#b34962');
      const y=round(70-9*ease((t-2.45)/.58));
      if(t>2.45) {
        disc(130,y,16,ink);disc(130,y,14,gold);disc(130,y,12,'#fde3a4');
        label('?',130,y-7,'#903443',2);
        if (t>3.05) star(143,y-14,cream);
      }
    }
    function sam(t) {
      coast(t,109);
      const open=ease((t-2.78)/.7);
      hall(t,'TODAY',open);
      const y=round(58-29*ease(t/.85));
      panel(17,59,68,48,ink);
      box(19,61,64,44,'#8b6686');
      for(let i=0;i<22;i++) box(19+i*1.5,60-i,64-3*i,1,'#714f79');
      panel(25,y,52,53,ink);panel(26,y+1,50,51,cream);
      box(27,y+2,48,12,'#ac455a');
      label('OLD LINK',51,y+5,cream);
      for(let i=0;i<4;i++) box(32,y+21+i*5,i%2?22:36,2,'#d2a594');
      for(let i=0;i<43;i++) {
        const w=Math.min(33,round(1.32*i));
        box(19,62+i,w,1,'#ce83a3');box(83-w,62+i,w,1,'#eda299');
        if(i>=17) box(51-(i-17)*1.24,62+i,(i-17)*2.48+1,1,'#ffca98');
      }
      line(19,62,48,83,cream);line(82,62,53,83,cream);
      if(t>.9) {
        disc(72,60,10,ink);disc(72,60,8,'#b33751');cross(72,60,cream);
      }
      const progress=ease((t-1.25)/1.55);
      for(let i=0;i<21 && i/21<progress;i++) {
        const f=i/21;
        box(85+f*90,73+32*sin(f*PI)+13*f,3,2,cream);
      }
      if(progress) {
        const x=85+progress*90, by=73+32*sin(progress*PI)+13*progress;
        light(x,by,10,'#79fcdbac');disc(x,by,2,mint);
      }
      if(open>.65) {
        disc(179,85,12,ink);disc(179,85,10,'#19746f');check(179,85,cream);
        star(195,75,cream);
      }
    }
    function retest(t) {
      desk(t,215);cup(t,29,117);plant(228,115);
      box(65,112,130,6,'#1c142f91');
      box(109,98,42,14,ink);box(113,98,34,14,'#757595');
      box(92,110,76,6,ink);box(94,110,72,3,'#d9b6b1');
      panel(52,14,156,90,ink,5);panel(54,16,152,85,'#a18daa',4);
      panel(55,16,150,82,'#e7c9bd',4);box(60,16,139,2,'#ffe7ca');
      panel(60,21,140,70,ink,3);panel(63,24,134,64,'#152643');
      for(let y=25;y<87;y+=3) box(64,y,132,1,'#97c5ff0c');
      box(183,94,7,2,mint);light(186,94,7,'#78f2d47c');
      for(let k=0;k<7;k++) box(65+4*k,94,2,2,'#785976');
      const n=round(ease(t/1.35)*11);
      panel(96,31,92,19,'#afcdf8');
      box(178,46,6,7,'#afcdf8');
      label('UNLOCK NOW?'.slice(0,n),142-(11-n)*3,37,ink);
      if(t<1.42 && round(t*6)%2) box(109+6*n,36,1,9,ink);
      if(t>1.45) {
        panel(71,58,102,20,'#265b68');box(76,74,6,7,'#265b68');
        if (t<2.48) {
          for(let i=0;i<3;i++) disc(86+i*9,68+round(2*sin(t*9+i)),2,mint);
        } else {
          check(83,67,mint);label('CHECK ORDER',130,64,cream);
        }
      }
      panel(74,118,112,13,ink);
      for(let row=0;row<3;row++) for(let i=0;i<15;i++) {
        const hit=t<1.35 && Math.floor(t*19)%15===i && i%3===row;
        box(78+7*i,120+row*3,6,2,hit?mint:'#ebcaba');
      }
      box(111,126,36,2,cream);
    }
    function handover(t) {
      desk(t,47);
      const y=round(60+(1-ease(t/.72))*25);
      const z=round(60+(1-ease((t-.52)/.72))*25);
      for (const [x,b,who,task,color] of [[19,y,'RAE','TERMS','#ffc987'],[159,z,'SAM','CONFIRM','#99e4e7']]) {
        panel(x+3,b+4,81,55,'#17133099');panel(x-1,b-1,83,57,ink);
        panel(x,b,81,55,cream);box(x+1,b+1,79,16,color);
        label(who,x+41,b+6,ink);label(task,x+41,b+36,dusk);
        box(x+23,b+47,35*ease((t-1.32)/.8),2,who==='RAE'?'#ce7952':'#2a8d94');
        if (who==='RAE') label('?',x+41,b+22,'#a5423f');
        else {
          panel(x+32,b+21,18,9,'#217687');box(x+34,b+29,3,3,'#217687');
          for(let i=0;i<3;i++) box(x+36+4*i,b+25,2,2,cream);
        }
      }
      // Both notes stay open while the update clock approaches five.
      box(114,91,32,19,ink);panel(105,109,50,8,ink);box(109,110,42,2,'#c89a73');
      disc(130,69,30,ink);disc(130,69,27,'#bb7971');disc(130,69,25,cream);
      for(let i=0;i<12;i++) {
        const a=i*PI/6;
        box(129+21*sin(a),68-21*cos(a),2,2,dusk);
      }
      const m=ease((t-1.2)/2.15), minute=(m-1)*PI/2, hour=(4.75+m*.25)*PI/6;
      line(129,69,129+13*sin(hour),69-13*cos(hour),dusk,3);
      line(129,69,129+18*sin(minute),69-18*cos(minute),'#b04c52',2);
      disc(130,69,2,ink);
      if(m===1) { star(103,42,cream);star(157,42,cream); }
      panel(102,15,56,19,ink);label('5 PM UTC',130,21,cream);
    }

    // The link case takes place at the same workshop. Sam's email opens
    // last week's room, while the channel pin points to the current one.
    function phone(x,y,w,h) {
      panel(x+2,y+3,w,h,'#0b112ca3',5);
      panel(x,y,w,h,ink,5);
      panel(x+2,y+2,w-4,h-4,'#95a4c9',4);
      panel(x+3,y+3,w-6,h-6,ink,4);
      panel(x+5,y+6,w-10,h-14,'#242545',3);
      box(x+w/2-7,y+4,14,1,'#616991');
      box(x+w/2-9,y+h-6,18,1,cream);
      box(x-1,y+21,2,8,ink);box(x-1,y+32,2,5,ink);
    }
    function pin(x,y) {
      line(x,y,x-3,y+8,ink,2);
      disc(x+2,y+2,4,'#441e384f');
      disc(x,y,5,ink);disc(x,y,4,'#cf4553');
      disc(x-1,y-1,2,salmon);box(x-2,y-2,2,1,cream);
    }
    function staleLink(t) {
      coast(t,103);pier();
      const tap=ease((t-.4)/.94), ended=t>1.53;
      hall(t,ended?'ENDED':'LIVE',0);
      for(let i=0;i<55;i++) {
        const x=80+i,y=12+round(i/6+11*sin(i/55*PI));
        box(x,y,1,1,ink);
        if(i%9===0) {
          box(x,y,1,4,ink);disc(x,y+4,1,cream);light(x,y+3,5,'#ffe98285');
        }
      }
      const walk=ease(t/1.7);
      guest(91+22*walk,122,'#56d6da','#663a4b',walk===1?0:Math.floor(t*11));
      if(t>1.73) bubble(114,70+round((1-ease((t-1.73)/.46))*8),'?');
      phone(18,11,71,111);
      label('4:55',54,22,cream);
      if(!ended) {
        panel(31,38,45,30,ink);panel(32,39,43,28,'#ffc17d');
        line(32,40,53,55,'#9b5156',2);line(74,40,53,55,'#9b5156',2);
        line(33,40,53,53,cream,2);line(73,40,53,53,cream,2);
        const y=t>1.32?84:82;
        panel(25,y,57,17,mint);label('JOIN LIVE',53,y+5,ink);
        const x=round(82-20*tap),cy=round(111-20*tap);
        for(let j=0;j<10;j++) box(x,cy+j,j+1,1,ink);
        for(let j=0;j<7;j++) box(x+1,cy+2+j,j+1,1,cream);
        line(x+4,cy+7,x+7,cy+13,cream,2);
      } else {
        const y=round(53-6*sin(PI*ease((t-1.53)/.55)));
        disc(53,y,18,ink);disc(53,y,16,'#883952');disc(53,y,13,'#5b2c4e');
        cross(53,y,salmon);
        panel(28,79,51,19,salmon);label('ENDED',53,85,ink);
        if(t<2.25) light(53,y,38,'#ff838363');
      }
    }
    function compareDates(t) {
      desk(t,130);
      plant(14,117);cup(t,242,122);
      for(const [x,fromPin] of [[80,false],[180,true]]) {
        const p=ease((t-(fromPin ? .73 : 0))/.67);
        const y=round(35+96*(1-p));
        const accent=fromPin?mint:'#ffa48a', dark=fromPin?'#156576':'#a83c4b';
        panel(x-40,y+5,85,85,'#150f2988',4);
        panel(x-42,y,84,84,ink,4);
        panel(x-40,y+2,80,79,'#daaaa0',3);
        panel(x-40,y+2,80,75,cream,3);
        panel(x-40,y+2,80,20,accent,3);
        box(x-40,y+19,80,3,accent);
        label(fromPin?'PINNED':'EMAIL',x,y+9,ink);
        for(const dx of [-27,-16,16,27]) {
          panel(x+dx-3,y-5,6,12,ink,1);
          box(x+dx-2,y-3,3,8,'#8f94b9');box(x+dx-2,y-3,1,6,cream);
        }
        label(fromPin?'14':'7',x,y+30,dark,4);
        box(x-29,y+66,58*ease((t-(fromPin?2.5:1.53))/.5),2,accent);
        const pop=ease((t-(fromPin?2.74:1.7))/.34);
        if(pop) {
          const sy=y+69-round(4*sin(pop*PI));
          disc(x+32,sy,12,ink);disc(x+32,sy,10,dark);
          if(fromPin) check(x+32,sy,cream); else cross(x+32,sy,cream);
        }
      }
      if(t>1.35) pin(180,round(30-40*(1-ease((t-1.35)/.55))));
    }
    function replyToSam(t) {
      coast(t,124);pier();
      const y=round(33+40*(1-ease(t/.65)));
      // An outgoing chat bubble points Sam to the pin. The room is a
      // question, never a success message on the customer's behalf.
      panel(17,y+3,100,59,'#17163477',6);
      panel(14,y,100,59,ink,6);panel(16,y+2,96,55,'#3c3769',5);
      for(let j=0;j<12;j++){
        box(27,y+57+j,15-j,1,ink);box(29,y+54+j,12-j,1,'#3c3769');
      }
      label('#WORKSHOPS',64,y+11,cream);
      panel(25,y+26,78,22,ink);panel(26,y+27,76,19,mint);
      label('JOIN LIVE',64,y+33,ink);
      if(t>.44) pin(35,round(y-1-50*(1-ease((t-.44)/.47))));
      for(let i=0;i<3;i++) if(t>1+i*.13) disc(121+i*6,65+round(sin(9*t-i)*1.5),1,cream);
      const a=ease((t-1.44)/.65);
      if(!a) return;
      const h=round(22+110*(1-a));
      panel(140,h+4,103,88,'#160e3180',7);
      panel(137,h,103,88,ink,7);panel(139,h+2,99,84,cream,6);
      for(let j=0;j<12;j++){
        box(211+j,h+86+j,15-j,1,ink);box(213+j,h+83+j,11-j,1,cream);
      }
      panel(144,h+7,89,55,'#b7dfdf',2);
      for(let j=0;j<4;j++) box(151+j*20,h+7,2,48,'#9bccd2');
      box(144,h+54,89,8,'#cb8667');box(144,h+54,89,2,'#8d4b54');
      for(const x of [159,186]) box(x,h+52,4,7,ink);
      panel(155,h+17,39,34,ink,4);panel(157,h+19,35,28,'#c85263',3);
      panel(159,h+20,31,13,salmon,3);panel(151,h+33,47,21,ink,3);
      panel(153,h+35,43,17,'#be4d60',2);panel(160,h+38,29,9,salmon);
      box(161,h+39,27,2,'#ffc292');box(154,h+35,5,4,'#ff9574');box(190,h+35,5,4,'#ff9574');
      disc(215,h+24,12,ink);disc(215,h+24,10,cream);
      line(215,h+24,218,h+29,ink,2);
      const angle=(ease((t-2.03)/1.6)-1)*PI/6;
      line(215,h+24,215+8*sin(angle),h+24-8*cos(angle),'#a53b4a',2);
      disc(215,h+24,1,ink);
      label('WAITING ROOM?',188,h+70,'#2d2856');
    }
    function welcomeEmail(t) {
      desk(t,122);
      const a=ease((t-.32)/1.02);
      // The reusable email points to the channel. Only the post has a date.
      for(let j=0;j<31;j++) box(15+j,75-j,96-2*j,1,ink);
      panel(14,73,99,48,ink);panel(16,74,95,45,'#bd5d64');
      const y=round(33+42*(1-a));
      panel(23,y,81,63,ink,3);panel(25,y+2,77,59,cream);
      label('WELCOME',64,y+9,dusk);box(39,y+20,50,1,'#dcad97');
      panel(29,y+25,69,16,'#322b5e');label('#WORKSHOPS',64,y+30,mint);
      for(let j=0;j<42;j++) {
        const w=Math.min(47,j*1.4);
        box(16,76+j,w,1,'#ffbd81');box(111-w,76+j,w,1,'#ef896e');
      }
      for(let j=0;j<30;j++) box(62-1.55*j,89+j,3+3.1*j,1,j<2?cream:'#ffa66e');
      for(let j=0;j<7;j++) if(t>1.24+j*.1) {
        const yy=65-round(sin(PI*j/6)*8);
        disc(112+j*6,yy,1,cream);
        if(j===6) {line(142,65,148,65,cream);line(148,59,148,65,cream)}
      }
      const b=ease((t-1.72)/.74), top=round(27+(1-b)*111);
      panel(155,top+4,87,88,'#2416376b',4);
      panel(152,top,87,89,ink,4);panel(154,top+2,83,85,'#95545b',3);
      panel(158,top+6,75,77,'#efbd84');panel(161,top+9,69,71,cream);
      label('PINNED',195,top+17,dusk);label('14',195,top+31,'#216775',2);
      panel(164,top+52,63,20,'#166570');label('JOIN LIVE',195,top+59,cream);
      if(t>2.23) pin(195,round(34-41*(1-ease((t-2.23)/.6))));
      if(t>2.91) star(225,top+51+round(sin(t*4)),gold);
    }
    function confirmAccess(t) {
      desk(t,133);plant(21,116);cup(t,238,120);
      const tick=ease(t/1.38);
      // A pending follow-up and a separate phone test for both roles.
      panel(34,47,88,69,ink,4);panel(36,49,84,65,cream,3);
      panel(43,56,70,15,'#ffcc8b');label('SAM',78,60,ink);
      label('STILL OPEN',78,80,'#933b49');
      panel(53,95,50,13,dusk);label('5 PM',78,98,cream);
      disc(78,37,18,ink);disc(78,37,15,'#ce7979');disc(78,37,13,cream);
      for(let i=0;i<4;i++) box(77+11*sin(i*PI/2),36-11*cos(i*PI/2),2,2,ink);
      line(78,37,81,43,ink,2);
      line(78,37,78+10*sin((tick-1)*PI/6),37-10*cos((tick-1)*PI/6),'#b34d54',2);
      disc(78,37,1,dusk);
      const y=round(14+120*(1-ease((t-.86)/.75)));
      phone(139,y,82,110);
      label('TEST',180,y+15,cream);
      for(const [row,member] of [[0,true],[1,false]]) {
        const cy=y+42+row*34, result=t>1.9+row*.95;
        panel(148,cy-12,64,25,member?'#215764':'#58354c');
        label(member?'MEMBER':'GUEST',170,cy-3,cream);
        if(!result) {
          for(let i=0;i<3;i++) box(194+4*i,cy+sin(10*t+i)*2,2,2,blue);
        } else if(member) check(200,cy,mint);
        else {
          panel(195,cy-7,11,11,salmon);panel(197,cy-5,7,7,ink);
          panel(193,cy-1,15,10,salmon);box(199,cy+2,3,4,ink);
        }
      }
    }

    const scenes = linkStory
      ? {workshop:staleLink, links:compareDates, reply:replyToSam, email:welcomeEmail, check:confirmAccess}
      : {workshop, rae, sam, email:retest, handover};
    return (id,t) => {
      day=document.documentElement.dataset.theme==='day';
      scenes[id](t);
    };
  }

  const descriptions = linkStory ? {
    workshop: 'At 4:55, Sam’s phone says the workshop has ended. The doors are still closed.',
    links: 'The email opens the 7th. The pinned post links to today’s session on the 14th.',
    reply: 'A reply points Sam to Join live in #workshops and asks if the waiting room is visible.',
    email: 'The welcome email points to #workshops. The dated Join live button stays in the pinned post.',
    check: 'Sam’s case is still open at five. A separate phone test checks member access and guest restrictions.'
  } : {
    workshop: 'Two guests arrive at a waterfront workshop with paid tickets.',
    rae: 'Checkout offered live workshops. The guide says replays only. Rae’s original order still needs checking.',
    sam: 'Sam’s old email link is crossed out. The corrected link leads to today’s room.',
    email: 'A new request to unlock access prompts a check of the original order.',
    handover: 'At five pm UTC, Rae’s terms and Sam’s confirmation are both pending.'
  };

  for (const ticket of document.querySelectorAll('.scene .ticket')) {
    const id=ticket.closest('.scene').id;
    if (!descriptions[id]) continue;
    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    canvas.setAttribute('role','img');
    canvas.setAttribute('aria-label',descriptions[id]);
    const ctx=canvas.getContext('2d',{alpha:false});
    if (!ctx) continue;
    const paint=painter(ctx);
    let frame=0;
    function settle() {
      cancelAnimationFrame(frame);
      frame=0;
      paint(id,duration);
    }
    function play() {
      if (reduced.matches || document.hidden) return;
      cancelAnimationFrame(frame);
      let start, last=-100;
      function tick(now) {
        if (start===undefined) start=now;
        const time=Math.min(duration,(now-start)/1000);
        if (now-last>=32 || time===duration) {
          paint(id,time);
          last=now;
        }
        frame=time===duration ? 0 : requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    }
    // Leave the illustrated still in place for print, no script or no canvas.
    settle();
    const replay=document.createElement('button');
    replay.type='button';
    replay.className='art-replay';
    replay.setAttribute('aria-label','Replay animation for '+ticket.closest('.scene').querySelector('h1,h2').innerText.replace(/\s+/g,' '));
    replay.innerHTML='<span class="rerun" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4.5 10a8 8 0 1 1 .6 6M4.5 4v6h6"/></svg></span>';
    replay.addEventListener('click',play);
    replay.addEventListener('pointerenter',event=>{
      if (event.pointerType==='mouse' && !frame) play();
    });
    ticket.append(canvas,replay);
    ticket.classList.add('postcard');
    if ('IntersectionObserver' in window) {
      const observer=new IntersectionObserver(([entry])=>{
        if (!entry.isIntersecting || entry.intersectionRatio<.28) {
          if (frame) settle();
        } else if (!frame) play();
      },{threshold:.28});
      observer.observe(ticket);
    }
    document.addEventListener('harbourtheme',()=>{ if (!frame) settle(); });
    reduced.addEventListener('change',settle);
    document.addEventListener('visibilitychange',()=>{ if (document.hidden && frame) settle(); });
  }
})();
