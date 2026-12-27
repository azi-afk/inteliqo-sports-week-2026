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
.rvEv{font-size:15px;color:#d9c9f2}
#rvBox .rvHero h1{font-family:Archivo,sans-serif;font-weight:900;font-stretch:100%;font-size:clamp(40px,13.3vw,88px);white-space:nowrap;line-height:.92;letter-spacing:-.02em;color:#f2c230;margin:12px 0 8px;text-transform:none}
.rvSub{font-size:19px;font-weight:600;color:#fff}
.rvPod{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:end;max-width:560px;height:206px;margin:22px auto 0}
.rvPod button{appearance:none;border:0;background:none;color:inherit;font:inherit;padding:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:opacity .2s}
.rvPod strong{font-size:25px;font-weight:800;font-variant-numeric:tabular-nums;line-height:1.1;margin-bottom:6px}
.rvPod span{display:flex;align-items:flex-start;justify-content:center;width:100%;height:var(--h);min-height:40px;padding-top:10px;border-radius:10px 10px 0 0;background:var(--c);color:var(--k);font-weight:700;font-size:15px;transform-origin:bottom;animation:rvUp .7s cubic-bezier(.2,.8,.2,1) both;box-shadow:inset 0 0 0 1.5px var(--b);clip-path:inset(0 0 1.5px)}
.rvPod.f button:not([aria-pressed=true]){opacity:.38}.rvPod button:focus-visible{outline:3px solid #f2c230;outline-offset:3px;border-radius:10px}
@keyframes rvUp{from{transform:scaleY(.15);opacity:0}}
.rvMain{max-width:560px;margin:0 auto;padding:26px 18px calc(44px + env(safe-area-inset-bottom))}
.rvTop{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:4px}
#rvBox .rvTop h2{font-family:Archivo,sans-serif;font-size:24px;font-weight:800;color:#fff;letter-spacing:-.01em;text-transform:none}
.rvTop button{appearance:none;border:0;background:none;color:#f2c230;font:600 15px Archivo,sans-serif;padding:10px 0;cursor:pointer}
.rvHint{font-size:14.5px;color:#bda9d8}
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
  <div class="rvPod">${tot.map(t=>`<button type="button" data-h="${t.h}" aria-pressed="false" aria-label="${t.h} House, ${t.p} points. Show its results"><strong>${t.p}</strong><span style="${hv(t.h)};--h:${Math.round(t.p/mx*160)}px">${t.h}</span></button>`).join('')}</div></header>
  <main class="rvMain"><div class="rvTop"><h2>All results</h2><button type="button" hidden>Show all</button></div><p class="rvHint">Winner first, then runner-up. Tap a House above to see only its results.</p><div class="rvL2">${G.map(g=>`<section class="rvG" data-hs="${g.hs}">${g.html}</section>`).join('')}</div></main>`;
 const pod=b.querySelector('.rvPod'),all=b.querySelector('.rvTop button'),h2=b.querySelector('h2'),hint=b.querySelector('.rvHint');
 const pick=h=>{pod.classList.toggle('f',!!h);pod.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.h===h));b.querySelectorAll('.rvG').forEach(g=>g.hidden=!!h&&!g.dataset.hs.split(' ').includes(h));all.hidden=!h;hint.hidden=!!h;h2.textContent=h?h+' House results':'All results'};
 pod.onclick=e=>{const x=e.target.closest('button');if(x)pick(x.getAttribute('aria-pressed')==='true'?null:x.dataset.h)};all.onclick=()=>pick(null);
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
