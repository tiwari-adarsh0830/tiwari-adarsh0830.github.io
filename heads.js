/* The 144 attention heads of GPT-2 small, and a view of them as a field of bars that can be turned.
   One row per head, layer 0 head 0 first: rank under [attention, logit attribution, attribution patching, switching the head off], then its role.
   Ranks are from per_head_scores.csv in the where-explanations-disagree repo. */
const HEADS=[[31,65,112,114,""],[129,73,34,26,"Duplicate token"],[55,113,139,136,""],[136,137,46,102,""],[109,108,40,56,""],[98,129,29,41,""],[32,41,26,34,""],[88,126,86,128,""],[92,140,69,76,""],[44,70,73,62,""],[48,34,43,19,""],[36,64,134,126,""],[101,144,44,54,""],[61,100,135,142,""],[40,42,117,117,""],[53,88,123,98,""],[35,93,101,112,""],[78,138,84,141,""],[60,109,79,82,""],[39,86,60,100,""],[47,55,105,116,""],[50,94,128,137,""],[33,51,125,120,""],[121,123,113,99,""],[79,46,143,132,""],[52,99,76,75,""],[137,95,131,35,"Previous token"],[106,97,144,131,""],[130,127,64,85,""],[124,84,78,84,""],[71,130,39,42,""],[54,69,74,67,""],[138,38,130,138,""],[111,72,100,88,""],[51,44,47,53,""],[67,101,71,64,""],[125,58,13,8,"Duplicate token"],[117,141,68,72,""],[139,135,77,93,""],[140,74,52,61,""],[102,66,41,39,""],[62,75,82,95,""],[107,62,54,40,""],[141,119,115,66,""],[142,80,96,96,""],[126,79,102,110,""],[112,82,30,36,""],[131,52,124,121,""],[143,61,63,68,""],[118,107,85,94,""],[64,102,106,113,""],[103,98,27,21,""],[93,87,56,50,""],[127,89,140,143,""],[94,92,48,47,""],[105,45,129,32,""],[91,81,99,86,""],[99,124,91,90,""],[97,115,141,139,""],[144,47,33,12,"Previous token"],[108,91,70,111,""],[132,96,89,129,""],[96,103,103,83,""],[72,57,83,79,""],[116,85,61,69,""],[73,114,10,3,"Induction"],[133,111,37,31,""],[128,134,138,140,""],[82,104,92,20,""],[70,76,24,15,""],[83,36,21,30,""],[95,53,95,135,""],[75,25,16,17,""],[104,112,28,33,""],[59,59,67,60,""],[63,83,118,104,""],[58,117,137,103,""],[74,48,122,74,""],[80,131,17,25,""],[81,142,55,51,""],[123,71,94,119,""],[89,120,8,7,"Induction"],[85,139,65,63,""],[119,136,62,80,""],[134,78,80,77,""],[90,110,23,22,""],[115,121,142,144,""],[69,13,9,9,"S-inhibition"],[113,132,88,89,""],[77,28,36,43,""],[49,60,133,105,""],[76,106,42,46,""],[114,49,45,52,""],[57,11,5,6,"S-inhibition"],[86,90,107,108,""],[43,63,57,70,""],[84,37,119,122,""],[87,143,127,124,""],[28,26,35,44,""],[15,30,108,92,""],[120,54,97,106,""],[65,43,75,59,""],[42,19,1,2,"S-inhibition"],[135,122,72,71,""],[45,24,50,57,""],[56,50,109,109,""],[23,10,4,5,"S-inhibition"],[29,27,110,130,""],[9,12,59,73,"Backup name mover"],[38,77,90,101,""],[13,17,66,81,""],[110,33,20,24,""],[18,29,22,28,""],[34,23,31,38,""],[4,3,11,10,"Name mover"],[25,16,14,13,"Backup name mover"],[10,21,114,65,""],[2,1,7,14,"Name mover"],[122,118,132,133,""],[26,35,120,127,""],[5,5,6,11,"Name mover"],[6,9,19,23,"Backup name mover"],[11,14,38,45,"Backup name mover"],[12,39,126,125,""],[27,128,98,107,""],[100,133,136,134,""],[8,7,15,18,"Backup name mover"],[1,2,2,1,"Negative name mover"],[46,125,93,97,""],[41,31,49,48,""],[7,6,18,27,"Backup name mover"],[21,40,116,118,""],[24,56,53,55,""],[17,116,87,78,""],[19,8,12,16,"Backup name mover"],[68,22,51,49,""],[22,105,81,87,""],[20,32,111,123,""],[16,15,25,29,""],[30,68,121,115,""],[66,18,58,58,""],[14,67,32,37,"Backup name mover"],[3,4,3,4,"Negative name mover"],[37,20,104,91,""]];

/* heads3d(canvas, onPick) draws the bars on a plain 2D canvas with its own projection, so there is no library to load.
   It returns { method(k), mark(on) }. Height and colour both come from the rank under method k. */
function heads3d(canvas,onPick){
 const ctx=canvas.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,night=matchMedia('(prefers-color-scheme:dark)');
 const HMAX=4,HALF=.39,YAW=-.62,tall=k=>Math.pow(1-(k-1)/143,3);
 const cur=HEADS.map(h=>tall(h[0])),from=cur.slice(),to=cur.slice();
 let W=0,H=0,yaw=YAW,pitch=.64,mark=false,hot=-1,drag=null,touched=false,over=false,seen=false,dirty=true,tween=0,phase=0,then=0,raf=0,hit=[];
 const rgb=(c,f)=>'rgb('+c.map(v=>Math.round(v*f)).join(',')+')';
 function size(){const r=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;W=r.width;H=r.height;canvas.width=W*d;canvas.height=H*d;ctx.setTransform(d,0,0,d,0,0);dirty=true;kick()}
 function draw(){
  const dk=night.matches,cold=dk?[31,61,83]:[211,224,230],heat=[255,111,72],ink=dk?'#eef3f6':'#0f2537',soft=dk?'#a9bbc8':'#4c6070';
  const S=Math.min(W/17.5,H/13.8),cx=W/2,cy=H*.63,sy=Math.sin(yaw),cw=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const P=(x,y,z)=>[cx+S*(x*cw-z*sy),cy+S*((x*sy+z*cw)*sp-y*cp)];
  const quad=(a,b,c,d,fill,line)=>{ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.lineTo(c[0],c[1]);ctx.lineTo(d[0],d[1]);ctx.closePath();if(fill){ctx.fillStyle=ctx.strokeStyle=fill;ctx.lineWidth=.7;ctx.fill();ctx.stroke()}if(line){ctx.strokeStyle=line[0];ctx.lineWidth=line[1];ctx.stroke()}};
  ctx.clearRect(0,0,W,H);
  quad(P(-6.2,0,-6.2),P(6.2,0,-6.2),P(6.2,0,6.2),P(-6.2,0,6.2),dk?'#0e2233':'#dde7ec');
  /* labels go down before the bars, so bars in front of them cover them */
  ctx.font='600 12px Figtree,system-ui,sans-serif';ctx.fillStyle=soft;ctx.textBaseline='middle';
  for(const [txt,p] of [['Layer 0',P(-6.9,0,5.5)],['Layer 11',P(-6.9,0,-5.5)],['Head 11',P(5.5,0,7)]]){
   const w=ctx.measureText(txt).width,left=p[0]<cx;ctx.textAlign='left';ctx.fillText(txt,Math.min(W-w-2,Math.max(2,left?p[0]-w:p[0])),Math.min(H-8,p[1]+6))}
  /* far bars first. Layer 11 sits at the back, because that is where the tall bars are */
  const order=HEADS.map((h,i)=>i).sort((p,q)=>((p%12-5.5)*sy+(5.5-(p/12|0))*cw)-((q%12-5.5)*sy+(5.5-(q/12|0))*cw));
  const ex=sy>0?1:-1,ez=cw>0?1:-1;hit=[];
  for(const i of order){
   const x=i%12-5.5,z=5.5-(i/12|0),t=cur[i],h=HMAX*t+.06,c=cold.map((v,j)=>v+(heat[j]-v)*t),best=mark&&HEADS[i][3]<=10;
   const fx=x+ex*HALF,fz=z+ez*HALF;
   const A=P(fx,0,z-HALF),B=P(fx,0,z+HALF),C=P(fx,h,z+HALF),D=P(fx,h,z-HALF),E=P(x-HALF,0,fz),G=P(x+HALF,0,fz),I=P(x+HALF,h,fz),J=P(x-HALF,h,fz);
   const top=[P(x-HALF,h,z-HALF),P(x+HALF,h,z-HALF),P(x+HALF,h,z+HALF),P(x-HALF,h,z+HALF)];
   quad(A,B,C,D,rgb(c,.7+.12*ex*cw));quad(E,G,I,J,rgb(c,.7-.12*ez*sy));
   quad(top[0],top[1],top[2],top[3],best?'#ffd98a':rgb(c,1),i===hot?[ink,2]:best?[ink,1.2]:null);
   if(best){ /* an outline up to the height this head gets when it is switched off */
    const g=HMAX*tall(HEADS[i][3])+.06;
    if(g>h+.08){const t2=[P(x-HALF,g,z-HALF),P(x+HALF,g,z-HALF),P(x+HALF,g,z+HALF),P(x-HALF,g,z+HALF)];
     ctx.strokeStyle=ink;ctx.lineWidth=1.1;ctx.beginPath();for(let k=0;k<4;k++){ctx.moveTo(top[k][0],top[k][1]);ctx.lineTo(t2[k][0],t2[k][1])}ctx.stroke();
     quad(t2[0],t2[1],t2[2],t2[3],'rgba(255,217,138,.35)',[ink,1.1])}
   }
   hit.push([i,top,[A,B,C,D],[E,G,I,J]]);
  }
  dirty=false;
 }
 function frame(now){
  raf=0;let more=false;const dt=then?Math.min(60,now-then):16;then=now;
  if(tween){const u=Math.min(1,(now-tween)/600),e=1-Math.pow(1-u,3);for(let i=0;i<144;i++)cur[i]=from[i]+(to[i]-from[i])*e;if(u<1)more=true;else tween=0;dirty=true}
  /* until someone takes hold of it, it rocks slowly so it reads as 3D */
  if(!touched&&!over&&!calm&&seen){phase+=dt;yaw=YAW+.17*Math.sin(phase/2600);dirty=true;more=true}
  if(dirty&&W)draw();
  if(more)kick();else then=0;
 }
 function kick(){if(!raf)raf=requestAnimationFrame(frame)}
 const inside=(q,x,y)=>{let s=false;for(let i=0,j=3;i<4;j=i++)if((q[i][1]>y)!==(q[j][1]>y)&&x<(q[j][0]-q[i][0])*(y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])s=!s;return s};
 function pick(e){
  const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let f=-1;
  for(let k=hit.length-1;k>=0&&f<0;k--)if(inside(hit[k][1],x,y)||inside(hit[k][2],x,y)||inside(hit[k][3],x,y))f=hit[k][0];
  if(f!==hot){hot=f;dirty=true;kick();if(f>=0&&onPick)onPick(f)}
 }
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,yaw,pitch,far:false};touched=true;try{canvas.setPointerCapture(e.pointerId)}catch{}});
 canvas.addEventListener('pointermove',e=>{
  if(!drag){pick(e);return}
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>4)drag.far=true;
  yaw=drag.yaw+dx*.01;pitch=Math.min(1.15,Math.max(.32,drag.pitch+dy*.006));dirty=true;kick()});
 canvas.addEventListener('pointerup',e=>{if(drag&&!drag.far)pick(e);drag=null});
 canvas.addEventListener('pointercancel',()=>{drag=null});
 canvas.addEventListener('pointerenter',()=>{over=true});
 canvas.addEventListener('pointerleave',()=>{over=false;if(!drag&&hot>=0){hot=-1;dirty=true}kick()});
 canvas.addEventListener('keydown',e=>{const k={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,-.08],ArrowDown:[0,.08]}[e.key];if(!k)return;e.preventDefault();touched=true;yaw+=k[0];pitch=Math.min(1.15,Math.max(.32,pitch+k[1]));dirty=true;kick()});
 new ResizeObserver(size).observe(canvas);
 new IntersectionObserver(e=>{seen=e[0].isIntersecting;kick()}).observe(canvas);
 night.addEventListener('change',()=>{dirty=true;kick()});
 size();
 return{
  method(k){for(let i=0;i<144;i++){from[i]=cur[i];to[i]=tall(HEADS[i][k])}if(calm){for(let i=0;i<144;i++)cur[i]=to[i];tween=0}else tween=performance.now();dirty=true;kick()},
  mark(on){mark=on;dirty=true;kick()}
 };
}
