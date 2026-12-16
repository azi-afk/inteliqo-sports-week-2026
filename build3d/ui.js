/* ---------- course UI: zone banners, visited stamps, map, next-match pill, idle nudge ----------
   Classic script, runs before the 3D module. Talks to the scene only through window.__* hooks. */
(()=>{
const Z=window.ZONES,body=document.body,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const navDots=$$('#navD button'),N=navDots.length;
const zOf=i=>Math.max(0,Z.findIndex(z=>i>=z.from&&i<=z.to));
const running=()=>body.classList.contains('running');
const dialogOpen=()=>body.classList.contains('dz-open')||body.classList.contains('mc-open')||$('#map').classList.contains('on');
const sfx=k=>window.__sfx&&window.__sfx(k);

/* bottom bar: dots grouped and coloured by zone, names on hover */
navDots.forEach((b,i)=>{const z=Z[zOf(i)];b.style.setProperty('--zc',z.c);if(i&&i===z.from)b.classList.add('zs')});

/* visited stamps, kept on this device only */
let V=new Set();try{V=new Set(JSON.parse(localStorage.getItem('isw-visited')||'[]').filter(n=>n>=0&&n<N))}catch(e){}
const save=()=>{try{localStorage.setItem('isw-visited',JSON.stringify([...V]))}catch(e){}};
function paintStamps(){
 $$('#map [data-i]').forEach(el=>el.classList.toggle('done',V.has(+el.dataset.i)));
 const n=V.size,c=$('#mapCount');if(c)c.textContent=`${n} / ${N}`;
 const bar=$('#mapBar');if(bar)bar.style.transform=`scaleX(${n/N})`;
 const mb=$('#mapBadge');if(mb){mb.textContent=n>=N?'✓':`${n}/${N}`;mb.classList.toggle('full',n>=N)}
 $('#map').classList.toggle('complete',n>=N);
 Z.forEach((z,zi)=>{const g=$(`#maplist [data-z="${z.k}"]`);if(!g)return;let d=0;for(let i=z.from;i<=z.to;i++)if(V.has(i))d++;g.querySelector('.zc').textContent=`${d}/${z.to-z.from+1}`;g.classList.toggle('done',d>z.to-z.from)})}
function paintHere(k){$$('#map [data-i]').forEach(el=>el.classList.toggle('here',+el.dataset.i===k))}

/* zone banner: a short, bold title card when you cross into a new part of the course */
const zb=$('#zb');let shownZ=-1,cur=0,landT=0;
function banner(zi){const z=Z[zi];
 zb.querySelector('.zb-n').textContent=zi+1;zb.querySelector('small').textContent=`Zone ${zi+1} of ${Z.length}`;
 zb.querySelector('b').textContent=z.n;zb.querySelector('span').textContent=z.sub;
 zb.classList.remove('on');void zb.offsetWidth;zb.classList.add('on');clearTimeout(banner.t);banner.t=setTimeout(()=>zb.classList.remove('on'),RM?1600:2300);sfx('zone')}
function land(k){if(!running())return;const fresh=!V.has(k);
 if(fresh){V.add(k);save();paintStamps()}
 const zi=zOf(k);if(zi!==shownZ){shownZ=zi;if(!dialogOpen())banner(zi)}
 else if(V.size===N&&fresh)sfx('complete');else sfx(fresh?'stamp':'arrive')}

/* idle nudge: if someone stops at a stop for a while, show how to keep going (at most 3 times) */
let nudges=0,idleT=0;
function idle(){body.classList.remove('nudge');clearTimeout(idleT);if(nudges>=3)return;
 idleT=setTimeout(()=>{if(running()&&!dialogOpen()&&cur<N-1){body.classList.add('nudge');nudges++}},9000)}
['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>{if(body.classList.contains('nudge'))body.classList.remove('nudge')},{passive:true}));

const prevStop=window.__onStop;
window.__onStop=k=>{prevStop&&prevStop(k);cur=k;paintHere(k);clearTimeout(landT);landT=setTimeout(()=>land(k),850);idle()};
new MutationObserver(()=>{if(running()&&shownZ<0){land(cur);idle()}}).observe(body,{attributes:true,attributeFilter:['class']});

/* map: tap a pin or a row to fly there; M opens it, Esc closes it */
const map=$('#map');
map.addEventListener('click',e=>{const p=e.target.closest('#mapsvg [data-i]');if(p){map.classList.remove('on');window.__jump&&window.__jump(+p.dataset.i)}});
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;
 if((e.key==='m'||e.key==='M')&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!body.classList.contains('dz-open')&&!body.classList.contains('mc-open')){map.classList.toggle('on');if(map.classList.contains('on'))paintHere(cur)}
 else if(e.key==='Escape'&&map.classList.contains('on'))map.classList.remove('on')});
$('#mapBtn').addEventListener('click',()=>paintHere(cur));
paintStamps();

/* next-match pill in the header: live score, what's on now, or a countdown to the next game */
const pill=$('#nxPill'),pillT=$('#nxT');let D=null;
const rel=ms=>{const m=Math.max(0,Math.round(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?`${d}d ${h}h`:h?`${h}h ${mm}m`:`${mm}m`};
function paintPill(){if(!D){pill.hidden=true;return}const now=Date.now();let t='',live=false;
 if(D.live&&D.live.st==='live'){const L=D.live;live=true;t=`Live · ${L.comp||'Match'} · ${L.a} ${L.sa}–${L.sb} ${L.b}`}
 else{const g=(D.sched||[]).filter(x=>x.comp),rs=x=>typeof RES==='function'?RES(x):null,on=g.find(x=>x.A<=now&&now<x.B&&!rs(x)),nx=g.find(x=>x.A>now),fin=g.filter(x=>rs(x)&&x.A<=now&&now<x.B+6*36e5).pop();
  if(on)t=`On now · ${on.ev}`;else if(fin&&(!nx||nx.A-now>36e5)){const w=WIN(rs(fin)).split(' · ')[0];t=`${w} ${fin.ev}`}else if(nx)t=`Next · ${nx.ev} · in ${rel(nx.A-now)}`}
 pill.hidden=!t;pill.classList.toggle('live',live);pillT.textContent=t;pill.title=t}
let wasLive=false;window.__mcData=d=>{D=d;paintPill();const live=!!(d&&d.live&&d.live.st==='live');if(live&&!wasLive)sfx('live');wasLive=live};setInterval(paintPill,60000);

/* sound for everything you touch (quiet, synthesised, only when sound is on) */
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('button,a,.pin,[data-i]');if(t)sfx('tap')},true);
const isOpen=()=>body.classList.contains('help-open')||body.classList.contains('dz-open')||body.classList.contains('mc-open')||map.classList.contains('on');let wasOpen=false;
const ovObs=()=>{const o=isOpen();if(o!==wasOpen){sfx(o?'open':'close');wasOpen=o}};
new MutationObserver(ovObs).observe(body,{attributes:true,attributeFilter:['class']});new MutationObserver(ovObs).observe(map,{attributes:true,attributeFilter:['class']});

/* help sheet: contact first, then the six things people look for most */
const help=$('#help');
function helpOpen(){help.classList.add('on');document.body.classList.add('help-open');setTimeout(()=>$('#helpX').focus(),60)}
function helpClose(){help.classList.remove('on');document.body.classList.remove('help-open')}
$('#helpBtn').addEventListener('click',helpOpen);$('#helpX').addEventListener('click',helpClose);
help.addEventListener('click',e=>{if(e.target===help)helpClose()});
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-hgo],[data-help],[data-hmap],#help [data-mc],#help [data-open]');if(!t)return;
 if(t.dataset.help){helpOpen();return}
 helpClose();
 if(t.dataset.hgo){e.preventDefault();window.__go&&window.__go(+t.dataset.hgo)}
 else if(t.dataset.hmap){e.preventDefault();$('#mapBtn').click()}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&help.classList.contains('on'))helpClose();else if((e.key==='?'||e.key==='h'||e.key==='H')&&!e.target.closest('input,textarea')&&!document.body.classList.contains('dz-open'))help.classList.contains('on')?helpClose():helpOpen()});
})();
