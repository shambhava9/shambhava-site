/* =====================================================================
   BEHAVIOUR FOR SHAMBHAVA.NET
   Reads your words from content.js and posts.js and runs the animations.
   You don't need to edit this file.
   ===================================================================== */
(function(){
const R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement,$=id=>document.getElementById(id);
const fontsReady=document.fonts?document.fonts.ready:Promise.resolve();

/* ---------- content: filled in from content.js and posts.js ---------- */
if(typeof SITE==='undefined'){
  document.body.insertAdjacentHTML('beforeend','<div class="cfgerr">content.js has a typo, so the page can’t load its text. It’s usually a missing comma or quote near the last thing you edited.</div>');
  return;
}
if(typeof POSTS==='undefined')document.body.insertAdjacentHTML('beforeend','<div class="cfgerr">posts.js has a typo, so the journal is empty for now. It’s usually a missing comma, quote or backtick near the last post you edited.</div>');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inline=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,a,u)=>`<a href="${u}">${a}</a>`).replace(/\n\s*\n/g,'<span class="pgap"></span>').replace(/\n/g,'<br>');
/* coming-soon mode and hidden sections (content.js: comingSoon, hidden) */
let PREVIEW=location.hash==='#preview';
try{if(PREVIEW)sessionStorage.setItem('preview','1');PREVIEW=PREVIEW||sessionStorage.getItem('preview')==='1'}catch(_){}
const SOON=!!SITE.comingSoon&&!PREVIEW;
const HIDE=SOON?['work','research','cv','life','photos','chess','design','journal','hello']:(SITE.hidden||[]).map(x=>String(x).toLowerCase().trim()).map(x=>x==='contact'?'hello':x);
HIDE.forEach(id=>{document.getElementById(id)?.setAttribute('hidden','');document.querySelectorAll(`.nav a[href="#${id}"],a.paper[href="#${id}"]`).forEach(a=>a.remove())});
if(SOON){
  const n=SITE.comingSoonNote||{},go=document.querySelector('.hero .go');
  if(go)go.innerHTML=`<div class="paper p-pro soon"><span class="tape"></span><span class="lab">${esc(n.label||'Coming soon')}</span><b>${esc(n.title||'')}</b><small>${esc(n.small||'')}</small></div>`;
}
if(SITE.comingSoon&&PREVIEW)document.body.insertAdjacentHTML('beforeend','<div class="pvbadge">Preview mode: visitors only see the front page</div>');
const get=path=>path.split('.').reduce((o,k)=>o==null?o:o[k],SITE);
document.querySelectorAll('[data-c]').forEach(el=>{const v=get(el.dataset.c);if(v!=null)el.innerHTML=inline(v)});
document.querySelectorAll('[data-img]').forEach(el=>{const v=get(el.dataset.img);if(v)el.dataset.src=v});
{const sp=SITE.name.spelled||(SITE.name.full||'').split(' ')[0];$('vicT').innerHTML=esc(sp).replace(/\(([^)]*)\)/g,'<span class="silent" title="silent">$1</span>')}
const link=(l,cls)=>`<a class="${cls}" href="${esc(l.url)}"><span>${esc(l.label)}</span></a>`;
$('workLinks').innerHTML=(SITE.work.links||[]).map(l=>link(l,'pbtn')).join('');
$('cvBtn').href=SITE.cv.file||'files/cv.pdf';
$('pubs').innerHTML=(SITE.research.publications||[]).map(p=>`<div class="pub"><p class="t">${esc(p.title)}</p><p>${esc(p.authors).replace(esc(SITE.name.full),'<strong>$&</strong>')}</p><p>${esc(p.venue)}</p>${(p.links||[]).length?`<div class="pbtns" style="margin-top:16px">${p.links.map(l=>link(l,'pbtn')).join('')}</div>`:''}</div>`).join('');
$('interests').innerHTML=(SITE.research.interests||[]).map(x=>`<div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join('');
const li=a=>(a||[]).map(([w,b,d])=>`<li><span class="when">${esc(w)}</span><div><b>${esc(b)}</b>${d?`<span class="d">${esc(d)}</span>`:''}</div></li>`).join('');
$('edu').innerHTML=li(SITE.cv.education);$('exp').innerHTML=li(SITE.cv.experience);$('lead').innerHTML=li(SITE.cv.leadership);$('lang').innerHTML=li(SITE.cv.languages);
const key=l=>`<a class="key" href="${esc(l.url)}"><span class="big">${esc(l.label)}</span><span class="to">${esc(l.value)}</span></a>`;
$('contactWork').innerHTML=(SITE.contact.work||[]).map(key).join('');
$('contactPersonal').innerHTML=(SITE.contact.personal||[]).map(key).join('');

/* journal posts: tiny markdown (paragraphs, **bold**, *italic*, [links](url), ## headings, > quotes, ![pictures](images/x.jpg)) */
const BLOG=(typeof POSTS!=='undefined'&&!HIDE.includes('journal')?POSTS:[]).filter(p=>p&&p.slug&&p.title&&!p.draft).map(p=>({tags:[],summary:'',cover:'',...p,body:String(p.body||'')})).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
const fmtD=(d,short)=>{const[y,m,day]=String(d||'').split('-').map(Number);if(!y)return '';const o={month:short?'short':'long',year:'numeric'};if(day&&!short)o.day='numeric';return new Date(y,(m||1)-1,day||1).toLocaleDateString('en-US',o)};
const mins=p=>Math.max(1,Math.round(p.body.split(/\s+/).length/200));
const md=src=>src.trim().split(/\n\s*\n/).map(block=>{
  const t=block.trim(),img=t.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
  if(img)return `<figure><img src="${esc(img[2])}" alt="${esc(img[1])}" loading="lazy">${img[1]?`<figcaption>${esc(img[1])}</figcaption>`:''}</figure>`;
  if(t.startsWith('## '))return `<h2>${inline(t.slice(3))}</h2>`;
  if(t.startsWith('>'))return `<blockquote>${t.split('\n').map(l=>inline(l.replace(/^>\s?/,''))).join('<br>')}</blockquote>`;
  return `<p>${t.split('\n').map(inline).join('<br>')}</p>`;
}).join('');
$('posts').innerHTML=BLOG.slice(0,SITE.journal.postsOnFrontPage||3).map(p=>`<li><a href="#post-${esc(p.slug)}"><time>${fmtD(p.date,1)}</time><div><b>${esc(p.title)}</b><p>${esc(p.summary)}</p></div></a></li>`).join('');

/* research chart */
const fun=SITE.research.chart.steps||[];
$('funnel').innerHTML=fun.map(([l,v],k)=>`<div class="bar${k===fun.length-1?' hl':''}"><span class="lab">${esc(l)}</span><span class="val">${Number(v).toLocaleString('en-US')}</span><div class="track"><div class="fill" style="--w:${(v/fun[0][1]*100).toFixed(1)}%"></div></div></div>`).join('');
let tg='';for(let i=0;i<32;i++){const r=Math.floor(i/8),c=i%8;tg+=`<i class="${(r+c)%2?'':'w'}" style="--d:${r+c}"></i>`}$('tg').innerHTML=tg;

/* photos: a missing or misspelled file quietly falls back to the animated placeholder */
document.querySelectorAll('.ph[data-src]').forEach(p=>{if(!p.dataset.src)return;const im=new Image();im.alt=p.querySelector('.cap')?.textContent||'';im.onload=()=>{p.appendChild(im);p.querySelector('.cap')?.remove()};im.src=p.dataset.src});

/* ---------- menu cursor (professional lists) ---------- */
document.querySelectorAll('.menu').forEach(m=>{
  const c=document.createElement('i');c.className='cur';c.setAttribute('aria-hidden','true');m.appendChild(c);
  m.addEventListener('pointerover',e=>{const l=e.target.closest('li');if(!l)return;const w=l.querySelector('.when');c.style.top=(w.offsetTop+w.offsetHeight/2-6.5)+'px';c.style.opacity=1});
  m.addEventListener('pointerleave',()=>{c.style.opacity=0});
});

/* ---------- personal titles: letters jump on hover; Life flips through typefaces ---------- */
const LOKI=['"DotGothic16"','"Rampart One"','"Reggae One"','"Yusei Magic"','"Monoton"','"Shippori Mincho"','"Bungee Shade"','"Kaisei Decol"','Georgia,serif','"Courier New",monospace','"Zen Kaku Gothic New"'];
function loki(t){
  if(t.dataset.run)return;t.dataset.run=1;
  const sp=[...t.querySelectorAll('span')],t0=performance.now();
  sp.forEach((s,i)=>{
    const stop=t0+500+i*190;
    const f=()=>{if(performance.now()>=stop){s.style.fontFamily='';if(i===sp.length-1)delete t.dataset.run;return}s.style.fontFamily=LOKI[Math.floor(Math.random()*LOKI.length)];setTimeout(f,80)};
    f();
  });
}
document.querySelectorAll('.title').forEach(t=>{
  const txt=t.textContent;t.setAttribute('aria-label',txt);
  t.innerHTML=[...txt].map(ch=>ch===' '?' ':`<span aria-hidden="true">${ch}</span>`).join('');
  if(R)return;
  if(t.hasAttribute('data-noj'))return;
  if(t.hasAttribute('data-loki')){t.addEventListener('pointerenter',()=>loki(t));t.addEventListener('click',()=>loki(t));
    const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();setTimeout(()=>loki(t),450)}},{threshold:.9});io.observe(t);return}
  t.querySelectorAll('span').forEach(s=>{s.addEventListener('pointerenter',()=>{s.classList.remove('j');void s.offsetWidth;s.classList.add('j')});s.addEventListener('animationend',()=>s.classList.remove('j'))});
});

/* ---------- signature: pen strokes in order (S, the word, the underline); hover replays it ---------- */
const strokes=[...document.querySelectorAll('.sig .st')],plan=[[620,0],[1700,140],[480,120]];
let sigRaf=0;
function signIt(){
  cancelAnimationFrame(sigRaf);
  if(R){strokes.forEach(p=>{p.style.strokeDashoffset=0;p.style.opacity=1});return}
  strokes.forEach(p=>{p.style.strokeDashoffset=1;p.style.opacity=0});
  let t=performance.now()+200;
  const sched=plan.map(([d,lift])=>{t+=lift;const s0=t;t+=d;return[s0,d]});
  const pen=u=>u<.5?2*u*u:1-((-2*u+2)**2)/2;
  const f=now=>{
    let busy=false;
    strokes.forEach((p,i)=>{const[s0,d]=sched[i],u=Math.min(1,Math.max(0,(now-s0)/d));p.style.opacity=u>0?1:0;p.style.strokeDashoffset=(1-(i===1?.15*u+.85*pen(u):pen(u))).toFixed(4);if(u<1)busy=true});
    if(busy)sigRaf=requestAnimationFrame(f);
  };
  sigRaf=requestAnimationFrame(f);
}
$('sigwrap').addEventListener('pointerenter',signIt);
setTimeout(signIt,250);

/* ---------- dithered two-ink backgrounds ---------- */
const BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const hex=h=>{h=h.trim();return h.length===7?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):[255,255,255]};
const S=[...document.querySelectorAll('.scene:not([hidden])')];let bgs=[];
function dither(c1,c2,deg,seed){
  const w=Math.max(80,Math.ceil(innerWidth/3)),h=Math.max(80,Math.ceil(innerHeight/3));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const ctx=cv.getContext('2d'),img=ctx.createImageData(w,h),d=img.data;
  let s=seed;const rnd=()=>(s=s*16807%2147483647)/2147483647;
  const gx=7,grid=[];for(let i=0;i<(gx+2)*(Math.ceil(gx*h/w)+3);i++)grid.push(rnd());
  const sm=t=>t*t*(3-2*t),G=(a,b)=>grid[b*(gx+2)+a];
  const noise=(x,y)=>{const fx=x/w*gx,fy=y/w*gx,ix=Math.floor(fx),iy=Math.floor(fy),tx=sm(fx-ix),ty=sm(fy-iy);const a=G(ix,iy)+(G(ix+1,iy)-G(ix,iy))*tx,b=G(ix,iy+1)+(G(ix+1,iy+1)-G(ix,iy+1))*tx;return a+(b-a)*ty};
  const ca=Math.cos(deg*Math.PI/180),sa=Math.sin(deg*Math.PI/180),span=Math.abs(w*ca)+Math.abs(h*sa),A=hex(c1),B=hex(c2);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const v=(.5+((x-w/2)*ca+(y-h/2)*sa)/span)*.85+(noise(x,y)-.5)*.6;
    const C=v>(BAY[(y%4)*4+(x%4)]+.5)/16?B:A,o=(y*w+x)*4;d[o]=C[0];d[o+1]=C[1];d[o+2]=C[2];d[o+3]=255;
  }
  ctx.putImageData(img,0,0);return cv.toDataURL();
}
const GRID='linear-gradient(rgba(27,27,58,.06) 1px,transparent 1px) 0 0/120px 120px,linear-gradient(90deg,rgba(27,27,58,.06) 1px,transparent 1px) 0 0/120px 120px,linear-gradient(rgba(27,27,58,.025) 1px,transparent 1px) 0 0/24px 24px,linear-gradient(90deg,rgba(27,27,58,.025) 1px,transparent 1px) 0 0/24px 24px';
const bgFor=i=>(S[i].dataset.over==='grid'?GRID+',':'')+`url(${bgs[i]}) 0 0/100% 100%`;
const makeBgs=()=>{bgs=S.map((sc,k)=>{const st=getComputedStyle(sc);return dither(st.getPropertyValue('--c1'),st.getPropertyValue('--c2'),+sc.dataset.dir||0,9973*(k+1))})};

/* ---------- scene wipes: background first, then text ---------- */
const BG=$('bg'),navLinks=[...document.querySelectorAll('.nav nav a')];let cur=-1;
const pts=c=>c>=1?[[1,c-1],[1,1],[c-1,1]]:[[c,0],[1,0],[1,1],[0,1],[0,c]];
const clip=(c,up)=>{let p=pts(up?2-c:c);if(up)p=p.map(([x,y])=>[1-x,1-y]);return'polygon('+p.map(([x,y])=>(x*100).toFixed(2)+'% '+(y*100).toFixed(2)+'%').join(',')+')'};
const ease=t=>t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
function go(i,instant){
  if(i===cur)return;const up=i<cur;cur=i;
  const s=S[i],ink=getComputedStyle(s).getPropertyValue('--sink').trim();
  S.forEach((x,k)=>{if(k!==i)x.classList.remove('in')});
  navLinks.forEach(a=>a.dataset.k===s.dataset.k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  const L=document.createElement('div');L.className='layer';L.style.background=bgFor(i);BG.appendChild(L);
  const show=()=>{s.classList.add('in');if(s.id==='life')startDlg()};
  const done=()=>{L.style.clipPath='none';while(L.previousElementSibling)L.previousElementSibling.remove()};
  if(instant||R){done();root.style.setProperty('--nav',ink);show();return}
  const t0=performance.now(),D=900;let navSet=false,shown=false;
  L.style.clipPath=clip(up?0:2,up);
  const f=now=>{
    const t=Math.min(1,(now-t0)/D),e=ease(t);L.style.clipPath=clip(up?2*e:2-2*e,up);
    if(!navSet&&t>.45){navSet=true;root.style.setProperty('--nav',ink)}
    if(!shown&&t>.55){shown=true;if(cur===i)show()}
    if(t<1)requestAnimationFrame(f);else done();
  };
  requestAnimationFrame(f);
}
const pick=()=>{const y=innerHeight*.55;let i=0;S.forEach((s,k)=>{if(s.getBoundingClientRect().top<=y)i=k});return i};

/* ---------- dialogue box ---------- */
const lines=(SITE.life.dialogue||[]).length?SITE.life.dialogue:[''];
let li_=0,typing=null,dlgStarted=false;const dT=$('dlgText'),dN=$('dlgNext');dT.textContent=lines[0];
function typeLine(){
  const txt=lines[li_];clearInterval(typing);
  if(R){dT.textContent=txt;return}
  let n=0;dT.textContent='';
  typing=setInterval(()=>{n++;dT.textContent=txt.slice(0,n);if(n>=txt.length){clearInterval(typing);typing=null}},24);
}
function startDlg(){if(dlgStarted)return;dlgStarted=true;typeLine()}
dN.addEventListener('click',()=>{
  if(typing){clearInterval(typing);typing=null;dT.textContent=lines[li_];return}
  li_=(li_+1)%lines.length;dN.firstChild.textContent=li_===lines.length-1?'Again ':'Next ';typeLine();
});

/* ---------- inventory ---------- */
const items=(SITE.life.hobbies||[]).map(h=>{const off=h.link&&HIDE.includes(String(h.link).replace('#',''));return[h.symbol,h.name,h.text,off?'':h.link||'',off?'':h.linkText||'']});
let sel=0;const slots=$('slots'),desc=$('desc');
function drawInv(){
  slots.innerHTML=items.map(([g,n],k)=>`<button type="button" class="slot${k===sel?' sel':''}" role="option" aria-selected="${k===sel}" aria-label="${esc(n)}" data-k="${k}"><span class="g" aria-hidden="true">${esc(g)}</span></button>`).join('');
  const[,n,d,h,l]=items[sel];
  desc.innerHTML=`<h3>${esc(n)}</h3><p>${esc(d)}</p>${h?`<a href="${esc(h)}">${esc(l)}</a>`:''}`;
}
slots.addEventListener('click',e=>{const b=e.target.closest('.slot');if(!b)return;sel=+b.dataset.k;drawInv();slots.querySelector('.sel').focus()});
slots.addEventListener('keydown',e=>{const m={ArrowRight:1,ArrowLeft:-1,ArrowDown:3,ArrowUp:-3}[e.key];if(!m)return;e.preventDefault();sel=(sel+m+items.length)%items.length;drawInv();slots.querySelector('.sel').focus()});
drawInv();

/* ---------- chess: a knight you can drag (or click a dot) ---------- */
const board=$('board'),piece=$('piece'),bwrap=board.parentElement,KM=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],FILES='abcdefgh';
const START={c:6,r:7};let kp={...START},moves=0,seen=new Set([START.r*8+START.c]);
const legal=(r,c)=>KM.some(([dc,dr])=>kp.c+dc===c&&kp.r+dr===r);
function drawBoard(){
  let h='';
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){
    const can=legal(r,c);
    h+=`<button type="button" class="${(r+c)%2?'k':''}${seen.has(r*8+c)?' v':''}${can?' can':''}" data-r="${r}" data-c="${c}" ${can?`aria-label="Move knight to ${FILES[c]}${8-r}"`:'tabindex="-1" aria-hidden="true"'}></button>`;
  }
  board.innerHTML=h;piece.style.left=kp.c*12.5+'%';piece.style.top=kp.r*12.5+'%';
}
function moveTo(r,c){
  kp={r,c};moves++;seen.add(r*8+c);drawBoard();
  piece.classList.remove('hop');void piece.offsetWidth;piece.classList.add('hop');
  $('moves').textContent=seen.size===64?`Knight’s tour complete in ${moves} moves.`:`${moves} ${moves===1?'move':'moves'}. ${seen.size} of 64 squares visited.`;
}
board.addEventListener('click',e=>{const b=e.target.closest('button.can');if(b)moveTo(+b.dataset.r,+b.dataset.c)});
let drag=null;
piece.addEventListener('pointerdown',e=>{
  e.preventDefault();piece.setPointerCapture(e.pointerId);
  const r=bwrap.getBoundingClientRect();drag={r,x0:e.clientX,y0:e.clientY};piece.classList.add('drag');
});
piece.addEventListener('pointermove',e=>{
  if(!drag)return;const{r}=drag,sq=r.width/8;
  piece.style.left=(e.clientX-r.left-sq/2)+'px';piece.style.top=(e.clientY-r.top-sq/2)+'px';
});
const drop=e=>{
  if(!drag)return;const{r}=drag;drag=null;piece.classList.remove('drag');
  const c=Math.floor((e.clientX-r.left)/(r.width/8)),rr=Math.floor((e.clientY-r.top)/(r.height/8));
  if(c>=0&&c<8&&rr>=0&&rr<8&&legal(rr,c))moveTo(rr,c);else{piece.style.left=kp.c*12.5+'%';piece.style.top=kp.r*12.5+'%'}
};
piece.addEventListener('pointerup',drop);piece.addEventListener('pointercancel',drop);
$('breset').addEventListener('click',()=>{kp={...START};moves=0;seen=new Set([START.r*8+START.c]);drawBoard();$('moves').textContent='Pick up the knight. It moves in an L. Can you visit every square?'});
drawBoard();

/* ---------- the name as a jigsaw: pull a piece out, throw it, snap it back ---------- */
const hero=S[0],play=$('play'),tip=$('tip'),resetB=$('reset'),WORD=String(SITE.name.puzzle||'NAME').toUpperCase().replace(/[^A-Z]/g,'').slice(0,12)||'NAME',M=window.Matter;
const LOOSE=Math.max(0,WORD.length-2);
const P=[...WORD].map((ch,i)=>{
  const gh=document.createElement('div');gh.className='gh';gh.innerHTML='<svg><path/></svg>';play.appendChild(gh);
  return{i,ch,gh,state:'seated',x:0,y:0,a:0,home:{x:0,y:0},body:null,sb:null,con:null};
});
P.forEach(p=>{const el=document.createElement('div');el.className='pz';el.innerHTML=`<div class="pi"><svg><path class="sh"/><path class="fg"/></svg><span>${p.ch}</span></div>`;play.appendChild(el);p.el=el;p.inner=el.firstChild});
let hold=null,solved=false,celebrated=false,geo={w:0,h:0,m:0},engine=null,grabP=null,lastAct=performance.now(),tips=0,tipT=0,heroVis=true,raf=0,tweens=[],chk=0;
let POP=64;const KN=[[.05,.41,.03,.33,.11,.33],[.19,.33,.20,.43,.20,.50],[.20,.57,.19,.67,.11,.67],[.03,.67,.05,.59,0,.59]];
const f1=v=>v.toFixed(1);
function piecePath(w,h,L,Rt){
  let d=`M0,0L${f1(w)},0`;
  d+=Rt?`L${f1(w)},${f1(.41*h)}`+KN.map(q=>`C${f1(w+Rt*q[0]*h)},${f1(q[1]*h)} ${f1(w+Rt*q[2]*h)},${f1(q[3]*h)} ${f1(w+Rt*q[4]*h)},${f1(q[5]*h)}`).join(''):'';
  d+=`L${f1(w)},${f1(h)}L0,${f1(h)}`;
  d+=L?`L0,${f1(.59*h)}`+KN.map(q=>`C${f1(-L*q[0]*h)},${f1(h-q[1]*h)} ${f1(-L*q[2]*h)},${f1(h-q[3]*h)} ${f1(-L*q[4]*h)},${f1(h-q[5]*h)}`).join(''):'';
  return d+'Z';
}
const easeO=u=>1-(1-u)**3,back=u=>{const c=1.70158;return 1+(c+1)*(u-1)**3+c*(u-1)**2};
const norm=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a};
const cls=(el,c)=>{el.classList.remove(c);void el.offsetWidth;el.classList.add(c)};
P.forEach(p=>p.inner.addEventListener('animationend',()=>p.inner.classList.remove('pop','click','jig')));
function build(){
  hero.style.minHeight='';const W=hero.clientWidth;let H=hero.clientHeight;
  const all=P.map((_,i)=>i),half=Math.floor(P.length/2),rows=[all],maxN=Math.max(...rows.map(r=>r.length));
  // the puzzle sits on the same column as the text above it: same left and right edges
  const ib=hero.querySelector('.intro'),cs=getComputedStyle(ib),hr0=hero.getBoundingClientRect(),ir=ib.getBoundingClientRect();
  const colL=ir.left-hr0.left+parseFloat(cs.paddingLeft),colW=ib.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  // the puzzle sits a fixed gap under the notes, never lower than the bottom of the screen
  // the loose piece starts tilted and raised about 0.6 of a piece above the row, so leave room for it
  // under the notes; on short screens shrink the pieces rather than let it touch the notes
  const top0=ir.bottom-hr0.top;let avail=H-58-top0;
  let h=Math.min(colW/(maxN*1.12),H*.15,112);
  if(avail<h*1.6+20){
    // phones: let the front page grow taller so the puzzle sits under the notes, never behind them
    if(W<640){hero.style.minHeight=Math.ceil(top0+h*1.6+20+58)+'px';H=hero.clientHeight}
    else h=Math.max(40,(avail-20)/1.6)}
  const w=h*1.12,m=h*.21,gap=Math.max(h*.6+20,Math.min(80,H*.08)),floor=Math.min(H-58,top0+gap+h);geo={w,h,m};
  const hintEl=$('reset')?.parentElement;if(hintEl){hintEl.style.top=f1(floor+10)+'px';hintEl.style.bottom='auto'}POP=Math.min(64,Math.max(34,h*1.1));
  rows.forEach((row,ri)=>{
    const fb=rows.length-1-ri,y=floor-h/2-fb*(h+16),x0=colL;
    row.forEach((i,k)=>{
      const Rt=k<row.length-1?(k%2?-1:1):0,L=k>0?-((k-1)%2?-1:1):0,p=P[i];
      p.home={x:x0+k*w+w/2,y};const d=piecePath(w,h,L,Rt),vb=`${f1(-m)} 0 ${f1(w+2*m)} ${f1(h)}`;
      [p.el,p.gh].forEach(e=>{e.style.width=f1(w+2*m)+'px';e.style.height=f1(h)+'px';const sv=e.querySelector('svg');sv.setAttribute('viewBox',vb);sv.querySelectorAll('path').forEach(q=>q.setAttribute('d',d))});
      p.el.querySelector('.sh').setAttribute('transform',`translate(${f1(h*.045)} ${f1(h*.06)})`);
      p.el.querySelector('span').style.cssText=`left:${f1(m)}px;width:${f1(w)}px;font-size:${f1(h*.5)}px`;
      p.gh.style.transform=`translate(${f1(p.home.x-w/2-m)}px,${f1(p.home.y-h/2)}px)`;
      p.state='seated';p.x=p.home.x;p.y=p.home.y;p.a=0;p.body=null;p.con=null;p.gh.classList.remove('on','near');p.el.classList.remove('free','held');
    });
  });
  tweens=[];grabP=null;
  if(M){
    const{Engine,Bodies,Composite}=M;
    engine=engine||Engine.create();engine.gravity.y=0;Composite.clear(engine.world,false);
    const wall=(x,y,ww,hh)=>Bodies.rectangle(x,y,ww,hh,{isStatic:true});
    Composite.add(engine.world,[wall(W/2,floor+60,W*3,120),wall(-60,H/2,120,H*3),wall(W+60,H/2,120,H*3),wall(W/2,-60,W*3,120)]);
    P.forEach(p=>{p.sb=Bodies.rectangle(p.home.x,p.home.y,w,h,{isStatic:true});Composite.add(engine.world,p.sb)});
  }
  if(!solved){const L=P[LOOSE];L.state='free';L.loose=true;L.x=L.home.x+w*.2;L.y=L.home.y-h*.4;L.a=.24;L.el.classList.add('free');L.gh.classList.add('on');if(M)M.Composite.remove(engine.world,L.sb)}
  render();
}
function render(){P.forEach(p=>{p.el.style.transform=`translate(${f1(p.x-geo.w/2-geo.m)}px,${f1(p.y-geo.h/2)}px) rotate(${p.a.toFixed(3)}rad)`})}
const local=e=>{const r=hero.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
function burst(x,y){
  if(R)return;
  for(let k=0;k<7;k++){const s=document.createElement('i'),a=Math.random()*Math.PI*2,d=geo.h*(.35+Math.random()*.4);s.className='spark';
    s.style.cssText=`--x:${f1(x-4)}px;--y:${f1(y-4)}px;--dx:${f1(Math.cos(a)*d)}px;--dy:${f1(Math.sin(a)*d)}px;background:${['#1B1B3A','#FF48B0','#0078BF'][k%3]}`;
    s.addEventListener('animationend',()=>s.remove());play.appendChild(s)}
}
function showTip(p,force){
  if(tips>=4&&!force)return;tips++;
  tip.textContent=p.state==='seated'?'Pull me out':'Put me back';
  tip.style.left=f1(p.x)+'px';tip.style.top=f1(p.y-geo.h/2-12)+'px';tip.classList.add('on');
  clearTimeout(tipT);tipT=setTimeout(()=>tip.classList.remove('on'),1500);
}
function makeBody(p){
  const{Bodies,Body,Composite}=M;
  p.body=Bodies.rectangle(p.x,p.y,geo.w*.96,geo.h*.96,{restitution:.45,friction:.3,frictionAir:.075,density:.002,chamfer:{radius:geo.h*.08}});
  Body.setAngle(p.body,p.a);Composite.add(engine.world,p.body);
}
function attach(p,q){
  if(M){if(!p.body)makeBody(p);p.con=M.Constraint.create({pointA:q,bodyB:p.body,pointB:{x:q.x-p.x,y:q.y-p.y},stiffness:.22,damping:.12,length:0});M.Composite.add(engine.world,p.con)}
  else{grabP.ox=q.x-p.x;grabP.oy=q.y-p.y}
}
function detach(p){if(p.con){M.Composite.remove(engine.world,p.con);p.con=null}}
function dropBody(p){if(p.body){M.Composite.remove(engine.world,p.body);p.body=null}}
function pop(p,q){
  p.state='free';p.el.classList.add('free');p.gh.classList.add('on');
  if(M)M.Composite.remove(engine.world,p.sb);
  cls(p.inner,'pop');burst(p.home.x,p.home.y);attach(p,q);
}
function seat(p,byUser){
  p.state='seated';p.loose=false;p.x=p.home.x;p.y=p.home.y;p.a=0;p.el.classList.remove('free');p.gh.classList.remove('on','near');
  if(M)M.Composite.add(engine.world,p.sb);cls(p.inner,'click');
  if(P.every(q=>q.state==='seated')){solved=true;if(byUser||!celebrated){celebrated=true;celebrate(byUser)}}
}
const vic=$('vic'),scrim=$('scrim');document.body.append(scrim,vic);
function celebrate(byUser){
  P.forEach((q,k)=>setTimeout(()=>{cls(q.inner,'jig');burst(q.home.x,q.home.y-geo.h*.3)},140+k*70));
  if(byUser)setTimeout(()=>{$('scrim').classList.add('on');vic.hidden=false;cls(vic,'on');const r=vic.getBoundingClientRect(),h=hero.getBoundingClientRect();if(r.bottom>0&&r.top<h.bottom)for(let k=0;k<3;k++)setTimeout(()=>burst(r.left-h.left+r.width*(.2+.3*k),r.top-h.top+10),k*90);vic.focus({preventScroll:true})},140+P.length*70);
}
const hideVic=()=>{vic.hidden=true;$('scrim').classList.remove('on')};
$('vicX').addEventListener('click',hideVic);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!vic.hidden)hideVic()});
scrim.addEventListener('click',hideVic);
function tweenTo(p,d,delay,arc,done){
  const fx=p.x,fy=p.y,fa=norm(p.a),t0=performance.now()+delay;
  tweens.push({p,t0,d:R?1:d,step:u=>{const e=arc?easeO(u):back(u);p.x=fx+(p.home.x-fx)*e;p.y=fy+(p.home.y-fy)*e-(arc?Math.sin(Math.PI*u)*geo.h*1.3:0);p.a=fa*(1-e)},done});
}
function snap(p,delay=0,arc=false,byUser=false){
  detach(p);dropBody(p);p.state='snapping';
  tweenTo(p,arc?700:320,delay,arc,()=>{seat(p,byUser);burst(p.home.x,p.home.y)});
}
function returnAll(onlyMoved){let k=0;P.forEach(p=>{if(p.state==='free'&&!(grabP&&grabP.p===p)&&(!onlyMoved||p.moved))snap(p,(k++)*110,true)})}
resetB.addEventListener('click',()=>returnAll(false));
function loop(now){
  if(engine){
    M.Engine.update(engine,1000/60);
    P.forEach(p=>{if(!p.body)return;const v=p.body.velocity,s=Math.hypot(v.x,v.y);if(s>34)M.Body.setVelocity(p.body,{x:v.x*34/s,y:v.y*34/s});p.x=p.body.position.x;p.y=p.body.position.y;p.a=p.body.angle});
  }
  tweens=tweens.filter(t=>{const u=Math.min(1,Math.max(0,(now-t.t0)/t.d));t.step(u);if(u>=1){t.done&&t.done();return false}return true});
  if(!grabP&&!tweens.length&&now-lastAct>15000&&P.some(p=>p.state==='free'&&p.moved))returnAll(true);
  if(now-chk>300){chk=now;resetB.classList.toggle('on',P.some(p=>p.state==='free'&&p.moved))}
  render();raf=heroVis?requestAnimationFrame(loop):0;
}
P.forEach(p=>{
  const el=p.el;
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!grabP&&p.state!=='snapping')showTip(p)});
  const startGrab=(id,cx,cy)=>{
    try{el.setPointerCapture(id)}catch(_){}
    lastAct=performance.now();tip.classList.remove('on');
    p.moved=true;p.loose=false;const q=local({clientX:cx,clientY:cy});grabP={p,sx:q.x,sy:q.y,lx:q.x,ly:q.y,lt:performance.now(),vx:0,vy:0};el.classList.add('held');
    if(p.state==='seated')p.state='pulling';else attach(p,q);
  };
  el.addEventListener('pointerdown',e=>{
    if(p.state==='snapping'||grabP)return;
    if(e.pointerType==='touch'){
      const id=e.pointerId,cx=e.clientX,cy=e.clientY;
      hold={p,x:cx,y:cy,timer:setTimeout(()=>{hold=null;cls(p.inner,'jig');navigator.vibrate?.(8);startGrab(id,cx,cy)},220)};
      return;
    }
    e.preventDefault();startGrab(e.pointerId,e.clientX,e.clientY);
  });
  el.addEventListener('touchmove',e=>{if(grabP&&grabP.p===p)e.preventDefault()},{passive:false});
  el.addEventListener('pointermove',e=>{if(hold&&hold.p===p&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>10){clearTimeout(hold.timer);hold=null}});
  el.addEventListener('pointermove',e=>{
    if(!grabP||grabP.p!==p)return;
    const q=local(e),now=performance.now(),dt=Math.max(8,now-grabP.lt);lastAct=now;
    grabP.vx=(q.x-grabP.lx)/dt*16;grabP.vy=(q.y-grabP.ly)/dt*16;grabP.lx=q.x;grabP.ly=q.y;grabP.lt=now;
    if(p.state==='pulling'){
      const dx=q.x-grabP.sx,dy=q.y-grabP.sy,dist=Math.hypot(dx,dy);
      if(dist<POP){const k=.18+.14*dist/POP;p.x=p.home.x+dx*k;p.y=p.home.y+dy*k;p.a=dx*.0014}
      else pop(p,q);
    }else if(p.state==='free'){
      if(p.con)p.con.pointA=q;else{p.x=q.x-grabP.ox;p.y=q.y-grabP.oy}
      p.gh.classList.toggle('near',Math.hypot(p.x-p.home.x,p.y-p.home.y)<Math.max(geo.h*.55,22));
    }
  });
  const up=()=>{
    if(hold&&hold.p===p){clearTimeout(hold.timer);hold=null}
    if(!grabP||grabP.p!==p)return;lastAct=performance.now();el.classList.remove('held');
    if(p.state==='pulling'){p.state='snapping';tweenTo(p,420,0,false,()=>{p.state='seated';p.x=p.home.x;p.y=p.home.y;p.a=0})}
    else if(p.state==='free'){
      detach(p);
      if(Math.hypot(p.x-p.home.x,p.y-p.home.y)<Math.max(geo.h*.55,22))snap(p,0,false,true);
      else{p.gh.classList.remove('near');if(p.body){const c=v=>Math.max(-34,Math.min(34,v));M.Body.setVelocity(p.body,{x:c(grabP.vx),y:c(grabP.vy)})}}
    }
    grabP=null;
  };
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
});
if(!R)setInterval(()=>{
  if(!heroVis||grabP||performance.now()-lastAct<2500)return;
  const loose=P.find(p=>p.loose),seated=P.filter(p=>p.state==='seated');if(loose&&Math.random()<.6)cls(loose.inner,'jig');else if(seated.length)cls(seated[Math.floor(Math.random()*seated.length)].inner,'jig');
},2600);
setTimeout(()=>{if(tips===0&&!grabP&&P[LOOSE].loose)showTip(P[LOOSE],true)},2800);
new IntersectionObserver(es=>{heroVis=es[0].isIntersecting;if(heroVis&&!raf)raf=requestAnimationFrame(loop)}).observe(hero);
let rw=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-rw)>40){rw=innerWidth;build()}});
build();fontsReady.then(build);

/* ---------- paper notes everywhere: taped on, moving in a light wind ---------- */
const papers=[...document.querySelectorAll('.paper')].map((el,k)=>({el,a:0,v:0,lift:0,hov:false,vis:false,ph:k*1.9,dx:0,dy:0,drag:false,down:null,sq:0,vx:0,hero:!!el.closest('.hero')}));
let mx=-999,my=-999,mvx=0,windOn=false;
addEventListener('pointermove',e=>{mvx=e.movementX||0;mx=e.clientX;my=e.clientY},{passive:true});
papers.forEach(p=>{p.el.addEventListener('pointerenter',()=>{p.hov=true;p.v+=(Math.random()<.5?-1:1)*.8});p.el.addEventListener('pointerleave',()=>{p.hov=false})});
function wind(){
  if(windOn||R)return;windOn=true;
  const f=now=>{
    const t=now/1000;
    papers.forEach(p=>{
      if(!p.vis)return;
      const gust=Math.sin(t*.8+p.ph)*1.1+Math.sin(t*2.1+p.ph*2)*.45+Math.sin(t*4.3+p.ph)*.15;
      if(p.drag){
        const target=Math.max(-26,Math.min(26,-p.vx*1.6+p.gx*.05));
        p.v=(p.v+(target-p.a)*.09)*.8;p.vx*=.85;
      }else{
        const r=p.el.getBoundingClientRect(),near=Math.hypot(mx-(r.left+r.width/2),my-(r.top+r.height/2))<r.width*1.1;
        p.v=(p.v+(gust*(p.hov?2.2:1)-p.a)*.018+(near?mvx*.02:0))*.93;
      }
      p.a=Math.max(-28,Math.min(28,p.a+p.v));p.lift+=(((p.drag?2.4:p.hov?1:0))-p.lift)*.14;p.sq*=.86;
      const sc=1+p.lift*.012-p.sq*.06;
      p.el.style.transform=`translate(${p.dx.toFixed(1)}px,${(p.dy-p.lift*7).toFixed(2)}px) rotate(${p.a.toFixed(2)}deg) skewX(${(p.v*.7).toFixed(2)}deg) scale(${sc.toFixed(3)})`;
    });
    mvx*=.85;
    if(papers.some(p=>p.vis))requestAnimationFrame(f);else windOn=false;
  };
  requestAnimationFrame(f);
}
const MOB=matchMedia('(max-width:600px)');
papers.filter(p=>p.hero||p.el.closest('.leftcol')).forEach(p=>{
  const el=p.el;
  el.insertAdjacentHTML('beforeend',`<span class="nhint" aria-hidden="true">${el.classList.contains('soon')?'Drag me around':'Click to open, drag to move'}</span>`);el.setAttribute('draggable','false');
  const grab=e=>{el.setPointerCapture?.(e.pointerId);const r=el.getBoundingClientRect();p.down={x:e.clientX,y:e.clientY,dx:p.dx,dy:p.dy,lx:e.clientX,lt:performance.now()};p.gx=e.clientX-(r.left+r.width/2);p.wasDrag=false};
  el.addEventListener('pointerdown',e=>{if(e.button)return;
    // touch: hold briefly to pick the note up, so a normal swipe still scrolls and a tap still opens it
    if(e.pointerType==='touch'){clearTimeout(p.hold);p.h0={x:e.clientX,y:e.clientY};
      p.hold=setTimeout(()=>{p.hold=0;grab(e);p.down.touch=true;p.drag=true;p.wasDrag=true;el.classList.add('peel');el.classList.remove('stuck');p.v+=2;navigator.vibrate?.(8);wind()},230);return}
    grab(e)});
  el.addEventListener('pointermove',e=>{if(p.hold&&Math.hypot(e.clientX-p.h0.x,e.clientY-p.h0.y)>8){clearTimeout(p.hold);p.hold=0}});
  el.addEventListener('touchmove',e=>{if(!p.down?.touch)return;e.preventDefault();const t=e.touches[0];if(t)moveTo(t)},{passive:false});
  el.addEventListener('touchend',()=>{if(p.down?.touch)end()});el.addEventListener('touchcancel',()=>{if(p.down?.touch)end()});
  el.addEventListener('contextmenu',e=>{if(p.drag||p.hold)e.preventDefault()});
  const moveTo=e=>{
    if(!p.down)return;const d=p.down,mvd=Math.hypot(e.clientX-d.x,e.clientY-d.y);
    if(!p.drag&&mvd>6){p.drag=true;p.wasDrag=true;el.classList.add('peel');el.classList.remove('stuck');p.v+=(e.clientX>d.x?-1:1)*1.5}
    if(!p.drag)return;
    const now=performance.now();p.vx=p.vx*.5+(e.clientX-d.lx)/Math.max(8,now-d.lt)*16*.5;d.lx=e.clientX;d.lt=now;
    const hr=(el.closest('.scene')||hero).getBoundingClientRect(),base=el.getBoundingClientRect(),bx=base.left-p.dx,by=base.top-p.dy+p.lift*7;
    p.dx=Math.max(hr.left+8-bx,Math.min(hr.right-8-base.width-bx,d.dx+e.clientX-d.x));
    p.dy=Math.max(hr.top+60-by,Math.min(hr.bottom-12-base.height-by,d.dy+e.clientY-d.y));
  };
  el.addEventListener('pointermove',e=>{if(!p.down?.touch)moveTo(e)});
  const end=()=>{clearTimeout(p.hold);p.hold=0;if(!p.down)return;p.down=null;if(p.drag){p.drag=false;el.classList.remove('peel');cls(el,'stuck');p.sq=1;p.v+=p.vx*-.25}};
  el.addEventListener('pointerup',e=>{if(!p.down?.touch)end()});el.addEventListener('pointercancel',e=>{if(!p.down?.touch)end();else{clearTimeout(p.hold);p.hold=0}});
  el.addEventListener('click',e=>{if(p.wasDrag){e.preventDefault();p.wasDrag=false}},true);
});
const pio=new IntersectionObserver(es=>{es.forEach(e=>{const p=papers.find(q=>q.el===e.target);if(p)p.vis=e.isIntersecting});if(papers.some(p=>p.vis))wind()});
papers.forEach(p=>pio.observe(p.el));

/* ---------- journal reader: a small blog inside the site ---------- */
const rd=$('reader'),rb=$('rbody');let rTag='All';
const pg=$('page'),pw=$('pwrap');let closing=0;
(function cut(){
  let ptsS=[],ptsP=[],n=48;
  for(let k=0;k<=n;k++){const x=(k/n*100).toFixed(2),y=(34.5+Math.sin(k*1.7)*1.6+((k*37)%5)-2).toFixed(1);ptsS.push(`${x}% ${y}px`);ptsP.push(`${x}% ${y}px`)}
  pw.style.setProperty('--cutS',`polygon(0 0,100% 0,${ptsS.reverse().join(',')})`);
  pw.style.setProperty('--cutP',`polygon(${ptsP.join(',')},100% 100%,0 100%)`);
})();
function bits(){
  const w=pw.clientWidth;
  for(let k=0;k<14;k++){const b=document.createElement('i');b.className='bit';b.style.cssText=`left:${(k/14*w+Math.random()*30).toFixed(0)}px;top:${(32+Math.random()*5).toFixed(0)}px;--dx:${(Math.random()*60-20).toFixed(0)}px;--dy:${(80+Math.random()*120).toFixed(0)}px;--r:${(Math.random()*360).toFixed(0)}deg;animation-delay:${(80+k*28)}ms`;b.addEventListener('animationend',()=>b.remove());pw.appendChild(b)}
}
function openR(render){
  clearTimeout(closing);rd.classList.remove('closing');pg.classList.remove('tearing');
  if(rd.hidden||!rd.classList.contains('open')){
    pw.classList.remove('rip');render();rd.hidden=false;root.style.overflow='hidden';requestAnimationFrame(()=>rd.classList.add('open'));rd.scrollTop=0;if(!R)cls(pg,'place');return;
  }
  if(R){render();rd.scrollTop=0;return}
  /* the next page is already underneath; tear the current one off the spiral */
  if(rd.scrollTop>20){rd.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>openR(render),Math.min(450,120+rd.scrollTop/6));return}
  const S=rd.scrollTop,old=pg.cloneNode(true);old.removeAttribute('id');old.querySelector('[id]')?.removeAttribute('id');
  old.classList.remove('place');old.classList.add('front');old.style.top=(-S)+'px';
  render();rd.scrollTop=0;pw.appendChild(old);pw.classList.add('rip');void old.offsetWidth;old.classList.add('tearing');bits();
  setTimeout(()=>old.remove(),820);
}
function closeR(){
  if(rd.hidden)return;
  if(!R&&rd.scrollTop>20){rd.scrollTo({top:0,behavior:'smooth'});setTimeout(closeR,Math.min(450,120+rd.scrollTop/6));return}
  root.style.overflow='';
  if(R){rd.classList.remove('open');rd.hidden=true;return}
  /* the site is underneath: fade the desk and tear the page away */
  rd.classList.add('closing');pw.classList.add('rip');pg.classList.add('tearing');bits();
  closing=setTimeout(()=>{rd.classList.remove('open');closing=setTimeout(()=>{rd.hidden=true;rd.classList.remove('closing');pg.classList.remove('tearing');pw.classList.remove('rip')},300)},900);
}
function rIndex(){
  const tags=['All',...new Set(BLOG.flatMap(p=>p.tags))],list=BLOG.filter(p=>rTag==='All'||p.tags.includes(rTag));
  rb.innerHTML=`<h1 class="rh">Journal</h1><p class="rdesc">${esc(SITE.journal.readerIntro||'')}</p><div class="chips">${tags.map(t=>`<button type="button" class="chip" aria-pressed="${t===rTag}" data-t="${esc(t)}">${esc(t)}</button>`).join('')}</div><div class="rlist">${list.map(p=>`<a href="#post-${esc(p.slug)}"><span class="rmeta">${fmtD(p.date)}, ${mins(p)} min read</span><b>${esc(p.title)}</b><span class="rsum">${esc(p.summary)}</span></a>`).join('')}</div>`;
}
function rPost(p){
  const i=BLOG.indexOf(p),older=BLOG[i+1],newer=BLOG[i-1];
  rb.innerHTML=`<span class="rmeta">${fmtD(p.date)}, ${mins(p)} min read</span><h1 class="rh">${esc(p.title)}</h1><div class="rtags">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${p.cover?`<div class="rcover"><img src="${esc(p.cover)}" alt=""></div>`:''}<div class="rtext">${md(p.body)}</div><nav class="rnav">${older?`<a href="#post-${esc(older.slug)}"><small>Older</small><b>${esc(older.title)}</b></a>`:'<span></span>'}${newer?`<a class="nx" href="#post-${esc(newer.slug)}"><small>Newer</small><b>${esc(newer.title)}</b></a>`:''}</nav>`;
}
rb.addEventListener('click',e=>{const c=e.target.closest('.chip');if(c){rTag=c.dataset.t;rIndex()}});
function route(){
  if(HIDE.includes('journal')){closeR();return}
  const h=location.hash;
  if(h==='#blog'){openR(rIndex);return}
  const p=BLOG.find(x=>'#post-'+x.slug===h);if(p){openR(()=>rPost(p));return}
  closeR();
}
addEventListener('hashchange',route);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!rd.hidden)location.hash='journal'});

/* ---------- say hi: a free-transform box (move, scale, rotate) ---------- */
const tf=$('tf'),tfc=$('tfc'),tfb=$('tfb'),tfi=$('tfi'),tfr=$('tfreset');
let T={tx:0,ty:0,sx:1,sy:1,r:0},W0=0,H0=0,op=null;
tfb.querySelectorAll('i').forEach(h=>{const[x,y]=h.dataset.h.split(',').map(Number);h.style.left=(x+1)*50+'%';h.style.top=(y+1)*50+'%';h.style.cursor=x&&y?(x===y?'nwse-resize':'nesw-resize'):x?'ew-resize':'ns-resize'});
tfb.querySelectorAll('u').forEach(h=>{const[x,y]=h.dataset.r.split(',').map(Number);h.style.left=`calc(${(x+1)*50}% + ${x*16}px)`;h.style.top=`calc(${(y+1)*50}% + ${y*16}px)`});
function applyT(){
  W0=tfc.offsetWidth;H0=tfc.offsetHeight;
  tfc.style.transform=`translate(${f1(T.tx)}px,${f1(T.ty)}px) rotate(${T.r.toFixed(4)}rad) scale(${T.sx.toFixed(3)},${T.sy.toFixed(3)})`;
  const w=W0*T.sx,h=H0*T.sy;
  Object.assign(tfb.style,{width:f1(w)+'px',height:f1(h)+'px',left:f1((W0-w)/2)+'px',top:f1((H0-h)/2)+'px',transform:`translate(${f1(T.tx)}px,${f1(T.ty)}px) rotate(${T.r.toFixed(4)}rad)`});
  tfr.classList.toggle('on',!!(Math.abs(T.tx)>1||Math.abs(T.ty)>1||Math.abs(T.sx-1)>.01||Math.abs(T.sy-1)>.01||Math.abs(T.r)>.01));
}
const tloc=e=>{const r=tf.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
const clampS=v=>Math.max(.35,Math.min(2.8,v));
const tps=new Map();
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
const two=()=>{const[a,b]=[...tps.values()];return{ang:Math.atan2(b.y-a.y,b.x-a.x),d:Math.hypot(b.x-a.x,b.y-a.y)||1,m:{x:(a.x+b.x)/2,y:(a.y+b.y)/2}}};
tfb.addEventListener('pointerdown',e=>{
  e.preventDefault();tfb.setPointerCapture(e.pointerId);tf.classList.remove('ease','tfhint');tps.set(e.pointerId,tloc(e));
  // two fingers: pinch to scale, twist to rotate, move both to drag
  if(tps.size===2){const g=two();op={mode:'pinch',T0:{...T},d0:g.d,m0:g.m,la:g.ang,acc:0};tf.classList.add('act');return}
  if(tps.size>2)return;
  const t=e.target,h=t.dataset.h,r=t.dataset.r,[hx,hy]=(h||'0,0').split(',').map(Number);
  op={mode:h?'scale':r!==undefined?'rot':'move',p0:tloc(e),T0:{...T},hx,hy};tf.classList.add('act');
});
tfb.addEventListener('pointermove',e=>{
  if(tps.has(e.pointerId))tps.set(e.pointerId,tloc(e));
  if(!op)return;
  if(op.mode==='pinch'){if(tps.size<2)return;const g=two();op.acc+=wrapA(g.ang-op.la);op.la=g.ang;const k=g.d/op.d0;
    T.sx=clampS(op.T0.sx*k);T.sy=clampS(op.T0.sy*k);T.r=op.T0.r+op.acc;T.tx=op.T0.tx+g.m.x-op.m0.x;T.ty=op.T0.ty+g.m.y-op.m0.y;
    applyT();tfi.textContent=`${Math.round(norm(T.r)*180/Math.PI)}°  ${Math.round(T.sx*100)}%`;tfi.style.transform=`translate(${f1(g.m.x+18)}px,${f1(g.m.y-48)}px)`;tfi.classList.add('on');return}
  const p=tloc(e),{p0,T0}=op,c={x:W0/2+T0.tx,y:H0/2+T0.ty};let info='';
  if(op.mode==='move'){T.tx=T0.tx+p.x-p0.x;T.ty=T0.ty+p.y-p0.y;info=`X ${Math.round(T.tx)}  Y ${Math.round(T.ty)}`}
  else if(op.mode==='scale'){
    const dx=p.x-c.x,dy=p.y-c.y,cs=Math.cos(-T0.r),sn=Math.sin(-T0.r),lx=Math.abs(dx*cs-dy*sn),ly=Math.abs(dx*sn+dy*cs);
    if(op.hx&&op.hy){const k=(lx/(W0/2)/T0.sx+ly/(H0/2)/T0.sy)/2;T.sx=clampS(T0.sx*k);T.sy=clampS(T0.sy*k)}
    else if(op.hx)T.sx=clampS(lx/(W0/2));else T.sy=clampS(ly/(H0/2));
    info=`W ${Math.round(T.sx*100)}%  H ${Math.round(T.sy*100)}%`;
  }else{
    let a=T0.r+Math.atan2(p.y-c.y,p.x-c.x)-Math.atan2(p0.y-c.y,p0.x-c.x);
    if(e.shiftKey)a=Math.round(a/(Math.PI/12))*(Math.PI/12);
    T.r=a;info=`${Math.round(norm(a)*180/Math.PI)}°`;
  }
  applyT();tfi.textContent=info;tfi.style.transform=`translate(${f1(p.x+18)}px,${f1(p.y+18)}px)`;tfi.classList.add('on');
});
const tUp=e=>{tps.delete(e.pointerId);
  if(op&&op.mode==='pinch'&&tps.size===1){op={mode:'move',p0:[...tps.values()][0],T0:{...T}};return}
  if(tps.size)return;op=null;tf.classList.remove('act');tfi.classList.remove('on')};
tfb.addEventListener('pointerup',tUp);tfb.addEventListener('pointercancel',tUp);
const tReset=()=>{tf.classList.add('ease');T={tx:0,ty:0,sx:1,sy:1,r:0};applyT();setTimeout(()=>tf.classList.remove('ease'),650)};
tfb.addEventListener('dblclick',tReset);tfr.addEventListener('click',tReset);
applyT();fontsReady.then(applyT);addEventListener('resize',applyT);
let tfHinted=false;
new MutationObserver(()=>{if(!tfHinted&&$('hello').classList.contains('in')){tfHinted=true;setTimeout(()=>{applyT();tf.classList.add('tfhint');tfi.textContent=matchMedia('(pointer:coarse)').matches?'Drag me, or pinch and twist':'Drag me, or pull a handle';tfi.style.transform=`translate(0px,${f1(-34)}px)`;tfi.classList.add('on');setTimeout(()=>{tf.classList.remove('tfhint');if(!op)tfi.classList.remove('on')},2600)},700)}}).observe($('hello'),{attributes:true,attributeFilter:['class']});

/* ---------- parallax ---------- */
const par=[...document.querySelectorAll('[data-speed]')];
function parallax(){const mid=innerHeight/2;par.forEach(el=>{const r=el.getBoundingClientRect(),c=r.top+r.height/2-mid;el.style.transform=R?`rotate(${el.dataset.rot}deg)`:`translateY(${(-c*el.dataset.speed).toFixed(1)}px) rotate(${el.dataset.rot}deg)`})}

let tick=false;
addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;parallax();go(pick())})},{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{makeBgs();const L=BG.lastElementChild;if(L&&cur>=0)L.style.background=bgFor(cur);},200)});

/* ---------- design portfolio viewer: a draggable loop ---------- */
{
const D=SITE.design||{},items=(D.gallery&&D.gallery.length?D.gallery:D.posters||[]).filter(Boolean),fo=$('folio'),tr=$('folioTrack'),amb=$('folioAmb'),opener=$('folioOpen');
if(!D.more||!items.length||!opener){$('designMore')?.remove()}
else{
  const N=items.length,tints=[['var(--yellow)','var(--pink)'],['var(--aqua)','var(--orange)'],['var(--pink)','var(--mint)'],['var(--orange)','var(--blue)']];
  const art=(i,alt)=>{const q=items[i],c=tints[i%tints.length];return q.image?`<img src="${esc(q.image)}" alt="${alt?esc(q.caption||''):''}" draggable="false">`:`<div class="ph" style="--c1:${c[0]};--c2:${c[1]}"></div>`};
  // repeat the list so the ring always has enough cards to loop smoothly
  const V=[];while(V.length<Math.max(7,N))for(let i=0;i<N;i++)V.push(i);
  const M=V.length;
  tr.innerHTML=V.map((i,k)=>`<div class="fcard" data-k="${k}"${k<N?'':' aria-hidden="true"'}>${art(i,k<N)}</div>`).join('');
  const cards=[...tr.children];
  const mod=(a,b)=>((a%b)+b)%b,wrap=d=>mod(d+M/2,M)-M/2;
  let pos=0,target=0,sp=300,raf=0,shown=-1,back=null,drag=null,wheelT=0;
  const measure=()=>{const r=tr.getBoundingClientRect(),narrow=r.width<640;
    const h=Math.min(r.height*.84,(narrow?r.width*.66:r.width*.34)*1.414),w=h/1.414;
    tr.style.setProperty('--cw',w.toFixed(1)+'px');tr.style.setProperty('--ch',h.toFixed(1)+'px');sp=w*(narrow?.92:1.02)};
  const paint=()=>{
    cards.forEach((c,k)=>{
      const d=wrap(k-pos),a=Math.abs(d),ac=Math.min(a,3),sg=Math.sign(d);
      const x=sg*sp*(ac-ac*ac*.12)+(a>3?sg*(a-3)*sp*.3:0),y=ac*ac*18,s=1-ac*.24,ry=-sg*Math.min(a,1)*12;
      const op=a<2.4?1:Math.max(0,1-(a-2.4)*1.6);
      c.style.transform=`translate(-50%,-50%) translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotateY(${ry.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      c.style.filter=a<.015?'none':`blur(${(ac*ac*.9+ac*2.2).toFixed(2)}px) brightness(${(1-Math.min(a,2.2)*.17).toFixed(3)}) saturate(${(1-Math.min(a,2)*.15).toFixed(3)})`;
      c.style.opacity=op.toFixed(3);c.style.zIndex=String(1000-Math.round(a*100));c.style.visibility=op<.01?'hidden':'';
    });
    const cur=V[mod(Math.round(pos),M)];
    if(cur!==shown){shown=cur;$('folioCap').textContent=items[cur].caption||'';$('folioCount').textContent=`${cur+1} / ${N}`;amb.innerHTML=art(cur)}
  };
  const tick=()=>{raf=0;if(!drag){const dlt=target-pos;pos+=R?dlt:dlt*.14;if(Math.abs(dlt)<.0008)pos=target}
    paint();if(drag||pos!==target)raf=requestAnimationFrame(tick)};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  const go=n=>{target=Math.round(target)+n;kick()};
  const open=i=>{back=document.activeElement;fo.hidden=false;root.style.overflow='hidden';measure();
    pos=i-(R?0:.7);target=i;shown=-1;paint();requestAnimationFrame(()=>{fo.classList.add('on');kick()});$('folioX').focus()};
  const close=()=>{if(fo.hidden)return;fo.classList.remove('on');root.style.overflow='';setTimeout(()=>{fo.hidden=true},R?0:250);back?.focus?.()};
  opener.addEventListener('click',e=>{if(e.defaultPrevented)return;e.preventDefault();open(0)});
  document.querySelectorAll('#design .posters .ph').forEach((ph,i)=>{if(i>=N)return;ph.style.cursor='zoom-in';ph.addEventListener('click',()=>open(i))});
  $('folioX').addEventListener('click',close);
  $('folioPrev').addEventListener('click',()=>go(-1));
  $('folioNext').addEventListener('click',()=>go(1));
  fo.addEventListener('click',e=>{if(e.target===fo)close()});
  // drag: the loop follows the pointer, then coasts and settles on the nearest poster
  tr.addEventListener('pointerdown',e=>{if(e.button)return;tr.setPointerCapture(e.pointerId);drag={x:e.clientX,p:pos,t:performance.now(),lx:e.clientX,v:0,moved:false};tr.classList.add('drag');kick()});
  tr.addEventListener('pointermove',e=>{if(!drag)return;const now=performance.now(),dx=e.clientX-drag.x;
    if(Math.abs(dx)>5)drag.moved=true;pos=drag.p-dx/sp;target=pos;
    const dt=Math.max(1,now-drag.t);drag.v=drag.v*.6+(-(e.clientX-drag.lx)/sp/dt)*.4;drag.lx=e.clientX;drag.t=now});
  const release=e=>{if(!drag)return;const d=drag;drag=null;tr.classList.remove('drag');
    if(!d.moved){const c=e.target.closest?.('.fcard');if(c){const off=wrap(+c.dataset.k-pos);if(Math.abs(off)>.5)target=Math.round(pos+off)}else close();kick();return}
    target=Math.round(pos+Math.max(-3,Math.min(3,d.v*260)));kick()};
  tr.addEventListener('pointerup',release);tr.addEventListener('pointercancel',release);
  // trackpad / mouse wheel scrolls the loop continuously, then settles
  tr.addEventListener('wheel',e=>{e.preventDefault();const dl=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    pos+=Math.max(-.5,Math.min(.5,dl/sp*.8));target=pos;kick();clearTimeout(wheelT);wheelT=setTimeout(()=>{target=Math.round(pos);kick()},140)},{passive:false});
  addEventListener('keydown',e=>{if(fo.hidden)return;
    if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1);
    else if(e.key==='Tab'){const f=[$('folioX'),$('folioPrev'),$('folioNext')];const k=f.indexOf(document.activeElement);if(e.shiftKey?k<=0:k===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}});
  addEventListener('resize',()=>{if(!fo.hidden){measure();paint()}});
}
}

makeBgs();parallax();go(pick(),true);route();
})();
