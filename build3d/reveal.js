/* ---------- surprise mode: tab "Reveal", cell A2 = Hidden or Reveal ---------- */
(()=>{
const ID='1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14';
const HC={White:'#f7f5f0',Black:'#141414',Purple:'#7c3fd1',Gold:'#f2c230'};
const css=document.createElement('style');
css.textContent=`body.rv-hide #stand,body.rv-hide #stdLead,body.rv-hide #stdNote,body.rv-hide .mc-won,body.rv-hide .mc-res,body.rv-hide .sc-lt,body.rv-hide .sc-m,body.rv-hide .sc-leads,body.rv-hide .tt-c{display:none!important}
#rvWait{display:none;margin:14px 0;padding:22px;border-radius:16px;background:#1d0430;color:#fff;text-align:center;font-size:18px;line-height:1.5}body.rv-hide #rvWait{display:block}
#rvBox{position:fixed;inset:0;z-index:2147483000;background:#12041f;color:#f6f1fb;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font-family:Archivo,system-ui,sans-serif;font-size:16px;line-height:1.35;text-align:left}
#rvBox:focus{outline:none}#rvBox *{box-sizing:border-box}#rvBox p,#rvBox h1,#rvBox h2,#rvBox h3,#rvBox ul{margin:0;padding:0;list-style:none;text-shadow:none}
.rvHero{position:relative;padding:calc(26px + env(safe-area-inset-top)) 18px 0;text-align:center;background:radial-gradient(120% 90% at 50% 100%,#4a1c96 0,#260a4d 45%,#12041f 100%);overflow:hidden}
.rvHero canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.rvHero>*:not(canvas){position:relative}
.rvEv{font:500 14px/1.3 'JetBrains Mono',monospace;color:#d9c9f2}
#rvBox .rvHero h1{font-family:Archivo,sans-serif;font-weight:900;font-stretch:72%;font-size:clamp(44px,15vw,112px);white-space:nowrap;line-height:.9;letter-spacing:-.01em;text-transform:uppercase;color:#f2c230;margin:14px 0 14px;text-shadow:3px 3px 0 #7c3fd1,6px 6px 0 #7c3fd1}
.rvSub{font-family:Archivo,sans-serif;font-weight:900;font-stretch:76%;font-size:25px;line-height:1;text-transform:uppercase;color:#fff}
.rvPod{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:end;max-width:560px;height:206px;margin:22px auto 0}
.rvPod div{height:100%;display:flex;flex-direction:column;justify-content:flex-end;transition:opacity .2s}
.rvPod strong{font-size:25px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1;margin-bottom:6px}
.rvPod span{display:flex;align-items:flex-start;justify-content:center;width:100%;height:var(--h);min-height:40px;padding-top:10px;border-radius:10px 10px 0 0;background:var(--c);color:var(--k);font-weight:700;font-size:15px;transform-origin:bottom;animation:rvUp .7s cubic-bezier(.2,.8,.2,1) both;box-shadow:inset 0 0 0 1.5px var(--b);clip-path:inset(0 0 1.5px)}
.rvPod.f div:not(.on){opacity:.38}
@keyframes rvUp{from{transform:scaleY(.15);opacity:0}}
.rvMain{max-width:560px;margin:0 auto;padding:14px 18px calc(44px + env(safe-area-inset-bottom))}
#rvBox .rvMain h2{font-family:Archivo,sans-serif;font-size:27px;font-weight:900;font-stretch:76%;text-transform:uppercase;line-height:1.05;color:#fff;letter-spacing:0}
.rvHint{font-size:15px;color:#bda9d8;padding-top:5px!important}
.rvTabs{position:sticky;top:0;z-index:3;background:#12041f;padding:calc(12px + env(safe-area-inset-top)) 12px 10px}
.rvTabs>div{display:grid;grid-template-columns:.8fr 1fr 1fr 1fr 1.15fr;max-width:560px;margin:0 auto;padding:5px;border-radius:999px;background:#1f0a38;border:1.5px solid #4b2a78}
.rvTabs button{appearance:none;border:0;background:none;color:#f2c230;font:600 14px 'JetBrains Mono',monospace;height:44px;padding:0;border-radius:999px;cursor:pointer;-webkit-tap-highlight-color:transparent}
.rvTabs button[aria-pressed=true]{background:#7c3fd1;color:#fff;box-shadow:inset 0 -3px 0 #f2c230}
.rvTabs button:focus-visible{outline:3px solid #fff;outline-offset:1px}
.rvG{padding:15px 0 14px;border-bottom:1px solid #35194f}.rvG:last-child{border:0}.rvG[hidden]{display:none}
#rvBox .rvG h3{font-family:Archivo,sans-serif;font-size:14.5px;font-weight:600;color:#bda9d8;margin-bottom:8px;text-transform:none;letter-spacing:0}
.rvP{display:grid;grid-template-columns:62px 1fr auto;gap:12px;align-items:start}
.rvP+.rvP{margin-top:7px}
.rvC{font-size:13px;font-weight:700;text-align:center;border-radius:6px;padding:3px 0;background:var(--c);color:var(--k);box-shadow:inset 0 0 0 1.5px var(--b)}
.rvN{font-size:18px;font-weight:750;color:#fff}.rvV{font-size:18px;font-weight:800;color:#f2c230;font-variant-numeric:tabular-nums}
.rvP.r .rvN{font-size:15.5px;font-weight:450;color:#d3c4e6;padding-top:1px}.rvP.r .rvV{font-size:15.5px;font-weight:600;color:#d3c4e6;padding-top:1px}
.rvN small{display:block;font-size:14px;font-weight:450;color:#bda9d8;margin-top:1px}
@media(min-width:900px){.rvMain{max-width:960px}.rvL2{display:grid;grid-template-columns:1fr 1fr;column-gap:56px}.rvG:last-child{border-bottom:1px solid #35194f}}
@media(prefers-reduced-motion:reduce){.rvPod span{animation:none}}`;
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
function close(){const b=document.getElementById('rvBox');if(b){cancelAnimationFrame(raf);b.remove()}}
let cup='';
function champ(h){if(cup===h)return;cup=h;cancelAnimationFrame(raf);
 cover.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas><span style="position:relative">Inteliqo Sports Week 2026</span><i style="position:relative">🏆</i><b style="position:relative">'+h+' House</b><span style="position:relative;font-size:24px">are the House Cup winners!</span>';
 fireworks(cover.querySelector('canvas'))}
const hv=h=>`--c:${HC[h]};--k:${h==='White'?'#1d0430':h==='Gold'?'#2a1a00':'#fff'};--b:${h==='Black'?'#8f7ba8':'transparent'}`;
async function show(){const [S,R]=await Promise.all([tab('Standings'),tab('Results')]);
 const tot=S.slice(1).filter(r=>HC[r[0]]).map(r=>({h:r[0],p:parseFloat(r[1])||0})).sort((a,b)=>b.p-a.p);if(!tot.length)throw 0;
 const who=(h,n,p,c,x)=>`<div class="rvP ${c}"><span class="rvC" style="${hv(h)}">${h}</span><span class="rvN">${E(n)}${x?`<small>${E(x)}</small>`:''}</span><span class="rvV">+${E(p)}</span></div>`;
 const G=R.slice(1).filter(r=>r[0]&&HC[r[2]]).map(r=>{const A=parseFloat(r[3])||0,B=parseFloat(r[5])||0,two=!!HC[r[4]],note=r[6]||'';
  if(!two)return {v:-1,hs:r[2],html:`<h3>${E(r[0])} bonus</h3>`+who(r[2],r[2]+' House',A,'')};
  const f=!(B>A),w=f?r[2]:r[4],l=f?r[4]:r[2],nm=(re,h)=>{const m=note.match(re),v=m&&m[1].trim();return v&&v!==h?v:h+' House'},sc=note.match(/Final score\s*(\d+)\s*-\s*(\d+)/i);
  const x=sc?sc[1]+'–'+sc[2]+(/penalt/i.test(note)?', won on penalties':''):'';
  return {v:Math.max(A,B),hs:w+' '+l,html:`<h3>${E(r[0])}</h3>`+who(w,nm(/Winner:\s*([^.]+)/i,w),Math.max(A,B),'',x)+who(l,nm(/Runner-up:\s*([^.]+)/i,l),Math.min(A,B),'r')}}).sort((a,b)=>b.v-a.v);
 close();const b=document.createElement('div');b.id='rvBox';b.tabIndex=-1;const mx=tot[0].p||1;
 b.innerHTML=`<header class="rvHero"><canvas aria-hidden="true"></canvas><p class="rvEv">Inteliqo Sports Week 2026</p><h1>${tot[0].h} House</h1><p class="rvSub">House Cup champions</p>
  <div class="rvPod">${tot.map(t=>`<div data-h="${t.h}"><strong>${t.p}</strong><span style="${hv(t.h)};--h:${Math.round(t.p/mx*160)}px">${t.h}</span></div>`).join('')}</div></header>
  <nav class="rvTabs" aria-label="Choose results"><div>${['All',...tot.map(t=>t.h)].map((h,i)=>`<button type="button" data-h="${h}" aria-pressed="${!i}">${h}</button>`).join('')}</div></nav>
  <main class="rvMain"><h2>All results</h2><p class="rvHint">Winner in bold, runner-up below.</p><div class="rvL2">${G.map(g=>`<section class="rvG" data-hs="${g.hs}">${g.html}</section>`).join('')}</div></main>`;
 const pod=b.querySelector('.rvPod'),tabs=b.querySelector('.rvTabs'),h2=b.querySelector('h2'),hint=b.querySelector('.rvHint');
 tabs.onclick=e=>{const x=e.target.closest('button');if(!x)return;const h=x.dataset.h==='All'?'':x.dataset.h,t=tot.find(q=>q.h===h);
  tabs.querySelectorAll('button').forEach(q=>q.setAttribute('aria-pressed',q===x));pod.classList.toggle('f',!!h);pod.querySelectorAll('div').forEach(q=>q.classList.toggle('on',q.dataset.h===h));
  b.querySelectorAll('.rvG').forEach(g=>g.hidden=!!h&&!g.dataset.hs.split(' ').includes(h));
  h2.textContent=h?h+' House: '+t.p+' points':'All results';
  if(h){const L=[...b.querySelectorAll('.rvG:not([hidden])')],w=L.filter(g=>g.dataset.hs.split(' ')[0]===h&&g.dataset.hs.includes(' ')).length,r=L.filter(g=>g.dataset.hs.split(' ')[1]===h).length;hint.textContent='Won '+w+', runner-up in '+r+'.'}else hint.textContent='Winner in bold, runner-up below.';
  const y=b.querySelector('.rvHero').offsetHeight;if(b.scrollTop>y)b.scrollTop=y};
 /* the 3D course listens on window and cancels swipes: keep ours to ourselves */
 ['touchstart','touchmove','touchend','wheel','keydown'].forEach(t=>b.addEventListener(t,e=>e.stopPropagation(),{passive:true}));
 document.body.appendChild(b);b.focus({preventScroll:true});fireworks(b.querySelector('canvas'))}
let shown=false;
async function poll(){try{const T=await tab('Reveal');if(String((T[0]||[])[0]).trim()!=='Status')return;
 const v=String((T[1]||[])[0]||'').trim(),on=/^reveal$/i.test(v),win=Object.keys(HC).find(h=>h.toLowerCase()===v.toLowerCase());
 if(win)champ(win);else if(cup){cup='';cancelAnimationFrame(raf)}if(!on){if(!win)waitCover();else delete cover.dataset.w;shown=false;close()}
 if(on&&!shown){await show();shown=true}
 window.__rvHide=!on;document.body.classList.toggle('rv-hide',!on);document.body.classList.toggle('rv-show',on)}catch(e){}}
poll();setInterval(poll,10000);
})();
