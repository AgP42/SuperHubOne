// Shared drawing helpers and the 48 icon shapes, taken from the approved mockups (mockups/superhub-looks.html).
// ---------------------------------------------------------------- data shown on every screen
const BTN=[['notes','Notes'],['calendar','Calendar'],['document','Documents'],['todo','To-do'],['favourites','Favourites'],
           ['atelier','Atelier'],['keywords','Keywords'],['digest','Digest'],['starred','Starred'],['search','Search']];
const RECENT=[['Meeting notes','just now','NOW'],['Sketches','1 h ago','1H'],['Journal','yesterday','1D'],['Reading notes','2 days ago','2D'],['Ideas','3 days ago','3D']];
const DAYS=['M','T','W','T','F','S','S'];
function monthCells(){const o=[];let col=6,row=0;for(let d=1;d<=30;d++){o.push({d,row,col});if(++col>6){col=0;row++;}}return o;} // Nov 2026 starts on a Sunday

// ---------------------------------------------------------------- icon shapes (24-unit grid), drawn differently by each look
function star(cx,cy,R,r){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;p.push(cx+q*Math.cos(a),cy+q*Math.sin(a));}return p;}
function arcPts(cx,cy,r,a0,a1,n){const p=[];n=n||Math.max(6,Math.round(Math.abs(a1-a0)/12));for(let i=0;i<=n;i++){const a=(a0+(a1-a0)*i/n)*Math.PI/180;p.push(cx+r*Math.cos(a),cy+r*Math.sin(a));}return p;}
function star4(cx,cy,R,r){const p=[];for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,q=i%2?r:R;p.push(cx+q*Math.cos(a),cy+q*Math.sin(a));}return p;}
function gearPts(cx,cy,R,r,n){const p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,w=Math.PI/n*.55;
  [[a-w,r],[a-w*.55,R],[a+w*.55,R],[a+w,r]].forEach(([b,q])=>p.push(cx+q*Math.cos(b),cy+q*Math.sin(b)));}return p;}
const L=(...p)=>({t:'l',p}),PG=(...p)=>({t:'pg',p}),RR=(x,y,w,h,r)=>({t:'r',x,y,w,h,r:r||0}),C=(cx,cy,r)=>({t:'c',cx,cy,r}),
      E=(cx,cy,rx,ry)=>({t:'e',cx,cy,rx,ry}),A=(cx,cy,r,a0,a1)=>({t:'a',cx,cy,r,a0,a1}),F=(x,y,w,h)=>({t:'f',x,y,w,h});
const PAGE=PG(6,3,14,3,19,8,19,21,6,21),FOLD=L(14,3,14,8,19,8),BOOK=[PG(12,6.5,7.5,4.8,3,5.4,3,19,7.5,18.4,12,20),PG(12,6.5,16.5,4.8,21,5.4,21,19,16.5,18.4,12,20),L(12,6.5,12,20)];
const CAL=[RR(3,5,18,16,2),L(3,10,21,10),L(8,3,8,7),L(16,3,16,7)];
// 48 shapes, one for each picture in the Minimal library, drawn on a 24-unit grid
const G={
 archive:[RR(3,4,18,5,1),RR(4.5,9,15,11,1),L(10,13,14,13)],
 atelier:[RR(4.5,3,15,11,1),L(7,12,10.5,7.5,13,10.5,15,8.5,17,11),L(8.5,14,5.5,21),L(15.5,14,18.5,21),L(12,14,12,19)],
 book:[...BOOK],
 brain:[RR(4,4.5,8,15,4),RR(12,4.5,8,15,4),L(7.5,9,10,10.5),L(16.5,9,14,10.5),L(7.5,15,10,13.5),L(16.5,15,14,13.5)],
 browser:[C(12,12,9),E(12,12,4,9),L(3,12,21,12)],
 brush:[L(20,4,11.5,12.5),PG(11.5,12.5,13.5,14.5,10.5,19,5,20,6,15)],
 calendar:[...CAL,F(14,13.5,3,3)],
 clips:[C(7,17,2.8),C(17,17,2.8),L(8.8,15,16,4.5),L(15.2,15,8,4.5)],
 clock:[C(12,12,9),L(12,6.5,12,12,15.5,14)],
 coffee:[RR(4,9,12,11,2),A(16,14.5,3,-90,90),L(8,3,8,6),L(12,3,12,6)],
 cross:[PG(10,3,14,3,14,8,19,8,19,12,14,12,14,21,10,21,10,12,5,12,5,8,10,8)],
 digest:[...BOOK,L(5.5,9,9.5,9.4),L(5.5,12,9.5,12.4),L(5.5,15,9.5,15.3),L(18.5,9,14.5,9.4),L(18.5,12,14.5,12.4)],
 document:[PAGE,FOLD,L(9,12,16,12),L(9,15,16,15),L(9,18,13,18)],
 export:[L(12,15,12,3),L(8,7,12,3,16,7),L(8,10,5,10,5,21,19,21,19,10,16,10)],
 faith:[RR(5,3,14,18,1.5),PG(12,15.5,9,12.6,9,10.6,10.5,9.2,12,10.4,13.5,9.2,15,10.6,15,12.6)],
 favourites:[PG(...star(12,12.8,9.5,4.2))],
 flag:[L(5,21,5,3),PG(5,4,18,4,15,8.5,18,13,5,13)],
 folder:[PG(3,5,9,5,11,7.5,21,7.5,21,19,3,19)],
 hash:[L(9.5,4,7.5,20),L(16.5,4,14.5,20),L(4,9,20,9),L(3.5,15,19.5,15)],
 heart:[PG(12,20,4,12,3.5,8,6,5,9,5,12,8,15,5,18,5,20.5,8,20,12)],
 home:[L(3,11,12,3,21,11),L(5.5,9,5.5,21,18.5,21,18.5,9),RR(10,14,4,7)],
 ideas:[A(12,9.5,6.5,125,415),L(9,14.8,9.5,17.5,14.5,17.5,15,14.8),L(10,20.5,14,20.5)],
 inbox:[PG(3,13,6.5,5,17.5,5,21,13,21,19,3,19),L(3,13,8,13,9.5,15.5,14.5,15.5,16,13,21,13)],
 keywords:[PG(3,12.5,11.5,4,20,4,20,12.5,11.5,21),C(15.6,8.4,1.7)],
 lasso:[E(12,9,8,5),L(6.5,12.5,5.5,16.5,7.5,20.5)],
 leaf:[PG(5,19,5,12,8,6,14,4,20,4,20,10,18,16,12,19),L(5,19,15,9)],
 library:[RR(3,4,4,17),RR(8,4,4,17),PG(13,5.5,16.8,4.5,21,19.5,17.2,20.5)],
 list:[L(9,6,21,6),L(9,12,21,12),L(9,18,21,18),F(3.5,5,2,2),F(3.5,11,2,2),F(3.5,17,2,2)],
 mail:[RR(3,5,18,14,2),L(3.5,6.5,12,13,20.5,6.5)],
 moon:[PG(...arcPts(12,12,9,60,300),...arcPts(18,12,7.94,259,101))],
 newdoc:[PAGE,FOLD,L(12.5,11,12.5,18),L(9,14.5,16,14.5)],
 newnote:[RR(4.5,3,12,18,1.5),L(2.5,7,6,7),L(2.5,12,6,12),L(2.5,17,6,17),PG(20.5,5.5,22,7,15,14,13,14.5,13.5,12.5)],
 notes:[RR(6,3,13,18,1.5),L(9,8,16,8),L(9,12,16,12),L(9,16,13,16),L(4,7,8,7),L(4,12,8,12),L(4,17,8,17)],
 pen:[PG(16,3.5,20.5,8,9,19.5,4,20,4.5,15),L(14,5.5,18.5,10)],
 planner:[...CAL,F(6.5,12.5,2.4,2.4),F(10.8,12.5,2.4,2.4),F(15.1,12.5,2.4,2.4),F(6.5,16.5,2.4,2.4),F(10.8,16.5,2.4,2.4),F(15.1,16.5,2.4,2.4)],
 plus:[L(12,4,12,20),L(4,12,20,12)],
 search:[C(10.5,10.5,6.5),L(15.3,15.3,20.5,20.5)],
 settings:[PG(...gearPts(12,12,9.5,7,8)),C(12,12,3)],
 sparkles:[PG(...star4(10,13.5,7.5,1.8)),PG(...star4(18.5,5.5,3.2,.9))],
 sports:[L(7,3,17,3),L(7,3,7,8),L(17,3,17,8),A(12,8,5,0,180),A(7,6.5,2.5,90,270),A(17,6.5,2.5,-90,90),L(12,13,12,17),L(9,17,15,17),L(8,20.5,16,20.5)],
 starred:[PG(6,3,18,3,18,21,12,16,6,21)],
 sticky:[PG(4,4,20,4,20,14,14,20,4,20),L(14,20,14,14,20,14)],
 study:[PG(2,9,12,4,22,9,12,14),L(6,11,6,16.5,12,19,18,16.5,18,11),L(22,9,22,14)],
 sun:[C(12,12,4),...[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return L(12+Math.cos(a)*6.8,12+Math.sin(a)*6.8,12+Math.cos(a)*9.3,12+Math.sin(a)*9.3);})],
 tabs:[RR(4,3,13,18,1.5),RR(17,5,3,3.5,.5),RR(17,10.25,3,3.5,.5),RR(17,15.5,3,3.5,.5),L(7.5,8,13.5,8),L(7.5,12,13.5,12)],
 todo:[RR(3,3.5,5,5,1),L(4.2,6,5.4,7.3,7.6,4.6),L(11,6,21,6),RR(3,9.5,5,5,1),L(4.2,12,5.4,13.3,7.6,10.6),L(11,12,21,12),RR(3,15.5,5,5,1),L(11,18,18,18)],
 workout:[L(7,12,17,12),RR(4,8,3,8,.8),RR(17,8,3,8,.8),L(2.5,10.5,2.5,13.5),L(21.5,10.5,21.5,13.5)],
 work:[RR(3,7,18,13,2),L(9,7,9,4.5,15,4.5,15,7),L(3,12.5,21,12.5),RR(10.5,11,3,3,.5)],
};
// app shapes (29 Nov 2026): Supernote apps with no library picture of their own
Object.assign(G,{
 joplin:[RR(4,3,16,18,2.5),L(12,7.5,15,7.5,15,13.5),A(12,13.5,3,0,180)],
 obsidian:[PG(13,2.5,18.5,8.5,16.5,19.5,9.5,21.5,5.5,12.5),PG(13,2.5,10.5,12,5.5,12.5),PG(10.5,12,16.5,19.5,9.5,21.5)],
 syncthing:[A(12,12,7.5,200,330),L(15.6,7.4,18.5,8.25,19.3,5.2),A(12,12,7.5,20,150),L(8.4,16.6,5.5,15.75,4.7,18.8)],
 kindle:[RR(5,2.5,14,19,2),L(8,7,16,7),L(8,10,16,10),L(8,13,13,13),L(10.5,18.5,13.5,18.5)],
 koreader:[PG(12,6.5,7.5,4.8,3,5.4,3,19,7.5,18.4,12,20),PG(12,6.5,16.5,4.8,21,5.4,21,19,16.5,18.4,12,20),L(12,6.5,12,20),PG(15,5.3,18.5,5.0,18.5,12,16.75,10.5,15,12)],
 einkbro:[RR(3,4,18,16,2),L(3,8,21,8),C(12,14,3.8),L(8.2,14,15.8,14),E(12,14,1.6,3.8)],
 superpen:[PG(4,20,5,16,15,6,18,9,8,19),L(13,8,16,11),A(14,14,4,-30,60),A(14,14,7.5,-30,60)],
 inkflow:[RR(3,7,14,13,1.5),L(6,16.5,8.5,14,11,16.5),L(20.5,3.5,13,11),L(13,11,11.5,13.5,14,12)],
 inkhub:[RR(4.5,8,15,13,2),A(12,8,3.5,180,360),PG(12,11,14.2,15,12,17.3,9.8,15)],
});
// everyday shapes (4 Dec 2026): meals, shopping, money, travel, family, pets, health, goals
Object.assign(G,{
 hamburger:[A(12,11,8.5,180,360),L(3.5,11,20.5,11),RR(3,13,18,3,1.5),RR(4,17.5,16,3,1.5)],
 pizza:[A(12,21,17,240,300),A(12,21,14,240,300),L(3.5,6.3,12,21,20.5,6.3),C(10,10.5,1.5),C(14,12.5,1.3),C(12,16.3,1.1)],
 utensils:[L(5,3,5,8),L(9,3,9,8),A(7,8,2,0,180),L(7,10,7,21),PG(17,3,19.5,6,19.5,13,17,13),L(17,13,17,21)],
 cart:[L(2.5,4,5.5,4,8,15.5,18.5,15.5,20.5,7.5,6.6,7.5),C(9.5,19,1.5),C(17,19,1.5)],
 apple:[C(12,14,7),L(12,7,12.5,3.5),PG(12.6,5.2,15.8,3.2,16.5,5,13.5,6)],
 cake:[RR(4,12,16,9,1.5),L(4,16.5,8,15,12,16.5,16,15,20,16.5),L(12,12,12,7.5),PG(12,3,13.4,5.2,12,6.2,10.6,5.2)],
 wallet:[RR(3,6,18,14,2),RR(14,10.5,7,5,1.5),L(6,6,15,3,16.5,6)],
 plane:[PG(12,2.5,13.3,4,13.3,9.5,21,14,21,16,13.3,13.5,13.3,18,16,20,16,21.5,12,20.5,8,21.5,8,20,10.7,18,10.7,13.5,3,16,3,14,10.7,9.5,10.7,4)],
 music:[L(9,18,9,5,20,3,20,16),C(6.5,18,2.5),C(17.5,16,2.5)],
 camera:[RR(2.5,7,19,13,2.5),L(8,7,9.5,4,14.5,4,16,7),C(12,13.5,3.8)],
 people:[C(7.5,8,2.6),A(7.5,19.5,4.5,180,360),C(16.5,8,2.6),A(16.5,19.5,4.5,180,360)],
 paw:[E(12,16.5,4.2,3.5),C(5.5,11,1.6),C(9.5,6.5,1.6),C(14.5,6.5,1.6),C(18.5,11,1.6)],
 water:[A(12,14.5,6,-31.4,211.4),L(6.88,11.37,12,3,17.12,11.37)],
 bed:[L(3,5,3,20),RR(3,11,18,5,1.5),L(21,16,21,20),RR(5.5,7.5,5,3.5,1.5)],
 pill:[A(15.54,8.46,3.5,-135,45),A(8.46,15.54,3.5,45,225),L(10.93,18.01,18.01,10.93),L(5.99,13.07,13.07,5.99),L(9.53,9.53,14.47,14.47)],
 target:[C(12,12,9),C(12,12,5.5),C(12,12,2)],
 gift:[RR(3,8,18,4,1),RR(4.5,12,15,9,1),L(12,8,12,21),L(12,8,9.5,4,7,5,8,7.5,12,8),L(12,8,14.5,4,17,5,16,7.5,12,8)],
});
function poly(c,p,closed){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);if(closed)c.closePath();}
function cham(x,y,w,h,k){return [x+k,y,x+w-k,y,x+w,y+k,x+w,y+h-k,x+w-k,y+h,x+k,y+h,x,y+h-k,x,y+k];}
function oct(cx,cy,r){const p=[];for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;p.push(cx+r*Math.cos(a),cy+r*Math.sin(a));}return p;}
function hexPts(cx,cy,r){const p=[];for(let i=0;i<6;i++){const a=-Math.PI/2+i*Math.PI/3;p.push(cx+r*Math.cos(a),cy+r*Math.sin(a));}return p;}
function ngon(cx,cy,rx,ry,n,off){const p=[];for(let i=0;i<n;i++){const a=off+i*Math.PI*2/n;p.push(cx+rx*Math.cos(a),cy+ry*Math.sin(a));}return p;}
// o.nodes: dots at line ends (Orbit) · o.chamfer: clipped corners, octagon circles (Interface) · o.hex: hexagon circles, sharp corners (Lattice)
function glyph(c,name,x,y,size,o){
  c.save();c.translate(x-size/2,y-size/2);const k=size/24;c.scale(k,k);
  c.lineWidth=o.lw/k;c.strokeStyle=o.col;c.fillStyle=o.col;c.lineCap=o.cap||'round';c.lineJoin=o.join||'round';
  const node=(px,py)=>{c.beginPath();c.arc(px,py,o.nodes/k,0,7);c.fill();};
  const step=o.chamfer?45:o.hex?60:0;
  for(const q of G[name]){
    if(q.t==='l'){poly(c,q.p,false);c.stroke();if(o.nodes){node(q.p[0],q.p[1]);node(q.p[q.p.length-2],q.p[q.p.length-1]);}}
    else if(q.t==='pg'){poly(c,q.p,true);c.stroke();if(o.nodes)node(q.p[0],q.p[1]);}
    else if(q.t==='r'){if(o.chamfer)poly(c,cham(q.x,q.y,q.w,q.h,Math.min(3,q.w/3,q.h/3)),true);else{c.beginPath();c.roundRect(q.x,q.y,q.w,q.h,o.hex?0:q.r);}c.stroke();}
    else if(q.t==='c'){if(o.chamfer)poly(c,oct(q.cx,q.cy,q.r),true);else if(o.hex)poly(c,hexPts(q.cx,q.cy,q.r),true);else{c.beginPath();c.arc(q.cx,q.cy,q.r,0,7);}c.stroke();}
    else if(q.t==='e'){if(o.chamfer)poly(c,ngon(q.cx,q.cy,q.rx,q.ry,8,Math.PI/8),true);else if(o.hex)poly(c,ngon(q.cx,q.cy,q.rx,q.ry,6,-Math.PI/2),true);else{c.beginPath();c.ellipse(q.cx,q.cy,q.rx,q.ry,0,0,7);}c.stroke();}
    else if(q.t==='a'){if(step){const n=Math.max(1,Math.round(Math.abs(q.a1-q.a0)/step));poly(c,arcPts(q.cx,q.cy,q.r,q.a0,q.a1,n),false);}else{c.beginPath();c.arc(q.cx,q.cy,q.r,q.a0*Math.PI/180,q.a1*Math.PI/180);}c.stroke();
      if(o.nodes){const p=arcPts(q.cx,q.cy,q.r,q.a0,q.a1,1);node(p[0],p[1]);node(p[2],p[3]);}}
    else if(q.t==='f')c.fillRect(q.x,q.y,q.w,q.h);
  }
  c.restore();
}
// the same shapes snapped to a pixel grid, for the retro looks
const pixCache={};
function pixmap(name,n,lw){const key=name+n+lw;if(pixCache[key])return pixCache[key];
  const cv=document.createElement('canvas');cv.width=cv.height=n;const x=cv.getContext('2d');
  glyph(x,name,n/2,n/2,n,{lw,col:'#000',cap:'square',join:'miter'});
  const d=x.getImageData(0,0,n,n).data,m=[];for(let i=0;i<n*n;i++)m.push(d[i*4+3]>120?1:0);return pixCache[key]=m;}
function pixel(c,name,cx,cy,size,n,col,lw){const m=pixmap(name,n,lw||1.2),s=size/n,x0=cx-size/2,y0=cy-size/2;c.fillStyle=col;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(m[j*n+i])c.fillRect(x0+i*s,y0+j*s,s+.35,s+.35);}
const BLOCK={'0':['01110','10001','10011','10101','11001','10001','01110'],'1':['00100','01100','00100','00100','00100','00100','01110'],
 '4':['00010','00110','01010','10010','11111','00010','00010'],'9':['01110','10001','10001','01111','00001','00010','01100'],':':['0','0','1','0','1','0','0']};
function blockText(c,s,x,y,cell,col){c.fillStyle=col;let cx=x;for(const ch of s){const g=BLOCK[ch];g.forEach((row,j)=>[...row].forEach((b,i)=>{if(b==='1')c.fillRect(cx+i*cell,y+j*cell,cell+.3,cell+.3);}));cx+=(g[0].length+1)*cell;}return cx-x;}

// ---------------------------------------------------------------- small helpers
function txt(c,s,x,y,font,col,align,ls){c.font=font;c.fillStyle=col;c.textAlign=align||'left';c.textBaseline='alphabetic';c.letterSpacing=(ls||0)+'px';c.fillText(s,x,y);c.letterSpacing='0px';}
function line(c,x1,y1,x2,y2,col,lw){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function scribble(c,x,y,w,h,col,seed){const R=rng(seed);c.save();c.strokeStyle=col;c.lineWidth=.7;
  for(let yy=y+14;yy<y+h-8;yy+=8){if(R()<.14)continue;const len=(w-16)*(.4+R()*.6);c.beginPath();
    for(let t=0;t<=len;t+=2){const px=x+8+t,py=yy+Math.sin(t*.9+R()*.4)*1.2;t?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();}c.restore();}
function ctrl(c,kind,x,y,col,lw){c.save();c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';
  if(kind==='gear'){c.beginPath();c.arc(x,y,4.5,0,7);c.stroke();for(let k=0;k<8;k++){const a=k*Math.PI/4;line(c,x+Math.cos(a)*6.6,y+Math.sin(a)*6.6,x+Math.cos(a)*9,y+Math.sin(a)*9,col,lw);}}
  if(kind==='refresh'){c.beginPath();c.arc(x,y,7,-Math.PI*.35,Math.PI*1.45);c.stroke();const a=-Math.PI*.35,ex=x+Math.cos(a)*7,ey=y+Math.sin(a)*7;poly(c,[ex-4.5,ey-2.5,ex,ey,ex-3,ey+4],false);c.stroke();}
  if(kind==='chev'){poly(c,[x-6,y-3,x,y+3,x+6,y-3],false);c.stroke();}
  c.restore();}
// where the recent pages sit: five on the Manta, three larger on the Nomad
function recentSlots(n,y,h5){if(n===5)return RECENT.map((r,i)=>({r,i,x:22+i*114,y,w:96,h:h5}));
  const h=h5+22,w=Math.round(h*.75);return RECENT.slice(0,3).map((r,i)=>({r,i,x:100+i*200-w/2,y,w,h}));}
function monthGrid(c,x,y,w,h,o){const cw=w/7,rh=(h-o.headH)/6;
  DAYS.forEach((d,i)=>txt(c,d,x+cw*i+cw/2,y+o.headH-6,o.headFont,o.dim,'center',o.ls||0));
  monthCells().forEach(({d,row,col})=>{const cx=x+cw*col+cw/2,cy=y+o.headH+rh*row+rh/2;
    if(d===24&&o.today)o.today(c,cx,cy,Math.min(cw,rh));
    txt(c,String(d),cx,cy+o.dy,o.dayFont,d===24&&o.todayCol?o.todayCol:(col>=5?(o.weekend||o.col):o.col),'center');});}

