// The approved mockup looks (Orbit, Interface, Lattice, Ready), used to draw the settings previews.
// ================================================================ the looks
const LOOKS=[];

// ---------- 4 Orbit
LOOKS.push({n:4,group:'futuristic',name:'Orbit',keep:true,ink:'#1b1c1e',
 about:'Hairline rings and tick marks, like an instrument dial. The battery is the arc around the clock. Icons are single fine lines with a dot at each end.',
 bg(c,W,H){c.fillStyle='#f6f6f6';c.fillRect(0,0,W,H);},
 tile(c,b,cx,cy,s){const ink=this.ink,r=36*s;c.strokeStyle=ink;c.lineWidth=1;c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();
   for(let k=0;k<4;k++){const a=k*Math.PI/2;line(c,cx+Math.cos(a)*(r+3*s),cy+Math.sin(a)*(r+3*s),cx+Math.cos(a)*(r+8*s),cy+Math.sin(a)*(r+8*s),ink,1);}
   c.lineWidth=2.6*s;c.beginPath();c.arc(cx,cy,r,-Math.PI*.78,-Math.PI*.56);c.stroke();
   glyph(c,b[0],cx,cy,34*s,{lw:1.3*s,col:ink,nodes:1.5*s});
   txt(c,b[1].toUpperCase(),cx,cy+r+24*s,`500 ${12*s}px "IBM Plex Mono"`,ink,'center',1.5*s);},
 dial(c,cx,cy,r){const ink=this.ink;
   for(let i=0;i<60;i++){const a=i/60*Math.PI*2-Math.PI/2,len=i%5?4:9;line(c,cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx+Math.cos(a)*(r-len),cy+Math.sin(a)*(r-len),ink,i%5?.6:1.2);}
   c.lineWidth=.8;c.strokeStyle=ink;c.beginPath();c.arc(cx,cy,r+8,0,7);c.stroke();
   const a0=-Math.PI/2,a1=a0+.92*Math.PI*2;c.lineWidth=3;c.beginPath();c.arc(cx,cy,r+18,a0,a1);c.stroke();
   c.setLineDash([2,3]);c.lineWidth=1;c.strokeStyle='#8a8a8a';c.beginPath();c.arc(cx,cy,r+18,a1,a0+Math.PI*2);c.stroke();c.setLineDash([]);
   c.fillStyle=ink;c.beginPath();c.arc(cx+Math.cos(a1)*(r+18),cy+Math.sin(a1)*(r+18),4,0,7);c.fill();},
 draw(c,W,H,M){const ink=this.ink;this.bg(c,W,H);
   ctrl(c,'gear',28,28,ink,1.2);ctrl(c,'refresh',534,28,ink,1.2);ctrl(c,'chev',568,28,ink,1.2);
   if(M){const cx=140,cy=160;this.dial(c,cx,cy,76);
     txt(c,'09:41',cx,cy+14,'300 44px "Chakra Petch"',ink,'center');
     txt(c,'TUE 24 NOV',cx,cy+38,'500 11px "IBM Plex Mono"','#444','center',2);
     txt(c,'WK 48',cx,cy-34,'500 11px "IBM Plex Mono"','#444','center',2);
     txt(c,'NOVEMBER 2026',290,76,'500 19px "Chakra Petch"',ink,'left',3);line(c,290,88,575,88,ink,.6);
     monthGrid(c,290,92,285,168,{headH:26,headFont:'500 11px "IBM Plex Mono"',dayFont:'400 15px "Chakra Petch"',col:ink,dim:'#666',weekend:'#666',dy:5,
       today:(c,x,y,s)=>{c.strokeStyle=ink;c.lineWidth=1.3;c.beginPath();c.arc(x,y,s*.47,0,7);c.stroke();c.beginPath();c.arc(x,y-s*.47-4,1.6,0,7);c.fillStyle=ink;c.fill();}});
   }else{const cx=150,cy=165;this.dial(c,cx,cy,92);
     txt(c,'09:41',cx,cy+18,'300 58px "Chakra Petch"',ink,'center');
     txt(c,'92%',cx,cy+46,'500 12px "IBM Plex Mono"','#444','center',2);
     txt(c,'TUESDAY',300,118,'500 14px "IBM Plex Mono"','#444','left',4);
     txt(c,'24 NOV 2026',300,160,'500 38px "Chakra Petch"',ink);line(c,300,180,575,180,ink,.6);
     txt(c,'WEEK 48',300,208,'500 14px "IBM Plex Mono"',ink,'left',3);}
   BTN.forEach((b,i)=>this.tile(c,b,60+(i%5)*120,340+(i/5|0)*140,1));
   txt(c,'RECENT',22,606,'500 11px "IBM Plex Mono"',ink,'left',3);line(c,82,602,578,602,ink,.6);
   recentSlots(M?5:3,620,118).forEach(({r,i,x,y,w,h})=>{scribble(c,x,y,w,h,'#555',i+3);const L=10;c.strokeStyle=ink;c.lineWidth=1.2;
     [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]].forEach(([px,py,sx,sy])=>{poly(c,[px+L*sx,py,px,py,px,py+L*sy],false);c.stroke();});
     txt(c,r[0],x,y+h+18,'500 13px "Chakra Petch"',ink);txt(c,r[1].toUpperCase(),x,y+h+33,'400 10px "IBM Plex Mono"','#555','left',1);});}
});

// ---------- 5 Interface
LOOKS.push({n:5,group:'futuristic',name:'Interface',keep:true,ink:'#18191b',
 about:'Cut-corner panels on a faint dot grid, like a cockpit display. The battery is a ten-segment bar. Icons are drawn with square ends and clipped corners, and each button shows its position number.',
 bg(c,W,H){c.fillStyle='#f2f3f3';c.fillRect(0,0,W,H);c.fillStyle='#cfd1d3';for(let y=10;y<H;y+=20)for(let x=10;x<W;x+=20){c.fillRect(x-.6,y-.6,1.2,1.2);}},
 tile(c,b,cx,cy,s,i){const ink=this.ink,w=88*s,x=cx-w/2,y=cy-w/2;poly(c,cham(x,y,w,w,14*s),true);c.fillStyle='#f7f8f8';c.fill();c.lineWidth=1.1*s;c.strokeStyle=ink;c.stroke();
   txt(c,String(i+1).padStart(2,'0'),x+9*s,y+17*s,`500 ${10*s}px "IBM Plex Mono"`,'#555');
   glyph(c,b[0],cx,cy+3*s,40*s,{lw:1.6*s,col:ink,chamfer:true,cap:'square',join:'miter'});
   txt(c,b[1].toUpperCase(),cx,cy+w/2+20*s,`600 ${12*s}px Oxanium`,ink,'center',2*s);},
 seg(c,x,y,n){for(let k=0;k<10;k++){poly(c,cham(x+k*17,y,13,16,3),true);c.strokeStyle=this.ink;c.lineWidth=1;if(k<n){c.fillStyle=this.ink;c.fill();}else c.stroke();}},
 draw(c,W,H,M){const ink=this.ink;this.bg(c,W,H);
   txt(c,'SUPERHUBONE // HOME',300,33,'600 12px Oxanium','#333','center',4);
   ctrl(c,'gear',28,28,ink,1.3);ctrl(c,'refresh',534,28,ink,1.3);ctrl(c,'chev',568,28,ink,1.3);
   poly(c,cham(20,52,560,204,20),true);c.fillStyle='#f7f8f8';c.fill();c.strokeStyle=ink;c.lineWidth=1.2;c.stroke();
   poly(c,cham(27,59,546,190,16),true);c.strokeStyle='#8c8f93';c.lineWidth=.6;c.stroke();
   if(M){txt(c,'09:41',46,150,'600 76px Oxanium',ink);txt(c,'TUE 24.11.2026 · WK 48',50,184,'500 13px "IBM Plex Mono"',ink,'left',1.5);
     this.seg(c,50,206,9);txt(c,'92%',230,219,'500 13px "IBM Plex Mono"',ink);
     line(c,328,78,328,232,'#8c8f93',.6);txt(c,'NOV 2026',346,88,'600 13px Oxanium',ink,'left',3);
     monthGrid(c,344,92,220,150,{headH:22,headFont:'500 10px "IBM Plex Mono"',dayFont:'500 12px "IBM Plex Mono"',col:ink,dim:'#666',dy:4,todayCol:'#f7f8f8',
       today:(c,x,y,s)=>{poly(c,cham(x-s*.48,y-s*.45,s*.96,s*.9,3),true);c.fillStyle=ink;c.fill();}});
   }else{txt(c,'09:41',46,176,'600 100px Oxanium',ink);txt(c,'TUE 24.11.2026',52,222,'500 15px "IBM Plex Mono"',ink,'left',2);
     line(c,380,80,380,228,'#8c8f93',.6);txt(c,'WEEK',400,100,'500 11px "IBM Plex Mono"','#555','left',3);txt(c,'48',400,146,'600 44px Oxanium',ink);
     txt(c,'POWER',400,182,'500 11px "IBM Plex Mono"','#555','left',3);this.seg(c,400,192,9);txt(c,'92%',400,230,'500 13px "IBM Plex Mono"',ink);}
   BTN.forEach((b,i)=>this.tile(c,b,60+(i%5)*120,345+(i/5|0)*150,1,i));
   txt(c,'RECENT >>',22,618,'600 12px Oxanium',ink,'left',3);line(c,110,614,578,614,'#8c8f93',.6);
   recentSlots(M?5:3,632,112).forEach(({r,i,x,y,w,h})=>{poly(c,cham(x,y,w,h,10),true);c.fillStyle='#fbfbfb';c.fill();c.strokeStyle=ink;c.lineWidth=1;c.stroke();
     scribble(c,x,y,w,h,'#555',i+11);txt(c,r[0],x,y+h+18,'600 13px Oxanium',ink);txt(c,r[1].toUpperCase(),x,y+h+33,'400 10px "IBM Plex Mono"','#555','left',1);});}
});

// ---------- 6 Lattice (solid) and 6o (outline only)
const LATTICE={n:6,group:'futuristic',name:'Lattice',ink:'#262729',
 cell:'#262729',edge:null,inner:'#7d7f83',on:'#ffffff',sub:'#d2d3d5',dim:'#a9abaf',page:'#f8f8f8',
 about:'Solid dark hexagon cells in a honeycomb, with light line icons inside. The clock sits in a dark capsule with pointed ends, and the battery is five small hexagons.',
 bg(c,W,H){c.fillStyle=this.page;c.fillRect(0,0,W,H);},
 shape(c,pts,innerPts){poly(c,pts,true);c.fillStyle=this.cell;c.fill();
   if(this.edge){c.strokeStyle=this.edge;c.lineWidth=1.8;c.lineJoin='miter';c.stroke();}
   if(this.inner&&innerPts){poly(c,innerPts,true);c.strokeStyle=this.inner;c.lineWidth=.8;c.stroke();}},
 tile(c,b,cx,cy,s){const r=58*s;this.shape(c,hexPts(cx,cy,r),hexPts(cx,cy,r-5*s));
   glyph(c,b[0],cx,cy-10*s,36*s,{lw:1.9*s,col:this.on});
   txt(c,b[1].toUpperCase(),cx,cy+29*s,`600 ${13*s}px Rajdhani`,this.on,'center',1.5*s);},
 batt(c,x,y,on){for(let k=0;k<5;k++){poly(c,hexPts(x+k*17,y,7),true);if(k<on){c.fillStyle=this.on;c.fill();}else{c.strokeStyle=this.on;c.lineWidth=1;c.stroke();}}},
 draw(c,W,H,M){const ink=this.ink;this.bg(c,W,H);
   [['gear',28],['refresh',534],['chev',568]].forEach(([k,x])=>{poly(c,hexPts(x,28,15),true);c.strokeStyle=ink;c.lineWidth=1;c.stroke();ctrl(c,k,x,28,ink,1.2);});
   this.shape(c,[60,58,540,58,578,145,540,232,60,232,22,145],[66,66,534,66,568,145,534,224,66,224,32,145]);
   const on=this.on,sub=this.sub;
   if(M){txt(c,'09:41',62,160,'600 92px Rajdhani',on);txt(c,'Tue 24 Nov · Week 48',66,196,'500 18px Rajdhani',sub);this.batt(c,72,212,4);
     const solid=!this.edge;
     monthGrid(c,330,74,200,146,{headH:20,headFont:'600 11px Rajdhani',dayFont:'600 14px Rajdhani',col:on,dim:this.dim,weekend:this.dim,dy:5,todayCol:solid?this.cell:on,
       today:(c,x,y,s)=>{poly(c,hexPts(x,y,s*.58),true);if(solid){c.fillStyle=on;c.fill();}else{c.strokeStyle=on;c.lineWidth=1.6;c.stroke();}}});
   }else{txt(c,'09:41',62,186,'600 112px Rajdhani',on);txt(c,'Tuesday',336,116,'500 22px Rajdhani',sub);
     txt(c,'24 November',336,150,'600 32px Rajdhani',on);txt(c,'WEEK 48',336,184,'600 14px Rajdhani',this.dim,'left',3);this.batt(c,445,179,4);}
   BTN.forEach((b,i)=>this.tile(c,b,(i<5?57:111)+(i%5)*108,328+(i/5|0)*95,1));
   poly(c,hexPts(29,535,6),true);c.fillStyle=ink;c.fill();txt(c,'RECENT',42,540,'600 14px Rajdhani',ink,'left',4);
   recentSlots(M?5:3,556,150).forEach(({r,i,x,y,w,h})=>{poly(c,[x,y,x+w-12,y,x+w,y+12,x+w,y+h,x+12,y+h,x,y+h-12],true);c.fillStyle='#fff';c.fill();c.strokeStyle=ink;c.lineWidth=1.3;c.stroke();
     scribble(c,x,y,w,h,'#555',i+21);txt(c,r[0],x,y+h+19,'600 14px Rajdhani',ink);txt(c,r[1],x,y+h+34,'500 12px Rajdhani','#555');});}
};
LOOKS.push(LATTICE);
LOOKS.push(Object.assign(Object.create(LATTICE),{n:'6o',name:'Lattice, outline',keep:true,ink:'#000000',cell:'#ffffff',edge:'#000000',inner:null,on:'#000000',sub:'#000000',dim:'#000000',page:'#ffffff',
 about:'The honeycomb drawn as outlines only: black ink and black borders on a white screen, with no filled blocks. The clock panel is outlined the same way, and today is an outlined hexagon.'}));

// ---------- 7 Ready (home computer, 1982)
const READY={n:7,group:'retro',name:'Ready',keep:false,fg:'#d6d6d6',scr:'#3a3a3a',mid:'#9a9a9a',border:'#8e8e8e',
 about:'An 8-bit home computer at the READY prompt. Chunky pixel icons in thick block frames, the clock in big block digits, and the recent pages as a disk directory listing.',
 bg(c,W,H){c.fillStyle=this.border;c.fillRect(0,0,W,H);c.fillStyle=this.scr;c.fillRect(14,14,W-28,H-28);},
 tile(c,b,cx,cy,s){const w=72*s;c.strokeStyle=this.mid;c.lineWidth=4*s;c.strokeRect(cx-w/2,cy-w/2-6*s,w,w);
   pixel(c,b[0],cx,cy-6*s,48*s,20,this.fg,1.0);txt(c,b[1].toUpperCase(),cx,cy+w/2+12+6*s,`${Math.max(9,9*s)}px "Press Start 2P"`,this.fg,'center');},
 draw(c,W,H,M){const F='12px "Press Start 2P"',fg=this.fg,mid=this.mid;c.fillStyle=this.border;c.fillRect(0,0,W,H);c.fillStyle=this.scr;c.fillRect(26,36,W-52,H-60);
   txt(c,'**** SUPERHUBONE 64 ****',300,72,F,fg,'center');txt(c,'TUE 24 NOV 2026  WK 48',300,94,F,fg,'center');txt(c,'READY.',44,126,F,fg);[['gear',46,66],['refresh',518,66],['chev',552,66]].forEach(([k,x,y])=>ctrl(c,k,x,y,fg,2));
   if(M){blockText(c,'09:41',46,142,8,fg);
     txt(c,'BAT',46,232,F,mid);c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(92,218,132,20);c.fillStyle=fg;for(let k=0;k<9;k++)c.fillRect(97+k*13,222,10,12);txt(c,'92%',236,234,F,fg);
     const x0=318,f12='12px "Press Start 2P"';txt(c,'NOVEMBER 2026',x0+120,144,f12,fg,'center');txt(c,'MO TU WE TH FR SA SU',x0,170,f12,mid);
     monthCells().forEach(({d,row,col})=>{const x=x0+col*36,y=196+row*23;const s=String(d).padStart(2,' ');
       if(d===24){c.fillStyle=fg;c.fillRect(x-3,y-14,30,18);txt(c,s,x,y,f12,this.scr);}else txt(c,s,x,y,f12,fg);});
   }else{blockText(c,'09:41',46,140,11,fg);
     txt(c,'BATTERY',400,160,F,mid);c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(400,172,140,26);c.fillStyle=fg;for(let k=0;k<9;k++)c.fillRect(405+k*14,177,11,16);txt(c,'92%',400,224,F,fg);}
   BTN.forEach((b,i)=>M?this.tile(c,b,78+(i%5)*111,370+(i/5|0)*92,.78):this.tile(c,b,78+(i%5)*111,316+(i/5|0)*122,1));
   txt(c,'LOAD"$",8',44,546,F,fg);
   c.fillStyle=fg;c.fillRect(68,560,12*18,15);txt(c,'0',44,573,F,fg);txt(c,'"RECENT PAGES"   ',70,573,F,this.scr);
   RECENT.slice(0,M?5:3).forEach((r,i)=>txt(c,`${i+1}  "${r[0].toUpperCase()}"`.padEnd(24,' ')+r[2],44,598+i*22,F,fg));
   const yb=598+(M?5:3)*22+8;txt(c,'92% BATTERY FREE.',44,yb,F,fg);txt(c,'READY.',44,yb+22,F,fg);c.fillStyle=fg;c.fillRect(44,yb+30,12,13);}
};
LOOKS.push(READY);
LOOKS.push(Object.assign(Object.create(READY),{n:'7i',name:'Ready, inverted',keep:true,fg:'#222222',scr:'#ececec',mid:'#6b6b6b',border:'#ececec',
 about:'The same look with the colours swapped: dark text and icons on a light screen. Easier on e-ink, which leaves faint ghosts after large dark areas.'}));

// ---------------------------------------------------------------- Pencil sketch and Minimal on the Nomad, drawn in the plugins' own units
// The Supernote lays SuperHub out in device units: the Manta is 960 x 1280 of them, the Nomad 702 x 936 (same pixel density).
// Fixed sizes (icons, clock text) stay the same physical size, so on the Nomad they take more of the screen.
const IMG={};function loadImgs(){return Promise.all(Object.entries(ASSETS).map(([k,v])=>new Promise(r=>{const i=new Image();i.onload=()=>{IMG[k]=i;r();};i.onerror=r;i.src=v;})));}
const NW=702,NH=936;
function pencilNomad(c){const INK='#000',GREY='#6b6b6b',F='"Noto Sans",system-ui,sans-serif';c.fillStyle='#fff';c.fillRect(0,0,NW,NH);
  c.drawImage(IMG.p_gear,8,8,40,40);c.drawImage(IMG.p_refresh,NW-104,8,40,40);c.drawImage(IMG.p_fold,NW-54,8,40,40);
  const fw=NW*.92,fh=fw*600/1720,fx=(NW-fw)/2,fy=56;c.drawImage(IMG.p_frame,fx,fy,fw,fh);
  txt(c,'9:41',NW/2,fy+fh/2+10,`700 96px ${F}`,INK,'center',-1);txt(c,'Tuesday 24 November',NW/2,fy+fh/2+44,`600 22px ${F}`,INK,'center');
  txt(c,'Week 48   ·   Battery 92%',NW/2,fy+fh/2+70,`400 16px ${F}`,GREY,'center',1);
  const icons=['notes','calendar','document','todo','star','atelier','keywords','digest','starpage','search'],cw=(NW-12)/5;
  BTN.forEach((b,i)=>{const cx=6+cw*(i%5)+cw/2,y=fy+fh+16+(i/5|0)*196;c.drawImage(IMG['pi_'+icons[i]],cx-70,y,140,140);txt(c,b[1],cx,y+140+28,`600 20px ${F}`,INK,'center');});
  const ry=fy+fh+16+392+12;txt(c,'RECENT',18,ry,`700 15px ${F}`,INK,'left',3);
  const tw=(NW-28-56)/5,th=tw*1.3;RECENT.forEach((r,i)=>{const x=14+i*(tw+14),y=ry+10;c.drawImage(IMG.p_pframe,x,y,tw,th);scribble(c,x+tw*.105,y+th*.081,tw*.79,th*.838,'#444',i+31);
    txt(c,r[0],x,y+th+22,`600 16px ${F}`,INK);txt(c,r[1],x,y+th+40,`400 13px ${F}`,GREY);});}
function minimalNomad(c){const INK='#000',GREY='#6b6b6b',HAIR='#c8c8c8',TILE='#ececec',F='"Inter",system-ui,sans-serif';c.fillStyle='#fff';c.fillRect(0,0,NW,NH);
  [[IMG.m_gear,12],[IMG.m_refresh,NW-104],[IMG.m_fold,NW-56]].forEach(([im,x])=>{c.fillStyle=TILE;c.beginPath();c.arc(x+22,30,22,0,7);c.fill();c.drawImage(im,x+8,16,28,28);});
  const bx=20,by=62,bw=NW-40,bh=286;c.strokeStyle=HAIR;c.lineWidth=1.5;c.beginPath();c.roundRect(bx,by,bw,bh,24);c.stroke();
  txt(c,'9:41',bx+22,by+150,`200 108px ${F}`,INK,'left',-4);txt(c,'Tuesday, 24 November',bx+24,by+192,`300 22px ${F}`,INK);
  txt(c,'WEEK 48  ·  BATTERY 92%',bx+24,by+226,`400 13px ${F}`,GREY,'left',2);
  const cell=33,gx=bx+bw-22-cell*7;c.fillStyle='#dddddd';c.fillRect(gx-20,by+24,1.5,bh-48);
  txt(c,'November',gx+4,by+44,`500 18px ${F}`,INK);
  monthGrid(c,gx,by+52,cell*7,22+cell*6,{headH:22,headFont:`500 12px ${F}`,dayFont:`400 15px ${F}`,col:INK,dim:GREY,weekend:GREY,dy:5,todayCol:'#fff',
    today:(c,x,y,s)=>{c.beginPath();c.arc(x,y,(cell-6)/2,0,7);c.fillStyle=INK;c.fill();}});
  const names=['newnote','calendar','todo','digest','favourites','atelier','keywords','notes','starred','search'],labels=['New note','Calendar','To-do','Digest','Favourites','Atelier','Keywords','Notes','Starred','Search'],cw=NW/5,s=96;
  names.forEach((n,i)=>{const cx=cw*(i%5)+cw/2,y=by+bh+24+(i/5|0)*150;c.fillStyle=TILE;c.beginPath();c.roundRect(cx-s/2,y,s,s,s*.28);c.fill();c.drawImage(IMG['mi_'+n],cx-s/4,y+s/4,s/2,s/2);
    txt(c,labels[i],cx,y+s+28,`400 16px ${F}`,'#222','center');});
  const ry=by+bh+24+300+14;txt(c,'RECENT',22,ry,`500 13px ${F}`,GREY,'left',3);
  const tw=(NW-44-48)/5,th=tw/.75;RECENT.forEach((r,i)=>{const x=22+i*(tw+12),y=ry+14;c.strokeStyle=HAIR;c.lineWidth=1;c.beginPath();c.roundRect(x,y,tw,th,14);c.stroke();
    scribble(c,x+4,y+4,tw-8,th-8,'#555',i+41);txt(c,r[0],x,y+th+24,`500 15px ${F}`,INK);txt(c,r[1],x,y+th+42,`400 13px ${F}`,GREY);});}
