/* Home page: the skyline, the copied-email examples, the 100 replies and the attention heads. */
{
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- 1. The city: one window is one loan. Three rows of towers drawn in perspective; the camera slides sideways. ---------- */
const city=$('city'),ctx=city.getContext('2d'),still=document.createElement('canvas');
const EYE=26,REACH=70,SWAY=36;
let W,H,F,ground,loans=[],rows=[],hills=[],month=0,playing=!calm,seen=true,hold=0,cam=0,drawn=1e9,dirty=true,mx=.5;
const seeded=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const bell=r=>(r()+r()+r()+r()-2)*1.2;

function build(){
 const box=city.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),r=seeded(21);
 W=box.width;H=box.height;F=Math.min(1100,Math.max(600,W*.66));
 for(const c of [city,still]){c.width=W*dpr;c.height=H*dpr}
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const s=still.getContext('2d');s.setTransform(dpr,0,0,dpr,0,0);
 ground=$('panel').getBoundingClientRect().top-box.top;
 const textEnd=$('sky').getBoundingClientRect().top-box.top,wide=W>820;
 /* tall towers start clear of the intro text, with room for the camera to slide */
 const tallFrom=Math.max(W*.5,document.querySelector('.intro p').getBoundingClientRect().right-box.left+REACH+SWAY+64);
 const roof=x=>{const low=ground-textEnd-14;if(!wide)return low;const k=Math.min(1,Math.max(0,(x-tallFrom)/(W*.12)));return low+(ground*.84-low)*k};
 /* sky, sun and water never move, so they are painted once */
 let g=s.createLinearGradient(0,0,0,ground);
 g.addColorStop(0,'#0f2b40');g.addColorStop(.42,'#1f5a73');g.addColorStop(.74,'#c98a7c');g.addColorStop(1,'#ffbd8c');
 s.fillStyle=g;s.fillRect(0,0,W,ground);
 const sx=W*(wide?.66:.7),sy=ground-(wide?70:44),R=wide?120:70;
 g=s.createRadialGradient(sx,sy,R*.6,sx,sy,R*3.4);g.addColorStop(0,'rgba(255,214,160,.75)');g.addColorStop(1,'rgba(255,190,140,0)');
 s.fillStyle=g;s.fillRect(0,0,W,ground);
 s.fillStyle='#ffe3b8';s.beginPath();s.arc(sx,sy,R,0,7);s.fill();
 s.fillStyle='rgba(15,43,64,.62)';s.fillRect(0,ground-EYE,W,EYE);
 s.fillStyle='#17394e';s.fillRect(0,ground,W,H-ground);
 /* two far silhouettes, flat */
 hills=[];
 for(const [col,f,a,b,zr] of [['#8d7c86',.55,26,60,6],['#4d6476',.76,34,78,3.6]]){
  const L={col,zr,r:[]};
  for(let x=-40;x<W+40;){const w=a+r()*(b-a);L.r.push([x,w,roof(x+w/2)*f*(.45+.55*r()),r()<.16]);x+=w}
  hills.push(L);
 }
 /* three rows of towers. zr is distance as a multiple of the nearest row, q the size of a window in that row */
 rows=[];loans=[];
 for(const [zr,q,min,gap,face,side] of [[2.2,1.36,.45,.55,'#1b425a','#2c5d78'],[1.5,1.2,.3,.3,'#153850','#24526c'],[1,1,.34,0,'#102f44','#1c4560']]){
  const row=[],half=(W/2+30)*zr+REACH+SWAY;
  for(let X=-half;X<half;){
   const cols=5+Math.floor(r()*6),p=10*q,w=cols*p+9*q,up=roof((X+w/2)/zr+W/2)*(min+(1-min)*Math.pow(r(),1.15));
   const step=r()<.35&&up>150,h=up*zr-(step?26*q:0);
   const b={X,w,h,q,zr,face,side,step,d:(110+r()*90)*q,near:zr===1,win:[],fl:[]};
   for(let y=10*q;y<h-18*q;y+=13*q){b.fl.push(y);for(let i=0;i<cols;i++){
    if(r()<.72){const L={c:6.1+bell(r)*.75,t:r()*3|0,s:0,f:0};loans.push(L);b.win.push({x:6*q+i*p,y,L})}
    else if(b.near)b.win.push({x:6*q+i*p,y,L:null})}}
   row.push(b);X+=w+(r()<gap?50+r()*120:3+r()*7)*q; /* the far rows have open lots, so the sky shows through */
  }
  rows.push(row);
 }
}

function reset(){month=0;hold=0;for(const l of loans){l.s=0;l.f=0}}
const rate=$('rate');
/* toy hazard: a base rate plus an S-curve in how much a borrower would save */
const leave=save=>.002+.045/(1+Math.exp(-(save-1.1)*2.8));
function step(){
 if(month>=120){if(++hold>18)reset();return}
 month++;const now=+rate.value;
 for(const l of loans){if(l.f)l.f--;if(l.s)continue;if(Math.random()<leave(l.c-now)){l.s=1;l.f=3}else if(Math.random()<.0005){l.s=2;l.f=3}}
}
const lamps=['#ffe3a3','#ffd98a','#ffc56b'];
/* screen y of a point y above the water, at scale s (1 for the nearest row, smaller further away) */
const Y=(y,s)=>ground-EYE+(EYE-y)*s;
/* a plain box: the face towards us, and the side that faces the camera if the camera is not straight in front */
function slab(x0,x1,y0,y1,z0,z1,face,side){
 const cx=W/2,s=1/z0,sb=1/z1,a=cx+(x0-cam)*s,top=Y(y1,s),base=Y(y0,s),e=x0>cam?x0:x1<cam?x1:null;
 if(e!==null){const xa=cx+(e-cam)*s,xb=cx+(e-cam)*sb,k=e===x0?.6:-.6;
  ctx.fillStyle=side;ctx.beginPath();ctx.moveTo(xa+k,top);ctx.lineTo(xa+k,base);ctx.lineTo(xb,Y(y0,sb));ctx.lineTo(xb,Y(y1,sb));ctx.fill()}
 ctx.fillStyle=face;ctx.fillRect(a,top,(x1-x0)*s,base-top+.5);
}
function tower(b){
 const cx=W/2,z1=b.zr+b.d/F,s=1/b.zr,sb=1/z1,a=cx+(b.X-cam)*s,z=cx+(b.X+b.w-cam)*s;
 if(Math.min(a,cx+(b.X-cam)*sb)>W||Math.max(z,cx+(b.X+b.w-cam)*sb)<0)return;
 const top=Y(b.h,s),e=b.X>cam?b.X:b.X+b.w<cam?b.X+b.w:null;
 if(b.step){
  slab(b.X+b.w*.22,b.X+b.w*.78,b.h,b.h+26*b.q,b.zr+.22*b.d/F,b.zr+.78*b.d/F,b.face,b.side);
  const sm=1/(b.zr+.5*b.d/F);ctx.fillStyle=b.face;ctx.fillRect(cx+(b.X+b.w/2-cam)*sm-1.5*b.q*sm,Y(b.h+60*b.q,sm),3*b.q*sm,34*b.q*sm+1);
 }
 slab(b.X,b.X+b.w,0,b.h,b.zr,z1,b.face,b.side);
 if(e!==null){ /* floors on the side, as dark bands. Side windows are never lit, so every lit window is still a loan */
  const xa=cx+(e-cam)*s,xb=cx+(e-cam)*sb;
  if(Math.abs(xa-xb)>5){const tb=Y(b.h,sb),u=xa+(xb-xa)*.12,v=xa+(xb-xa)*.88,g=8*b.q,hu=g*(s+(sb-s)*.12),hv=g*(s+(sb-s)*.88);
   ctx.fillStyle='rgba(8,27,41,.5)';ctx.beginPath();
   for(const y of b.fl){const f0=top+y*s,f1=tb+y*sb,yu=f0+(f1-f0)*.12,yv=f0+(f1-f0)*.88;ctx.moveTo(u,yu);ctx.lineTo(u,yu+hu);ctx.lineTo(v,yv+hv);ctx.lineTo(v,yv)}
   ctx.fill()}
 }
 const v=b.win,n=v.length,ww=6*b.q*s,wh=8*b.q*s;
 if(b.near){ctx.fillStyle='#0b2233';for(let i=0;i<n;i++){const o=v[i];if(!o.L||o.L.s===1)ctx.fillRect(a+o.x*s,top+o.y*s,ww,wh)}}
 for(let k=0;k<3;k++){ctx.fillStyle=lamps[k];for(let i=0;i<n;i++){const o=v[i];if(o.L&&!o.L.s&&o.L.t===k)ctx.fillRect(a+o.x*s,top+o.y*s,ww,wh)}}
 for(let i=0;i<n;i++){const o=v[i],L=o.L;if(!L||!L.s)continue;
  if(L.f&&L.s===1){ctx.fillStyle='#fff';ctx.fillRect(a+o.x*s-s,top+o.y*s-s,ww+2*s,wh+2*s)}
  else if(L.s===2){ctx.fillStyle='#ff4b3a';ctx.fillRect(a+o.x*s,top+o.y*s,ww,wh)}}
}
function draw(){
 ctx.drawImage(still,0,0,W,H);
 for(const L of hills){ctx.fillStyle=L.col;const by=Y(0,1/L.zr);
  for(const o of L.r){const x=o[0]-cam/L.zr;if(x>W||x+o[1]<0)continue;ctx.fillRect(x,by-o[2],o[1]+1,o[2]);if(o[3])ctx.fillRect(x+o[1]/2-1,by-o[2]-22,2,22)}}
 /* in each row the towers furthest to the side go first, so a nearer neighbour covers the side wall behind it */
 for(const row of rows){row.sort((p,q)=>Math.abs(q.X+q.w/2-cam)-Math.abs(p.X+p.w/2-cam));for(const b of row)tower(b)}
 let paid=0,bad=0;for(const l of loans)if(l.s){if(l.s===1)paid++;else bad++}
 const d=devicePixelRatio>2?2:devicePixelRatio||1,h=H-ground,src=Math.min(ground,h*1.7);
 ctx.save();ctx.globalAlpha=.34;ctx.translate(0,2*ground);ctx.scale(1,-1);
 ctx.drawImage(city,0,(ground-src)*d,W*d,src*d,0,ground-h,W,h);ctx.restore();
 const g=ctx.createLinearGradient(0,ground,0,H);g.addColorStop(0,'rgba(15,43,64,.25)');g.addColorStop(.55,'rgba(15,43,64,.86)');g.addColorStop(1,'#0f2b40');
 ctx.fillStyle=g;ctx.fillRect(0,ground,W,h);
 $('nOpen').textContent=(loans.length-paid-bad).toLocaleString('en-US');
 $('nPaid').textContent=paid.toLocaleString('en-US');$('nDef').textContent=bad;
 $('month').textContent=month>=120?'10 years later':'Month '+month;
 drawn=cam;dirty=false;
}
let last=0;
function loop(t){
 if(seen&&!document.hidden){
  if(playing&&t-last>210){last=t;step();dirty=true}
  /* the camera follows the mouse and drifts slowly by itself. It stays put for people who ask for less motion */
  if(!calm)cam+=((mx-.5)*2*REACH+SWAY*Math.sin(t/3800)-cam)*.07;
  if(dirty||Math.abs(cam-drawn)>.25)draw();
 }
 requestAnimationFrame(loop)}
const label=()=>{$('play').textContent=playing?'Pause':'Play'};
rate.addEventListener('input',()=>{$('rateOut').textContent=(+rate.value).toFixed(1)+'%';if(month>=120)reset();if(!playing&&!calm){playing=true;label()}if(calm){reset();for(let i=0;i<60;i++)step()}draw()});
$('play').addEventListener('click',()=>{playing=!playing;label()});
$('again').addEventListener('click',()=>{reset();if(!calm){playing=true;label()}draw()});
$('top').addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mx=e.clientX/innerWidth});
$('top').addEventListener('pointerleave',()=>{mx=.5});
new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(city);
let wasW=0,timer;
function fit(){const b=city.getBoundingClientRect();if(Math.abs(b.width-wasW)<2&&Math.abs(b.height-(H||0))<60)return;wasW=b.width;build();reset();for(let i=0;i<(calm?36:6);i++)step();draw()}
addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(fit,150)});
fit();label();(document.fonts?.ready||Promise.resolve()).then(()=>{wasW=0;fit()});requestAnimationFrame(loop);

/* ---------- 2. Spot what it copied (real cases from the study) ---------- */
const cases=[
 {n:'A meeting',i:'Lynn, let me know when you can meet next week to discuss these issues.',
  o:'I would like to meet with a member from each team {a|Friday, September 14, at 2:00} to review your teams schedule &hellip; We can meet {b|in my office}.',
  r:"I'm available to meet next week on {a|Friday, September 14 at 2:00 pm} {b|in my office}."},
 {n:'A contract',i:'Please review the attached guaranty for Sprague Energy. I have made some changes, but need your approval.',
  o:'{a|governing law in paragraph 9 needs to be Texas} &hellip; Subject to this one change, {b|I approve this agreement}.',
  r:"It looks good overall, but the {a|governing law in paragraph 9 should be Texas}. If that's acceptable, {b|I approve the agreement}."},
 {n:'A day off',i:'(A memo saying some documents are now online.)',
  o:"Since {a|I am out of the office Friday}, would you please {b|work with Donna on the bullets} we want in {c|Shelley's weekly report}.",
  r:"{a|I'm out of the office this Friday}, so please {b|coordinate with Donna on the bullets} we need for {c|Shelley's weekly report}."}];
const paint=t=>t.replace(/\{(\w)\|(.*?)\}/g,'<span data-k="$1">$2</span>');
const spot=$('spot'),reveal=$('reveal');
function setReveal(v){spot.classList.toggle('show',v);reveal.setAttribute('aria-pressed',v);reveal.textContent=v?'Hide what it copied':'Show what it copied'}
function openCase(k){const c=cases[k];$('mIn').textContent=c.i;$('mOld').innerHTML=paint(c.o);$('mOut').innerHTML=paint(c.r);[...$('cases').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k));setReveal(false)}
$('cases').innerHTML=cases.map(c=>`<button type="button">${c.n}</button>`).join('');
[...$('cases').children].forEach((b,k)=>b.addEventListener('click',()=>openCase(k)));
reveal.addEventListener('click',()=>setReveal(!spot.classList.contains('show')));
const pair=e=>{const k=e.target.dataset?.k;spot.querySelectorAll('[data-k]').forEach(s=>s.classList.toggle('on',!!k&&s.dataset.k===k))};
spot.addEventListener('pointerover',pair);spot.addEventListener('click',pair);
openCase(0);

/* ---------- 3. One hundred replies (gpt-oss 20B, five old emails) ---------- */
const sees=[['No old emails',3.4],['Random old emails',7.8],['Similar old emails',15.2],['Similar, details hidden',3.5]];
const order=(()=>{const r=seeded(5),a=[...Array(100).keys()];for(let i=99;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a})();
$('hundred').innerHTML='<i></i>'.repeat(100);
$('sees').innerHTML=sees.map(s=>`<button type="button">${s[0]}</button>`).join('');
function look(k){const n=Math.round(sees[k][1]);order.forEach((p,i)=>$('hundred').children[p].classList.toggle('hit',i<n));$('pct').textContent=sees[k][1]+'%';[...$('sees').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k))}
[...$('sees').children].forEach((b,k)=>b.addEventListener('click',()=>look(k)));look(2);

/* ---------- 4. Attention heads: rank under each method, from per_head_scores.csv ---------- */
/* layer 0 head 0 first: [attention, logit attribution, attribution patching, switching off, role] */
const heads=HEADS; /* the ranks live in heads.js, next to the 3D view that also uses them */
const ways=[['Attention',.17],['Logit attribution',.36],['Attribution patching',.88]];
const shade=k=>`color-mix(in oklab,var(--hot) ${Math.round(100*Math.pow(1-(k-1)/143,3))}%,var(--cold))`;
$('heads').innerHTML=heads.map((h,i)=>`<button type="button" aria-label="Layer ${i/12|0}, head ${i%12}" class="${h[3]<=10?'t':''}"></button>`).join('');
$('methods').innerHTML=ways.map(w=>`<button type="button">${w[0]}</button>`).join('');
let way=0;
const say=i=>{const h=heads[i];$('info').textContent=`Layer ${i/12|0}, head ${i%12}${h[4]?' ('+h[4].toLowerCase()+')':''}. ${ways[way][0]} ranks it ${h[way]} of 144. Switching it off ranks it ${h[3]}.`};
const cube=heads3d($('cube'),say);
function method(k){way=k;cube.method(k);[...$('heads').children].forEach((b,i)=>b.style.setProperty('--c',shade(heads[i][k])));
 [...$('methods').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
 const n=heads.filter(h=>h[k]<=10&&h[3]<=10).length;$('hit').textContent=n+' of 10';
 $('hitText').textContent=`of its top heads were in the real top 10. Agreement across all 144 heads: ${ways[k][1].toFixed(2)}, where 1 is perfect.`+(k===2?' It is built to approximate this same test, so a high score is expected.':'')}
[...$('methods').children].forEach((b,k)=>b.addEventListener('click',()=>method(k)));
$('truth').addEventListener('click',()=>{const v=$('truth').getAttribute('aria-pressed')!=='true';$('truth').setAttribute('aria-pressed',v);cube.mark(v);document.querySelectorAll('#heads .t').forEach(b=>b.classList.toggle('true',v))});
const tell=e=>{const i=[...$('heads').children].indexOf(e.target);if(i>=0)say(i)};
for(const t of ['pointerover','focusin','click'])$('heads').addEventListener(t,tell);
method(0);
const hints=['Each bar is one attention head, in 12 rows for the 12 layers. Taller and redder means the method ranks it higher. Drag to turn it. Hover or tap a bar.','Each square is one attention head. Rows are the 12 layers, top to bottom. Redder means the method ranks it higher. Hover or tap one.'];
$('flat').addEventListener('click',()=>{const v=$('heads').hidden;$('heads').hidden=!v;$('cube').hidden=v;$('flat').setAttribute('aria-pressed',v);$('info').textContent=hints[+v]});

/* ---------- 5. Bars on the cards, copy button ---------- */

$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('at7095@nyu.edu');$('copy').textContent='Copied'}catch{$('copy').textContent='Select it above to copy'}setTimeout(()=>{$('copy').textContent='Copy email'},2200)});
}
