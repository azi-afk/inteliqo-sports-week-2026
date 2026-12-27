/* ---------- surprise mode: tab "Reveal", cell A2 = Hidden or Reveal ---------- */
(()=>{
const ID='1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14';
const HC={White:'#f7f5f0',Black:'#141414',Purple:'#7c3fd1',Gold:'#f2c230'};
const css=document.createElement('style');
css.textContent=`body.rv-hide #stand,body.rv-hide #stdLead,body.rv-hide #stdNote,body.rv-hide .mc-won,body.rv-hide .mc-res,body.rv-hide .sc-lt,body.rv-hide .sc-m,body.rv-hide .sc-leads,body.rv-hide .tt-c{display:none!important}
#rvWait{display:none;margin:14px 0;padding:22px;border-radius:16px;background:#1d0430;color:#fff;text-align:center;font-size:18px;line-height:1.5}body.rv-hide #rvWait{display:block}
#rvBox{position:fixed;inset:0;z-index:2147483000;background:rgba(14,2,26,.96);color:#fff;overflow:auto;-webkit-overflow-scrolling:touch;font-family:inherit}
#rvBox canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}
#rvIn{position:relative;max-width:520px;margin:0 auto;padding:28px 18px 60px;text-align:center}
#rvIn h2{margin:6px 0 16px;font-size:30px;color:#fff}
.rvR{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.09);border-radius:12px;padding:10px 12px;margin:8px 0;text-align:left}
.rvR b{flex:1}.rvR small{display:block;font-weight:400;opacity:.85;margin-top:2px}
.rvD{width:14px;height:14px;border-radius:50%;border:1px solid #fff;display:inline-block}
#rvX,#rvAgain{border:0;border-radius:999px;padding:12px 20px;font:inherit;font-weight:700;cursor:pointer;background:#f2c230;color:#2a1a00}
#rvAgain{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:84px;z-index:2147482000}body.rv-show #rvAgain{display:none}
#rvIn{padding:14px 10px 24px}#rvIn h2{margin:4px 0 8px;font-size:20px}
.rvT{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px}.rvT div{border:2px solid;border-radius:10px;padding:4px;background:rgba(255,255,255,.08)}.rvT small{display:block;font-size:11px}.rvT b{font-size:20px}
.rvL{display:grid;grid-template-columns:96px 1fr;gap:8px;align-items:center;text-align:left;font-size:11.5px;line-height:1.35;background:rgba(255,255,255,.08);border-radius:8px;padding:4px 8px;margin:3px 0}.rvL .rvD{width:8px;height:8px}`;
css.textContent+=`#rvCover{display:none;position:fixed;inset:0;z-index:2147482500;background:radial-gradient(circle at 50% 35%,#3a1270,#0e021a 72%);color:#fff;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font-family:inherit}body.rv-hide #rvCover{display:flex}
#rvCover b{font-size:clamp(38px,11vw,72px);line-height:1.05;text-transform:uppercase;color:#f2c230;margin:18px 0}#rvCover span{font-size:18px;opacity:.9}#rvCover i{font-style:normal;font-size:64px}`;
document.head.appendChild(css);
const cover=document.createElement('div');cover.id='rvCover';cover.innerHTML='<span>Inteliqo Sports Week 2026</span><i>🎆</i><b>Wait for a surprise!</b><span>The winners will be revealed soon.</span>';document.body.appendChild(cover);
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const WAIT='🎆 <b>Wait for a surprise!</b><br>The winners will be revealed soon.';
window.__rvWait=WAIT;window.__rvHide=true;document.body.classList.add('rv-hide');
const st=document.getElementById('stand');if(st){const w=document.createElement('div');w.id='rvWait';w.innerHTML=WAIT;st.parentNode.insertBefore(w,st)}
async function tab(n){const r=await fetch('https://docs.google.com/spreadsheets/d/'+ID+'/gviz/tq?tqx=out:csv&headers=1&sheet='+n+'&t='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;return csv2(await r.text())}
let raf=0;
function fireworks(cv){const x=cv.getContext('2d');let P=[],n=0;const col=['#f2c230','#ff5c8a','#4fd1ff','#8dff7a','#c59bff','#ffffff'];
 const size=()=>{cv.width=innerWidth;cv.height=innerHeight};size();
 (function f(){if(!cv.isConnected)return;if(cv.width!==innerWidth)size();
  x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,0,cv.width,cv.height);x.globalCompositeOperation='lighter';
  if(n++%32===0){const cx=cv.width*(.12+Math.random()*.76),cy=cv.height*(.08+Math.random()*.45),c=col[Math.random()*col.length|0];for(let i=0;i<70;i++){const a=i/70*6.283,s=1+Math.random()*4;P.push({x:cx,y:cy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:60,c})}}
  P=P.filter(p=>p.l-->0);P.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.98;x.fillStyle=p.c;x.globalAlpha=p.l/60;x.fillRect(p.x,p.y,3,3)});x.globalAlpha=1;
  raf=requestAnimationFrame(f)})()}
function close(){const b=document.getElementById('rvBox');if(b){cancelAnimationFrame(raf);b.remove()}}
let cup='';
function champ(h){if(cup===h)return;cup=h;cancelAnimationFrame(raf);
 cover.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas><span style="position:relative">Inteliqo Sports Week 2026</span><i style="position:relative">🏆</i><b style="position:relative">'+h+' House</b><span style="position:relative;font-size:24px">are the House Cup winners!</span>';
 fireworks(cover.querySelector('canvas'))}
async function show(){try{const [S,R]=await Promise.all([tab('Standings'),tab('Results')]);
 const tot=S.slice(1).filter(r=>HC[r[0]]).map(r=>({h:r[0],p:parseFloat(r[1])||0})).sort((a,b)=>b.p-a.p);if(!tot.length)return;
 const rows=R.slice(1).filter(r=>r[0]&&HC[r[2]]).map(r=>{const line=(m,n,h)=>`<div><i class="rvD" style="background:${HC[h]}"></i> ${m} ${E(n)}</div>`;
  if(!HC[r[4]])return `<div class="rvL"><b>${E(r[0])}</b><span>${line('+'+E(r[3]),r[2]+' House',r[2])}</span></div>`;
  const f=!(parseFloat(r[5])>parseFloat(r[3])),w=f?r[2]:r[4],l=f?r[4]:r[2],note=r[6]||'';
  const name=(re,h)=>{const m=note.match(re),v=m&&m[1].trim();return v&&v!==h?v+' ('+h+')':h+' House'};
  return `<div class="rvL"><b>${E(r[0])}</b><span>${line('🥇',name(/Winner:\s*([^.]+)/i,w),w)}${line('🥈',name(/Runner-up:\s*([^.]+)/i,l),l)}</span></div>`}).join('');
 close();const b=document.createElement('div');b.id='rvBox';
 b.innerHTML=`<canvas></canvas><div id="rvIn"><div>Inteliqo Sports Week 2026</div><h2>🏆 ${E(tot[0].h)} House wins the House Cup!</h2><div class="rvT">${tot.map(t=>`<div style="border-color:${t.h==='Black'?'#fff':HC[t.h]}"><small>${t.h}</small><b>${t.p}</b></div>`).join('')}</div>${rows}</div>`;
 document.body.appendChild(b);fireworks(b.querySelector('canvas'))}catch(e){}}
const again=document.createElement('button');again.id='rvAgain';again.textContent='🎆 See the winners';again.onclick=show;document.body.appendChild(again);
let shown=false;
async function poll(){try{const T=await tab('Reveal');if(String((T[0]||[])[0]).trim()!=='Status')return;
 const v=String((T[1]||[])[0]||'').trim(),on=/^reveal$/i.test(v),win=Object.keys(HC).find(h=>h.toLowerCase()===v.toLowerCase());
 if(win)champ(win);else if(cup){cup='';cancelAnimationFrame(raf)}window.__rvHide=!on;document.body.classList.toggle('rv-hide',!on);document.body.classList.toggle('rv-show',on);
 if(on&&!shown){shown=true;setTimeout(show,1500)}if(!on){shown=false;close()}}catch(e){}}
poll();setInterval(poll,10000);
})();
