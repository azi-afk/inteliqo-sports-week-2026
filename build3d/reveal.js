/* ---------- surprise mode: tab "Reveal", cell A2 = Hidden or Reveal ---------- */
(()=>{
const ID='1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14';
const HC={White:'#f7f5f0',Black:'#141414',Purple:'#7c3fd1',Gold:'#f2c230'};
const css=document.createElement('style');
css.textContent=`body.rv-hide #stand,body.rv-hide #stdLead,body.rv-hide #stdNote,body.rv-hide .mc-won,body.rv-hide .mc-res,body.rv-hide .sc-lt,body.rv-hide .sc-m,body.rv-hide .sc-leads,body.rv-hide .tt-c{display:none!important}
#rvWait{display:none;margin:14px 0;padding:22px;border-radius:16px;background:#1d0430;color:#fff;text-align:center;font-size:18px;line-height:1.5}body.rv-hide #rvWait{display:block}
#rvBox{--d:Archivo,"Arial Narrow",sans-serif;--m:'JetBrains Mono',ui-monospace,monospace;position:fixed;inset:0;z-index:2147483000;background:#14021f;color:#fff;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font-family:Archivo,system-ui,sans-serif;font-size:16px;line-height:1.35;text-align:left}
#rvBox:focus{outline:none}#rvBox *{box-sizing:border-box}#rvBox p,#rvBox h1,#rvBox h2,#rvBox h3{margin:0;padding:0;text-shadow:none;letter-spacing:0}
.rvHero{position:relative;padding:calc(20px + env(safe-area-inset-top)) 0 0;text-align:center;background:linear-gradient(#14021f,#2b0b57 78%,#3d1380);overflow:hidden}
.rvHero canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.rvHero>*:not(canvas){position:relative}
.rvCup{display:block;width:112px;height:auto;margin:0 auto}
#rvBox .rvHero h1{font-family:var(--d);font-weight:900;font-stretch:72%;font-size:clamp(46px,16.2vw,124px);white-space:nowrap;line-height:.9;text-transform:uppercase;color:#f2c230;margin:12px 6px 14px 0;text-shadow:3px 3px 0 #7c3fd1,6px 6px 0 #7c3fd1}
.rvSub{font-family:var(--d);font-weight:900;font-stretch:76%;font-size:24px;line-height:1;text-transform:uppercase}
#rvBox .rvEv{font:500 14px/1.3 var(--m);color:#d9c9f2;margin-top:9px}
.rvTrk{position:relative;margin-top:24px;background:#5a25b8;border-top:4px solid #f2c230;text-align:left}
.rvTrk::after{content:'';position:absolute;z-index:0;top:0;bottom:0;right:max(18px,calc(50% - 450px));width:16px;background:repeating-conic-gradient(#fff 0 25%,#1d0430 0 50%) 0 0/16px 16px}
.rvLn{position:relative;height:58px;border-bottom:2px solid rgba(255,255,255,.75);transition:opacity .2s}
.rvLn>i{position:absolute;left:max(14px,calc(50% - 454px));top:0;line-height:56px;font:900 26px/56px var(--d);font-stretch:72%;font-style:normal;color:rgba(255,255,255,.62)}
.rvRun{position:absolute;z-index:1;left:max(42px,calc(50% - 422px));right:max(26px,calc(50% - 442px));top:8px;bottom:8px}
.rvBib{position:absolute;right:0;top:0;height:40px;display:flex;align-items:center;gap:9px;padding:0 12px;border-radius:6px;background:var(--c);color:var(--k);box-shadow:inset 0 0 0 1.5px var(--b),0 3px 0 rgba(20,2,31,.45);font-size:16px;font-weight:700;white-space:nowrap}
.rvBib b{font:900 25px/1 var(--d);font-stretch:76%;font-variant-numeric:tabular-nums}
.rvGo{position:absolute;inset:0 auto 0 0;width:calc(112px + (100% - 112px)*var(--w))}
.rvLn[data-h=Purple] .rvBib{--b:#cdb0ff}
.rvGo::before{content:'';position:absolute;left:0;right:40px;top:17px;height:6px;border-radius:3px;background:var(--t);opacity:.75}
.rvTrk.rvAn .rvGo{animation:rvRun 1.5s cubic-bezier(.25,.7,.2,1) both}
@keyframes rvRun{from{width:112px}}
.rvTrk.f .rvLn:not(.on){opacity:.35}
.rvTabs{position:sticky;top:0;z-index:3;background:#14021f;padding:calc(12px + env(safe-area-inset-top)) 12px 10px}
.rvTabs>div{display:grid;grid-template-columns:.8fr 1fr 1fr 1fr 1.15fr;max-width:560px;margin:0 auto;padding:5px;border-radius:999px;background:#1f0a38;box-shadow:inset 0 0 0 1.5px #4b2a78}
.rvTabs button{appearance:none;border:0;background:none;color:#f2c230;font:600 14px var(--m);height:44px;padding:0;border-radius:999px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s}
.rvTabs button:active{background:#35194f}.rvTabs button[aria-pressed=true]{background:#7c3fd1;color:#fff;box-shadow:inset 0 -3px 0 #f2c230}
#rvBox button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.rvMain{max-width:560px;margin:0 auto;padding:16px 16px calc(40px + env(safe-area-inset-bottom))}
#rvBox .rvMain h2{font-family:var(--d);font-size:29px;font-weight:900;font-stretch:74%;text-transform:uppercase;line-height:1}
#rvBox .rvHint{font-size:15.5px;color:#cdb9e6;margin-top:6px}
.rvSec{margin-top:26px}.rvSec[hidden],.rvG[hidden]{display:none}
#rvBox .rvSec h3{font-family:var(--d);font-weight:900;font-stretch:76%;font-size:20px;line-height:1;text-transform:uppercase;color:#f2c230;margin-bottom:10px}
.rvBx{background:#210a3b;border-radius:14px;padding:0 14px}
.rvG{padding:14px 0 15px}.rvG+.rvG{border-top:1px solid #40205f}.rvG[hidden]+.rvG{border-top:0}
#rvBox .rvG h4{margin:0 0 10px;font:600 15px/1.2 Archivo,sans-serif;color:#cdb9e6;text-transform:none}
.rvP{display:grid;grid-template-columns:58px 1fr;gap:12px;align-items:center;transition:opacity .2s}.rvP+.rvP{margin-top:9px}
.rvPt{height:40px;display:flex;align-items:center;justify-content:center;border-radius:6px;background:var(--c);color:var(--k);box-shadow:inset 0 0 0 1.5px var(--b);font:900 22px/1 var(--d);font-stretch:76%;font-variant-numeric:tabular-nums}
.rvN{font-size:18px;font-weight:800;line-height:1.22}.rvN small{display:block;font-size:14.5px;font-weight:450;color:#cdb9e6;margin-top:2px}
.rvP.r .rvPt{height:30px;font-size:17px;width:46px;justify-self:end}.rvP.r .rvN{font-size:16px;font-weight:450;color:#e5daf2}
.rvP.dim{opacity:.5}
@media(max-width:350px){.rvTabs button{font-size:12.5px}}
@media(min-width:900px){.rvMain{max-width:932px}.rvCols{columns:2;column-gap:28px}.rvSec{break-inside:avoid;margin:0;padding-top:26px}.rvCup{width:132px}.rvLn{height:64px}.rvLn>i{line-height:62px}.rvRun{top:11px}}
@media(prefers-reduced-motion:reduce){.rvTrk.rvAn .rvGo{animation:none}}`;
css.textContent+=`#rvCover{display:none;position:fixed;inset:0;z-index:2147482500;background:radial-gradient(circle at 50% 35%,#3a1270,#0e021a 72%);color:#fff;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:inherit}body.rv-hide #rvCover{display:flex}
#rvCover b{font-size:clamp(38px,11vw,72px);line-height:1.05;text-transform:uppercase;color:#f2c230;margin:18px 0}#rvCover span{font-size:18px;opacity:.9}#rvCover i{font-style:normal;font-size:64px}`;
document.head.appendChild(css);
const cover=document.createElement('div');cover.id='rvCover';cover.innerHTML='<span>Inteliqo Sports Week 2026</span><span>Loading…</span>';document.body.appendChild(cover);
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const WAIT='🎆 <b>Wait for a surprise!</b><br>The winners will be revealed soon.';
window.__rvWait=WAIT;window.__rvHide=true;document.body.classList.add('rv-hide');
const st=document.getElementById('stand');if(st){const w=document.createElement('div');w.id='rvWait';w.innerHTML=WAIT;st.parentNode.insertBefore(w,st)}
async function tab(n){const r=await fetch('https://docs.google.com/spreadsheets/d/'+ID+'/gviz/tq?tqx=out:csv&headers=1&sheet='+n+'&t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;return csv2(await r.text())}
const waitCover=()=>{if(!cover.dataset.w){cover.dataset.w=1;cover.innerHTML='<span>Inteliqo Sports Week 2026</span><i>🎆</i><b>Wait for a surprise!</b><span>The winners will be revealed soon.</span>'}};
let raf=0;
function fireworks(cv){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const x=cv.getContext('2d'),col=['#f2c230','#ffdf7e','#c59bff','#ffffff','#ff8fb1'];let P=[],n=0,W=0,H=0,D=Math.min(2,devicePixelRatio||1);
 (function f(){if(!cv.isConnected)return;raf=requestAnimationFrame(f);
  const w=cv.clientWidth,h=cv.clientHeight,box=cv.closest('#rvBox');if(w!==W||h!==H){W=w;H=h;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0)}
  if(box&&box.scrollTop>H)return;
  x.clearRect(0,0,W,H);
  if(n++%46===0){const cx=W*(.08+Math.random()*.84),cy=H*(.08+Math.random()*.4),c=col[Math.random()*col.length|0],k=1.3+Math.random()*1.6;for(let i=0;i<56;i++){const a=i/56*6.283,v=k*(.55+Math.random()*.6);P.push({x:cx,y:cy,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:80,c})}}
  P=P.filter(p=>p.l-->0);x.lineCap='round';x.lineWidth=1.8;P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.018;p.vx*=.985;p.vy*=.985;x.strokeStyle=p.c;x.globalAlpha=Math.min(1,p.l/50)*.75;x.beginPath();x.moveTo(p.x-p.vx*5,p.y-p.vy*5);x.lineTo(p.x,p.y);x.stroke()});x.globalAlpha=1})()}
function close(){const b=document.getElementById('rvBox');if(b){cancelAnimationFrame(raf);b.remove();[...document.body.children].forEach(c=>c.inert=false)}}
let cup='';
function champ(h){if(cup===h)return;cup=h;cancelAnimationFrame(raf);
 cover.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas><span style="position:relative">Inteliqo Sports Week 2026</span><i style="position:relative">🏆</i><b style="position:relative">'+h+' House</b><span style="position:relative;font-size:24px">are the House Cup winners!</span>';
 fireworks(cover.querySelector('canvas'))}
const HINT='Winner on top, runner-up below, with points won.';
const hv=h=>`--c:${HC[h]};--k:${h==='White'?'#1d0430':h==='Gold'?'#2a1a00':'#fff'};--b:${h==='Black'?'#8f7ba8':'transparent'}`;
const CUP='<svg class="rvCup" viewBox="0 0 120 124" aria-hidden="true"><g id="rvc1" fill="#7c3fd1" transform="translate(5 5)"><path d="M30 8h60v34c0 20-12 33-30 33S30 62 30 42z"/><path d="M53 72h14v18H53zM38 88h44v10H38zM30 98h60v16H30z"/><path d="M30 16H10v12c0 15 9 25 24 27v-9c-9-2-15-8-15-18v-3h11zM90 16h20v12c0 15-9 25-24 27v-9c9-2 15-8 15-18v-3H90z"/></g><g fill="#f2c230"><path d="M30 16H10v12c0 15 9 25 24 27v-9c-9-2-15-8-15-18v-3h11zM90 16h20v12c0 15-9 25-24 27v-9c9-2 15-8 15-18v-3H90z"/><path d="M53 72h14v18H53z"/><path d="M30 8h60v34c0 20-12 33-30 33S30 62 30 42z"/><path d="M38 88h44v10H38zM30 98h60v16H30z"/></g><path d="M38 14h8v30c0 9 3 16 8 21-10-3-16-12-16-24z" fill="#ffe28a"/><path d="M53 72h14v5H53zM38 95h44v3H38z" fill="#b98a10"/><path d="M60 21l5 11 12 1.500-9 8 2.500 12L60 47.500 49.500 53.500 52 41.500l-9-8L55 32z" fill="#1d0430"/></svg>';
const GR=[['Team games',/cricket|football|tug|escalation/i],['Racket sports',/tennis|badminton/i],['Board games',/chess|carrom|snakes/i],['Final day games',/sprint|musical/i],['Bonus points',/attendance/i],['More games',/./]];
async function show(){const [S,R]=await Promise.all([tab('Standings'),tab('Results')]);
 const tot=S.slice(1).filter(r=>HC[r[0]]).map(r=>({h:r[0],p:parseFloat(r[1])||0})).sort((a,b)=>b.p-a.p);if(!tot.length)throw 0;
 const who=(h,n,p,c,x)=>{const s=[n===h+' House'?'':h+' House',x].filter(Boolean).join(' · ');return `<div class="rvP ${c}" data-h="${h}"><span class="rvPt" style="${hv(h)}" aria-label="${p} points">+${E(p)}</span><span class="rvN">${E(n)}${s?`<small>${E(s)}</small>`:''}</span></div>`};
 const G=R.slice(1).filter(r=>r[0]&&HC[r[2]]).map(r=>{const A=parseFloat(r[3])||0,B=parseFloat(r[5])||0,two=!!HC[r[4]],note=r[6]||'',g=GR.findIndex(q=>q[1].test(r[0]));
  if(!two)return {g,v:-1,hs:r[2],html:`<h4>${E(r[0])}</h4>`+who(r[2],r[2]+' House',A,'')};
  const f=!(B>A),w=f?r[2]:r[4],l=f?r[4]:r[2],nm=(re,h)=>{const m=note.match(re),v=m&&m[1].trim();return v&&v!==h?v:h+' House'},sc=note.match(/Final score\s*(\d+)\s*-\s*(\d+)/i);
  return {g,v:Math.max(A,B),hs:w+' '+l,html:`<h4>${E(r[0])}</h4>`+who(w,nm(/Winner:\s*([^.]+)/i,w),Math.max(A,B),'',sc?sc[1]+'–'+sc[2]+(/penalt/i.test(note)?', won on penalties':''):'')+who(l,nm(/Runner-up:\s*([^.]+)/i,l),Math.min(A,B),'r')}}).sort((a,b)=>b.v-a.v);
 close();const b=document.createElement('div');b.id='rvBox';b.tabIndex=-1;const mx=tot[0].p||1;
 b.innerHTML=`<header class="rvHero"><canvas aria-hidden="true"></canvas>${CUP}<h1>${tot[0].h} House</h1><p class="rvSub">House Cup champions</p><p class="rvEv">Inteliqo Sports Week 2026</p>
  <div class="rvTrk rvAn">${tot.map((t,i)=>`<div class="rvLn" data-h="${t.h}"><i aria-hidden="true">${i+1}</i><div class="rvRun"><div class="rvGo" style="--w:${(t.p/mx).toFixed(3)};--t:${t.h==='Black'?'#14021f':t.h==='Purple'?'#b48cf5':HC[t.h]}"><span class="rvBib" style="${hv(t.h)}">${t.h}<b data-n="${t.p}">${t.p}</b></span></div></div></div>`).join('')}</div></header>
  <nav class="rvTabs" aria-label="Choose results"><div>${['All',...tot.map(t=>t.h)].map((h,i)=>`<button type="button" data-h="${h}" aria-pressed="${!i}">${h}</button>`).join('')}</div></nav>
  <main class="rvMain"><h2>All results</h2><p class="rvHint" aria-live="polite">${HINT}</p><div class="rvCols">${GR.map((q,i)=>{const L=G.filter(g=>g.g===i);return L.length?`<div class="rvSec"><h3>${q[0]}</h3><div class="rvBx">${L.map(g=>`<div class="rvG" data-hs="${g.hs}">${g.html}</div>`).join('')}</div></div>`:''}).join('')}</div></main>`;
 const $$=q=>[...b.querySelectorAll(q)],trk=b.querySelector('.rvTrk'),tabs=b.querySelector('.rvTabs'),h2=b.querySelector('h2'),hint=b.querySelector('.rvHint');
 tabs.onclick=e=>{const x=e.target.closest('button');if(!x)return;const h=x.dataset.h==='All'?'':x.dataset.h,t=tot.find(q=>q.h===h),pl=(n,w)=>n+' '+w+(n===1?'':'s');
  $$('.rvTabs button').forEach(q=>q.setAttribute('aria-pressed',q===x));trk.classList.toggle('f',!!h);$$('.rvLn').forEach(q=>q.classList.toggle('on',q.dataset.h===h));
  $$('.rvG').forEach(g=>g.hidden=!!h&&!g.dataset.hs.split(' ').includes(h));$$('.rvSec').forEach(q=>q.hidden=!q.querySelector('.rvG:not([hidden])'));$$('.rvP').forEach(q=>q.classList.toggle('dim',!!h&&q.dataset.h!==h));
  h2.textContent=h?h+' House: '+t.p+' points':'All results';
  if(h){const L=G.map(g=>g.hs.split(' ')).filter(q=>q.length>1),w=L.filter(q=>q[0]===h).length,r=L.filter(q=>q[1]===h).length;hint.textContent=(w?pl(w,'win'):'No wins')+' and '+pl(r,'runner-up finish').replace(/finishs$/,'finishes')+'.'}else hint.textContent=HINT;
  const y=b.querySelector('.rvHero').offsetHeight;if(b.scrollTop>y)b.scrollTop=y};
 /* Sports Week is over: this page is the only thing open. The course behind it is paused (scene.js), inert, and gets no keys or swipes. */
 ['touchstart','touchmove','touchend','wheel','keydown'].forEach(t=>b.addEventListener(t,e=>e.stopPropagation(),{passive:true}));
 [...document.body.children].forEach(c=>{if(!/SCRIPT|STYLE/.test(c.tagName)){c.inert=true}});
 document.body.appendChild(b);b.focus({preventScroll:true});document.title='Black House wins'.replace('Black',tot[0].h)+' · Inteliqo Sports Week 2026';
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const t0=performance.now();(function c(){const k=Math.min(1,(performance.now()-t0)/1400),e=1-Math.pow(1-k,3);$$('.rvBib b').forEach(q=>{const n=+q.dataset.n;q.textContent=k<1?Math.floor(n*e):n});if(k<1&&b.isConnected)requestAnimationFrame(c)})()}
 fireworks(b.querySelector('canvas'))}
addEventListener('keydown',e=>{const b=document.getElementById('rvBox');if((b&&!b.contains(e.target))||document.body.classList.contains('rv-hide'))e.stopImmediatePropagation()},true);
let shown=false;
async function poll(){try{const T=await tab('Reveal');if(String((T[0]||[])[0]).trim()!=='Status')return;
 const v=String((T[1]||[])[0]||'').trim(),on=/^reveal$/i.test(v),win=Object.keys(HC).find(h=>h.toLowerCase()===v.toLowerCase());
 if(win)champ(win);else if(cup){cup='';cancelAnimationFrame(raf)}if(!on){if(!win)waitCover();else delete cover.dataset.w;shown=false;close()}
 if(on&&!shown){await show();shown=true}
 window.__rvHide=!on;document.body.classList.toggle('rv-hide',!on);document.body.classList.toggle('rv-show',on)}catch(e){}}
poll();setInterval(poll,10000);
})();
