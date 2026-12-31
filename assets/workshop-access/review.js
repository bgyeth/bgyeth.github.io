// The same five cases as the printable tickets, seen from the harbour.
// Render at one resolution so the small details stay on a pixel grid.
(() => {
  const W = 260, H = 136, duration = 4.2;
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
      for(let i=0;i<6;i++) box(124+22*i,100,6,sign==='LIVE'?13:35,ink);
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
      label(order?'ORDER':'GUIDE',mid,y+9,ink);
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
      // The order and the guide disagree. Leave the decision open.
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
    const scenes={workshop,rae,sam,email:retest,handover};
    return (id,t) => {
      day=document.documentElement.dataset.theme==='day';
      scenes[id](t);
    };
  }

  const descriptions = {
    workshop: 'Two guests arrive at a waterfront workshop with paid tickets.',
    rae: 'Rae’s order says live access. The guide says replay. The answer is still open.',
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
    // Leave the illustrated ticket in place for print, no script or no canvas.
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
