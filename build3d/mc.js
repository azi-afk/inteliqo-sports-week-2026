/* ---------- match centre (reads the same Google Sheet as the Line-ups & Live page) ---------- */
const MC={view:'live',sp:'Football',h:'White',d:null,at:0,err:false};
const mcEl=document.getElementById('mc'),mcB=document.getElementById('mcBody'),mcS=document.getElementById('mcSync');
const HSN=['White','Black','Purple','Gold'];const HSC={White:['#f7f5f0','#1d0430'],Black:['#141414','#ffffff'],Purple:['#7c3fd1','#ffffff'],Gold:['#f2c230','#2a1a00']};
const hn=x=>{const s=String(x||'').trim().toLowerCase().replace(/\s*house$/,'');if(s==='golden')return 'Gold';return HSN.find(h=>h.toLowerCase()===s)||null};
const e3=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chip=h=>h?`<span class="hc" style="background:${HSC[h][0]};color:${HSC[h][1]}">${h}</span>`:'';
const PKT=(d,h,m)=>Date.UTC(2026,11,d,h-5,m||0);
const ptm=x=>{const m=String(x||'').trim().match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*([AaPp])/);if(!m)return null;let h=+m[1]%12;if(/[Pp]/.test(m[3]))h+=12;return [h,+(m[2]||0)]};
const NK=s=>String(s).toLowerCase().replace(/[^a-z]/g,'');
const RES=x=>((MC.d||{}).results||[]).slice().reverse().find(r=>NK(r.comp)===NK(x.ev)&&(!r.round||/final/i.test(r.round)));
const WIN=r=>{const A=parseFloat(r.sa),B=parseFloat(r.sb),f=!(B>A),w=f?r.a:r.b,l=f?r.b:r.a,wn=(r.note.match(/Winner:?\s*([^.,]+)/i)||[])[1],ln=(r.note.match(/Runner-up:?\s*([^.,]+)/i)||[])[1];return `🏆 ${wn?wn.trim()+' (House '+w+')':'House '+w} won`+(ln?` · Runner-up: ${ln.trim()} (House ${l})`:'')};
const SD=x=>x.night&&!x.a23?x.d-1:x.d;
const TK=ms=>{const t=new Date(ms+5*36e5);return t.getUTCHours()<6?t.getUTCDate()-1:t.getUTCDate()};
const fD=ms=>new Date(ms).toLocaleDateString('en-GB',{timeZone:'Asia/Karachi',weekday:'short',day:'numeric',month:'short'});
const fT=ms=>new Date(ms).toLocaleTimeString('en-US',{timeZone:'Asia/Karachi',hour:'numeric',minute:'2-digit'});
const rel=ms=>{const m=Math.max(0,Math.round(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?`${d} day${d>1?'s':''} ${h} h`:h?`${h} h ${mm} min`:`${mm} min`};
async function sheetTab(name,first,rg){const r=await fetch('https://docs.google.com/spreadsheets/d/1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14/gviz/tq?tqx=out:csv&headers=1&sheet='+encodeURIComponent(name)+(rg?'&range='+rg:'')+'&t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error(r.status);
 const T=csv2(await r.text());const hd=(T[0]||[]).map(x=>String(x).trim().toLowerCase());if(!hd[0]||!hd[0].startsWith(first))return [];return T.slice(1).filter(x=>x.some(v=>String(v).trim()!==''))}
async function mcPull(){try{const [sc,lu,re,lv,fm,fe,cm,cc,tm,tp]=await Promise.all([sheetTab('Schedule','date','A4:G200').then(normSched),sheetTab('Line-ups','house'),sheetTab('Results','competition'),sheetTab('Live','status'),sheetTab('Football Matches','match','A3:H10').catch(()=>[]),sheetTab('Football Matches','match','K3:O200').catch(()=>[]),sheetTab('Cricket Matches','match','A3:L10').catch(()=>[]),sheetTab('Cricket Card','match','A1:N800').catch(()=>[]),sheetTab('Table Tennis Matches','match','A3:G10').catch(()=>[]),sheetTab('Table Tennis Matches','house','J3:L7').catch(()=>[])]);
 const sched=sc.map(r=>{const d=parseInt(r[0]);if(!(d>=1&&d<=31))return null;const a=ptm(r[3]),b=ptm(r[4]);const A=a?PKT(d,a[0],a[1]):PKT(d,0,0);let B=a?(b?PKT(d,b[0],b[1]):A+3*36e5):PKT(d+1,0,0);if(B<=A)B+=864e5;
  const ev0=String(r[1]||'').trim().replace(/,?\s*\w{3} \d{1,2} night shift$/i,'');const night=a&&(a[0]<6||a[0]>=23);
  return {d,night,a23:!!(a&&a[0]>=23),ev:ev0,comp:String(r[2]||'').trim(),st:String(r[3]||'').trim(),en:String(r[4]||'').trim(),v:String(r[5]||'').trim(),type:String(r[6]||'').trim(),A,B,timed:!!a}}).filter(Boolean).sort((x,y)=>x.A-y.A);
 const lineups=lu.map(r=>({h:hn(r[0]),comp:String(r[1]||'').trim()||'House squad',g:/^sub/i.test(r[2])?'Substitutes':/^res/i.test(r[2])?'Reserves':'Main',n:String(r[3]||'').trim(),t:String(r[5]||'').trim(),fin:/^true$/i.test(String(r[4]).trim())})).filter(x=>x.h&&x.comp&&x.n);
 const results=re.map(r=>({comp:String(r[0]||'').trim(),round:String(r[1]||'').trim(),a:hn(r[2]),sa:String(r[3]||'').trim(),b:hn(r[4]),sb:String(r[5]||'').trim(),note:String(r[6]||'').trim()})).filter(x=>x.comp&&x.a&&x.b);
 const v=lv[0]||[];const st=String(v[0]||'').trim().toLowerCase();
 const live=(st==='live'||st==='paused')&&hn(v[3])&&hn(v[5])?{st,comp:String(v[1]||'').trim(),round:String(v[2]||'').trim(),a:hn(v[3]),sa:String(v[4]||'0').trim(),b:hn(v[5]),sb:String(v[6]||'0').trim(),label:String(v[7]||'').trim(),note:String(v[8]||'').trim(),ko:String(v[9]||'').trim()}:null;
 const S=x=>String(x??'').trim(),N=x=>{const v=parseFloat(S(x));return isNaN(v)?0:v},Y=x=>/^(y|yes|true|1|x|✓)$/i.test(S(x));
 const ck=cc.map(r=>({m:MNO(r[0],r[1]),rd:S(r[1]),h:hn(r[2]),n:S(r[3]),r:N(r[4]),b:N(r[5]),f4:N(r[6]),s6:N(r[7]),out:S(r[8]),bat:S(r[4])!==''||S(r[8])!=='',ov:S(r[9]),rg:N(r[10]),w:N(r[11]),ct:N(r[12]),pom:Y(r[13])})).filter(x=>x.m&&x.h&&x.n);
 const F=fbBuild(fm,fe,lineups),C=ckBuild(cm,ck,lineups);MC.d={sched,lineups,results,live,fb:F.rows,fM:F.M,ck:C.rows,cM:C.M,tM:ttBuild(tm),tP:tp.map(r=>({h:hn(r[0]),n:[T0(r[1]),T0(r[2])].filter(Boolean)})).filter(x=>x.h&&x.n.length)};MC.at=Date.now();MC.err=false}catch(e){MC.err=true}
 window.__mcData&&MC.d&&window.__mcData(MC.d);
 document.body.classList.toggle('mc-live',!!(MC.d&&MC.d.live));if(document.body.classList.contains('mc-open'))mcRender()}
function mcRender(){document.querySelectorAll('#mc [data-mv]').forEach(b=>{const on=b.dataset.mv===MC.view;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 mcS.textContent=MC.err&&!MC.d?"Couldn't reach the results sheet":MC.at?'Updated '+fT(MC.at):'Loading…';
 if(!MC.d){mcB.innerHTML=`<div class="mc-empty">${MC.err?'The results sheet could not be reached. Check your connection and try again.':'Loading the latest matches…'}</div>`;return}
 const D=MC.d,now=Date.now();let h='';
 if(MC.view==='live'){
  if(D.live){const L=D.live;h+=`<div class="mc-card mc-score"><div class="mc-tag ${L.st==='live'?'on':''}"><i></i>${L.st==='live'?'Live now':'Paused'}</div><div class="mc-comp">${e3(L.comp)}${L.round?' · '+e3(L.round):''}</div>
   <div class="mc-sb"><div>${chip(L.a)}</div><b>${e3(L.sa)}</b><span>–</span><b>${e3(L.sb)}</b><div>${chip(L.b)}</div></div><div class="mc-meta">${[L.label,L.ko?'Kick-off '+L.ko:'',L.note].filter(Boolean).map(e3).join(' · ')}</div></div>`}
  const games=D.sched.filter(x=>x.comp);const on=games.filter(x=>x.A<=now&&now<x.B&&!RES(x));const nx=games.find(x=>x.A>now);
  if(!D.live)h+=`<div class="mc-card mc-quiet"><b>No match is live right now</b><span>When a match starts, the score shows here and updates every 30 seconds.</span></div>`;
  on.forEach(x=>{h+=`<div class="mc-card mc-row now"><div class="mc-when"><b>On now</b><small>${x.timed?e3(x.st)+(x.en?' – '+e3(x.en):''):'All day'}</small></div><div class="mc-what"><b>${e3(x.ev)}</b><small>${e3(x.v)}</small></div></div>`});
  const tk=TK(now),tw=(x,k)=>SD(x)===k&&x.B>now,g1=games.filter(x=>tw(x,tk)),g2=games.filter(x=>SD(x)===tk+1);
  const grp=(lab,k,L,first)=>`<div class="mc-card mc-next"><div class="mc-lb">${lab}${L.some(x=>x.night)?' night':''} · ${fD(PKT(k,12))}${first&&L[0].A>now?' · starts in '+rel(L[0].A-now):''}</div>${L.map(x=>`<div class="mc-gr${RES(x)?' dn':x.A<=now?' on':''}"><b>${x.timed?e3(x.st)+(x.en?' – '+e3(x.en):''):'All day'}</b><span><strong>${e3(x.ev)}</strong><small>${e3(x.v)}</small>${RES(x)?`<em class="mc-won">${e3(WIN(RES(x)))}</em>`:''}</span></div>`).join('')}</div>`;
  if(g1.length)h+=grp(g1.some(x=>x.night)?'Tonight'.replace(' night',''):'Today',tk,g1,1).replace('Tonight night','Tonight');
  if(g2.length)h+=grp('Tomorrow',tk+1,g2,!g1.length);
  if(!g1.length&&!g2.length&&nx)h+=`<div class="mc-card mc-next"><div class="mc-lb">Next up · in ${rel(nx.A-now)}</div><h3>${e3(nx.ev)}</h3><div class="mc-meta">${fD(nx.A)}, ${nx.timed?e3(nx.st)+(nx.en?' – '+e3(nx.en):''):'All day'} · ${e3(nx.v)}</div></div>`;
  h+=`<button class="pill" data-mv="sched" style="margin-top:6px">See the full schedule</button>`;
  if(D.tM.length&&!ttDone(D))h+=`<div class="mc-lb" style="margin:22px 0 10px">Men's Table Tennis · the draw</div>`+ttDraw(D)+`<button class="pill" style="margin-top:12px" data-mc="sc" data-sp2="Table Tennis">See the league table</button>`;
  const fins=finCard(D,'Cricket')+finCard(D,'Football');if(fins)h+=`<div class="mc-lb" style="margin:22px 0 10px">The finals</div>`+fins;
  const rec=D.results.slice(-3).reverse(),scl=scLatest(D);if((rec.length||scl)&&!window.__rvHide)h+=`<div class="mc-lb" style="margin:22px 0 10px">Latest results</div>`+scl+rec.map(resRow).join('')}
 else if(MC.view==='sched'){h+=`<div class="mc-card mc-quiet"><b>How night games work</b><span>Night games start at 11:59 PM, during the night shift, and carry on after midnight. A game at 2 or 3 AM is listed under the same night as the game before it.</span></div>`;let day=null;const nxt=D.sched.find(x=>x.comp&&x.A>now);
  const tk=TK(now);D.sched.forEach(x=>{const k=SD(x);if(k!==day){day=k;h+=`<div class="mc-day${k===tk?' today':''}">${fD(PKT(k,12))}${k===tk?' · Today':k===tk+1?' · Tomorrow':''}</div>`}
   const R=game0=>0,rs=RES(x),done=x.B<=now||!!rs,live=x.A<=now&&now<x.B&&x.comp&&!rs,game=!!x.comp;
   h+=`<div class="mc-row${game?'':' bu'}${done?' done':''}${live?' now':''}"><div class="mc-when"><b>${x.timed?e3(x.st):game?'All day':''}</b><small>${x.en?'to '+e3(x.en):''}</small></div><div class="mc-what"><b>${e3(x.ev)}</b><small>${e3(x.v)}</small>${rs?`<em class="mc-won">${e3(WIN(rs))}</em>`:''}</div><div class="mc-st">${live?'<em class="on">On now</em>':x===nxt?'<em>Next</em>':done&&game?'<em class="d">Done</em>':''}</div></div>`})}
 else if(MC.view==='res'){h+=D.results.length?D.results.slice().reverse().map(resRow).join(''):`<div class="mc-empty">No results yet. Scores appear here as soon as each match ends.</div>`}
 else if(MC.view==='sc')h+=scView(D);
 else{h+=`<div class="mc-houses">${HSN.map(x=>`<button data-h="${x}" class="${x===MC.h?'on':''}" style="--hc:${HSC[x][0]};--hk:${HSC[x][1]}">${x}</button>`).join('')}</div>`;
  const mine=D.lineups.filter(x=>x.h===MC.h);const by={};mine.forEach(x=>{(by[x.comp]=by[x.comp]||{fin:false,g:{}});(by[x.comp].g[x.g]=by[x.comp].g[x.g]||[]).push(x);if(x.fin)by[x.comp].fin=true});
  const ORD=['Cricket','Football','Tug of War','Escalation Desk','Badminton',"Women's Badminton","Men's Badminton",'Table Tennis',"Women's Table Tennis","Men's Table Tennis",'Chess','Carrom','Snakes & Ladders'];const oi=k=>{const i=ORD.indexOf(k);return i<0?99:i};const tr=x=>/captain/i.test(x.t)?0:/colour/i.test(x.t)?1:2;Object.values(by).forEach(o=>Object.values(o.g).forEach(a=>a.sort((p,q)=>tr(p)-tr(q))));const ks=Object.keys(by).sort((a,b)=>oi(a)-oi(b));h+=ks.length?`<div class="mc-lus">${ks.map(k=>`<div class="mc-card mc-lu"><div class="mc-luh"><b>${e3(k)}</b><em class="${by[k].fin?'f':''}">${k==='House squad'?by[k].g.Main.length+' members':by[k].fin?'Final line-up':'Draft'}</em></div>${['Main','Substitutes','Reserves'].filter(g=>by[k].g[g]).map(g=>`<div class="mc-g"><small>${g}</small><div>${by[k].g[g].map(x=>`<span class="${x.t?'tg':''}">${e3(x.n)}${x.t?`<i>${e3(x.t)}</i>`:''}</span>`).join('')}</div></div>`).join('')}</div>`).join('')}</div>`
   :`<div class="mc-empty">No line-ups for ${MC.h} House yet. They show here as soon as the House submits them.</div>`}
 if(window.__rvHide&&(MC.view==='res'||MC.view==='sc'))h=`<div class="mc-card mc-quiet">${window.__rvWait}</div>`;
 mcB.innerHTML=h;
 if(MC.view==='sched'&&!MC.jumped&&D.sched.length){MC.jumped=1;const t=mcB.querySelector('.mc-day.today')||(mcB.querySelector('.mc-row em:not(.d)')||{}).closest?.('.mc-row');if(t){let p=t;if(!t.classList.contains('mc-day')){p=t.previousElementSibling;while(p&&!p.classList.contains('mc-day'))p=p.previousElementSibling;p=p||t}requestAnimationFrame(()=>{mcB.scrollTop=p.offsetTop-mcB.offsetTop-8})}}}

/* ---------- scorecards: Football & Cricket, with player stats (sheet tabs 'Football Card' & 'Cricket Card') ---------- */
const OB=x=>{const m=String(x||'').match(/^(\d+)(?:\.(\d))?$/);return m?(+m[1])*6+(+(m[2]||0)):0};
const OV=b=>Math.floor(b/6)+(b%6?'.'+b%6:'');
const isOut=o=>o&&!/^(not ?out|no|dnb|retired)/i.test(o);
const EXT=n=>/^(extras?|own ?goals?)$/i.test(n);
const T0=x=>String(x??'').trim(),NV=x=>{const v=parseFloat(T0(x));return isNaN(v)?null:v};
const MNO=(x,rd)=>{if(/final/i.test(T0(rd))||/final/i.test(T0(x)))return 7;const d=T0(x).match(/\d+/);return d?+d[0]:T0(x)};
const HOF=(lu,sp,n)=>(lu.find(x=>x.comp===sp&&x.n.toLowerCase()===n.toLowerCase())||{}).h||null;
const isFin=m=>m.no===7||/final/i.test(m.rd);
const mName=m=>isFin(m)?'Final':'Match '+m.no;
const winOf=(w,a,b,x,y)=>{const h=hn(w);if(h&&(h===a||h===b))return h;if(/^(draw|tie|no result)/i.test(T0(w)))return 'Draw';return x==null||y==null?null:x>y?a:y>x?b:'Draw'};
function fbBuild(fm,fe,lu){const ev=fe.map(r=>({m:MNO(r[0]),h:hn(r[1]),t:T0(r[2]).toLowerCase()||'goal',n:T0(r[3]),as:T0(r[4])})).filter(e=>e.m&&e.h);
 const isG=e=>e.t==='goal'||e.t==='own goal',rows=[],add=(m,h,n,k)=>{let r=rows.find(x=>x.m===m&&x.h===h&&x.n.toLowerCase()===n.toLowerCase());if(!r){r={m,h,n,g:0,a:0,sv:0,yc:0,rc:0,pom:false};rows.push(r)}if(k==='pom')r.pom=true;else r[k]++};
 ev.forEach(e=>{if(e.n&&e.t!=='own goal')add(e.m,e.h,e.n,e.t==='goal'?'g':/yellow/.test(e.t)?'yc':/red/.test(e.t)?'rc':'sv');if(e.as&&e.t==='goal')add(e.m,e.h,e.as,'a')});
 const M=fm.map(r=>{const no=MNO(r[0],r[1]),a=hn(r[2]),b=hn(r[5]);if(!a||!b||a===b)return null;const E=ev.filter(e=>e.m===no);let x=NV(r[3]),y=NV(r[4]);
  if(x!=null||y!=null||E.some(isG)){const c=h=>E.filter(e=>isG(e)&&e.h===h).length;if(x==null)x=c(a);if(y==null)y=c(b)}
  const win=winOf(r[6],a,b,x,y),pn=T0(r[7]);let pom=null;if(pn){pom={n:pn,h:HOF(lu,'Football',pn)};if(pom.h)add(no,pom.h,pn,'pom')}
  return {no,rd:T0(r[1]),a,b,x,y,win,pom,ev:E}}).filter(Boolean).sort((p,q)=>p.no-q.no);
 return {rows,M}}
function ckBuild(cm,rows,lu){const M=[],tot=(no,H,o)=>{const L=rows.filter(r=>r.m===no&&r.h===H);if(!L.length)return null;return {r:L.reduce((s,r)=>s+r.r,0),w:L.filter(r=>!EXT(r.n)&&isOut(r.out)).length,o:rows.filter(r=>r.m===no&&r.h===o).reduce((s,r)=>s+OB(r.ov),0)}};
 const mk=(no,rd,a,b,A,B,w,pn)=>{const ta=tot(no,a,b),tb=tot(no,b,a),f=(T,t)=>T[0]!=null?{r:T[0],w:T[1],o:T[2]}:t;const x=f(A,ta),y=f(B,tb),cp=rows.find(r=>r.m===no&&r.pom);let pom=cp?{n:cp.n,h:cp.h}:null;
  if(pn&&!pom){pom={n:pn,h:HOF(lu,'Cricket',pn)};if(pom.h){const e=rows.find(r=>r.m===no&&r.h===pom.h&&r.n.toLowerCase()===pn.toLowerCase());if(e)e.pom=true;else rows.push({m:no,h:pom.h,n:pn,r:0,b:0,f4:0,s6:0,out:'',bat:false,ov:'',rg:0,w:0,ct:0,pom:true})}}
  M.push({no,rd,a,b,x,y,win:winOf(w,a,b,x&&x.r,y&&y.r),nr:/^no result/i.test(T0(w)),pom,card:!!(ta||tb)})};
 cm.forEach(r=>{const a=hn(r[2]),b=hn(r[6]);if(a&&b&&a!==b)mk(MNO(r[0],r[1]),T0(r[1]),a,b,[NV(r[3]),NV(r[4]),OB(T0(r[5]))],[NV(r[7]),NV(r[8]),OB(T0(r[9]))],r[10],T0(r[11]))});
 [...new Set(rows.map(r=>r.m))].forEach(no=>{if(M.some(m=>m.no===no))return;const L=rows.filter(r=>r.m===no),hs=[...new Set(L.map(r=>r.h))];if(hs.length===2)mk(no,(L.find(r=>r.rd)||{}).rd||'',hs[0],hs[1],[null],[null],'','')});
 return {rows,M:M.sort((p,q)=>(+p.no||99)-(+q.no||99))}}
/* league table: football 3/1/0 then goal difference, goals, head-to-head; cricket 2/1/0 then net run rate */
function ttBuild(tm){return tm.map(r=>{const a=hn(r[2]),b=hn(r[5]);if(!a||!b||a===b)return null;const x=NV(r[3]),y=NV(r[4]);return {no:MNO(r[0],r[1]),rd:T0(r[1]),a,b,x,y,win:winOf(r[6],a,b,x,y)}}).filter(Boolean).sort((p,q)=>p.no-q.no)}
/* men's table tennis: draw, pairs, results */
const ttDone=D=>D.tM.some(m=>isFin(m)&&m.win);
function ttDraw(D){const pr=h=>{const x=D.tP.find(q=>q.h===h);return x?`<small>${x.n.map(e3).join(' & ')}</small>`:''},f=D.tM.find(isFin);
 const row=(m,l)=>`<div class="tt-r"><span class="tt-n">${l}</span><div class="${m.win===m.a?'w':m.win?'l':''}">${chip(m.a)}${pr(m.a)}</div><b>${m.x!=null&&m.y!=null?m.x+'–'+m.y:m.win?'W/O':'vs'}</b><div class="${m.win===m.b?'w':m.win?'l':''}">${chip(m.b)}${pr(m.b)}</div></div>`;
 return `<div class="mc-card tt-c">${D.tM.filter(m=>!isFin(m)).map(m=>row(m,'M'+m.no)).join('')}${f?row(f,'Final'):'<div class="tt-f"><b>Final</b> 1st vs 2nd on the table, same night</div>'}</div><div class="sc-key">Men's doubles. Starts 11:59 PM sharp. A pair not ready gives a walkover.</div>`}
function table(M,sp){const fo=sp==='Football',W=fo?3:2,T=HSN.map(h=>({h,p:0,w:0,d:0,l:0,pt:0,f:0,ag:0,ob:0,oa:0}));const L=M.filter(m=>!isFin(m)&&m.win);
 L.forEach(m=>[[m.a,m.x,m.y],[m.b,m.y,m.x]].forEach(([h,x,y])=>{const t=T.find(q=>q.h===h);t.p++;if(m.win==='Draw'){t.d++;t.pt++}else if(m.win===h){t.w++;t.pt+=W}else t.l++;
  if(fo||sp==='Table Tennis'){if(x!=null&&y!=null){t.f+=x;t.ag+=y}}else if(x&&y&&x.o&&y.o&&!m.nr){t.f+=x.r;t.ob+=x.o;t.ag+=y.r;t.oa+=y.o}}));
 T.forEach(t=>t.df=fo||sp==='Table Tennis'?t.f-t.ag:t.ob&&t.oa?t.f/(t.ob/6)-t.ag/(t.oa/6):null);
 const h2=(p,q)=>{const m=L.find(m=>(m.a===p.h&&m.b===q.h)||(m.a===q.h&&m.b===p.h));return !m||m.win==='Draw'?0:m.win===p.h?-1:1};
 const tt=sp==='Table Tennis';if(tt)T.forEach(t=>{const G=T.filter(q=>q.pt===t.pt).map(q=>q.h);t.hh=L.filter(m=>m.win===t.h&&G.includes(m.a)&&G.includes(m.b)).length});
 T.sort((p,q)=>q.pt-p.pt||(tt?q.hh-p.hh:0)||(q.df||0)-(p.df||0)||(fo?q.f-p.f||h2(p,q):0));return {T,n:L.length}}
function tableCard(M,sp){const fo=sp==='Football',tt=sp==='Table Tennis',{T,n}=table(M,sp);
 return `<div class="mc-lb sc-h">${sp} league table</div><div class="mc-card sc-lt"><table class="sc-t"><thead><tr><th>#</th><th>House</th><th>P</th><th>W</th>${tt?'':`<th>${fo?'D':'T'}</th>`}<th>L</th><th>${fo||tt?'GD':'NRR'}</th><th>Pts</th></tr></thead><tbody>${T.map((t,i)=>`<tr class="${n>=6&&i<2?'q':''}"><td>${n?i+1:'–'}</td><td>${chip(t.h)}</td><td>${t.p}</td><td>${t.w}</td>${tt?'':`<td>${t.d}</td>`}<td>${t.l}</td><td>${fo||tt?(t.df>0?'+':'')+t.df:t.df==null?'–':(t.df>0?'+':'')+t.df.toFixed(2)}</td><td><b>${t.pt}</b></td></tr>`).join('')}</tbody></table><div class="sc-key">${n?n+' of 6 league matches counted. ':'The table fills in as soon as the first match result is entered. '}${tt?'Win 2, loss 0. Level on points: head-to-head, then game difference (GD).':fo?'Win 3, draw 1. Level on points: goal difference, then goals scored.':'Win 2, tie or no result 1. Level on points: net run rate (NRR).'} Top two play the final.</div></div>`}
const pomL=m=>m.pom?`<div class="sc-pom">⭐ Player of the match: <b>${e3(m.pom.n)}</b>${m.pom.h?' ('+m.pom.h+')':''}</div>`:'';
const RW=(I)=>I?I.r+(I.w!=null?'/'+I.w:''):'–';
function resLine(m,sp){if(!m.win)return '';if(m.win==='Draw')return `<div class="sc-res">${m.nr?'No result':sp==='Football'?'Match drawn':'Match tied'}</div>`;const d=sp==='Cricket'&&m.win===m.a&&m.x&&m.y?m.x.r-m.y.r:0;return `<div class="sc-res">🏆 ${m.win} won${d>0?` by ${d} run${d===1?'':'s'}`:''}</div>`}
function agg(rows,keyf){const A={};rows.filter(r=>!EXT(r.n)).forEach(r=>{const k=r.n.toLowerCase()+'|'+r.h;const o=A[k]=A[k]||{n:r.n,h:r.h,mp:new Set()};o.mp.add(r.m);keyf(o,r)});return Object.values(A).map(o=>(o.mp=o.mp.size,o))}
const pchip=h=>`<i class="sc-dot" style="background:${HSC[h][0]}"></i>`;
const top=(L,f,lab,fmt,sub)=>{const R=L.filter(x=>f(x)>0).sort((a,b)=>f(b)-f(a)||(sub?sub(a)-sub(b):0)).slice(0,5);return `<div class="mc-card sc-lead"><div class="mc-lb">${lab}</div>${R.length?R.map((x,i)=>`<div class="sc-lr${i?'':' one'}"><span class="sc-rk">${i+1}</span>${pchip(x.h)}<span class="sc-pn">${e3(x.n)}<small>${x.h}</small></span><b>${fmt(x)}</b></div>`).join(''):'<div class="sc-none">Nothing yet</div>'}</div>`};
function finCard(D,sp){const fx=D.sched.find(x=>new RegExp(sp+' final','i').test(x.ev)),fm=fx&&fx.ev.match(/(\w+)\s+(?:vs?\.?|v)\s+(\w+)/i),fa=fm&&hn(fm[1]),fb2=fm&&hn(fm[2]);
 if(!(fa&&fb2)||(sp==='Football'?D.fM:D.cM).some(m=>isFin(m)&&m.win))return '';return `<div class="mc-card mc-next sc-fin"><div class="mc-lb">The ${sp} final${fx.B>Date.now()?' · '+fD(fx.A)+', '+e3(fx.st):''}</div><div class="sc-vs">${chip(fa)}<span>vs</span>${chip(fb2)}</div><div class="mc-meta">${sp==='Football'?'Winner takes the Football title and the House Cup points.':'8 overs a side. Winner takes the Cricket title and the House Cup points.'}</div></div>`;}
function scLatest(D){return [['Football',D.fM],['Cricket',D.cM]].map(([sp,M])=>{const m=M.filter(x=>x.win).pop();if(!m)return '';const t=v=>sp==='Football'?(v==null?'–':v):RW(v),wa=m.win===m.a,wb=m.win===m.b;
 return `<div class="mc-card mc-res" data-mc="sc" data-sp2="${sp}" style="cursor:pointer"><div class="mc-comp">${sp} · ${mName(m)}</div><div class="mc-sb sm"><div class="${wa?'w':''}">${chip(m.a)}</div><b class="${wa?'w':''}">${t(m.x)}</b><span>–</span><b class="${wb?'w':''}">${t(m.y)}</b><div class="${wb?'w':''}">${chip(m.b)}</div></div>${resLine(m,sp)}${pomL(m)}<div class="mc-meta">Tap for the match record and league table</div></div>`}).join('')}
function scView(D){const sp=MC.sp;let h=`<div class="sc-sw">${['Football','Cricket','Table Tennis'].map(k=>`<button data-sp="${k}" class="${k===sp?'on':''}">${k}</button>`).join('')}</div>`;
 if(sp==='Table Tennis')return h+(D.tM.length?`<div class="mc-lb sc-h">Men's Table Tennis · the draw</div>`+ttDraw(D)+tableCard(D.tM,sp):'<div class="mc-empty">The table tennis draw is not entered yet.</div>');
 const fo=sp==='Football',rows=fo?D.fb:D.ck,M=(fo?D.fM:D.cM).filter(m=>m.win||!isFin(m));
 h+=finCard(D,sp)+tableCard(M,sp)+`<div class="mc-lb sc-h">Match records</div>`;
 if(!M.length)h+=`<div class="mc-empty">No ${sp.toLowerCase()} matches entered yet. Each match shows here with its score and winner.</div>`;
 if(fo){
  const side=(m,H)=>{const E=m.ev.filter(e=>e.h===H);return `<div class="sc-side"><div class="sc-sh">${chip(H)}</div>${E.length?E.map(e=>{const own=e.t==='own goal',g=own||e.t==='goal';return `<div class="sc-ev"><span>${g?'⚽':/yellow/.test(e.t)?'🟨':/red/.test(e.t)?'🟥':'🧤'} ${e3(e.n||(g?'Scorer not added':'Player not added'))}${own?' (own goal)':''}</span><em>${g&&!own&&e.as?'Assist: '+e3(e.as):e.t==='save'?'Save':''}</em></div>`}).join(''):'<div class="sc-none">No goals listed</div>'}</div>`};
  h+=M.map(m=>{const wa=m.win===m.a,wb=m.win===m.b,z=v=>v==null?'–':v;return `<div class="mc-card sc-m"><div class="mc-comp">${mName(m)}</div><div class="mc-sb sm"><div>${chip(m.a)}</div><b class="${wa?'w':''}">${z(m.x)}</b><span>–</span><b class="${wb?'w':''}">${z(m.y)}</b><div>${chip(m.b)}</div></div>${m.win?resLine(m,sp):'<div class="sc-pom">Result not added yet</div>'}${pomL(m)}${m.ev.length?`<div class="sc-two">${side(m,m.a)}${side(m,m.b)}</div>`:''}</div>`}).join('');
  if(!rows.length)return h;
  const P=agg(rows,(o,r)=>{['g','a','sv','yc','rc'].forEach(k=>o[k]=(o[k]||0)+r[k]);o.pom=(o.pom||0)+(r.pom?1:0)});
  P.forEach(x=>x.pts=x.g*3+x.a*2+x.sv+x.pom*3-x.yc-x.rc*3);
  return h+`<div class="mc-lb sc-h">Player of the tournament race</div><div class="sc-leads">`+top(P,x=>x.pts,'Top performers',x=>x.pts+' pts')+top(P,x=>x.g,'Golden boot · goals',x=>x.g,x=>x.mp)+top(P,x=>x.a,'Most assists',x=>x.a)+(P.some(x=>x.sv)?top(P,x=>x.sv,'Most saves',x=>x.sv):'')+`</div><div class="sc-key">Points: goal 3, assist 2, save 1, player of the match 3, yellow −1, red −3.</div>`}
 /* cricket */
 h+=M.map(m=>{const inn=(H,O,I)=>({H,I,L:rows.filter(r=>r.m===m.no&&r.h===H),bowl:rows.filter(r=>r.m===m.no&&r.h===O&&!EXT(r.n)&&(r.ov||r.w||r.rg))}),ov=I=>I&&I.o?OV(I.o)+' ov':'';
  const card=X=>`<div class="sc-inn"><div class="sc-ih">${chip(X.H)}<b>${RW(X.I)}</b><small>${ov(X.I)}</small></div><table class="sc-t"><thead><tr><th>Batting</th><th>R</th><th>B</th><th>4s</th><th>6s</th><th>SR</th></tr></thead><tbody>${X.L.filter(r=>!EXT(r.n)&&r.bat).map(r=>`<tr><td>${e3(r.n)}<small>${e3(r.out||'not out')}</small></td><td><b>${r.r}</b></td><td>${r.b||''}</td><td>${r.f4||''}</td><td>${r.s6||''}</td><td>${r.b?(r.r/r.b*100).toFixed(0):''}</td></tr>`).join('')}${X.L.filter(r=>EXT(r.n)).map(r=>`<tr class="x"><td>Extras</td><td><b>${r.r}</b></td><td colspan="4"></td></tr>`).join('')}</tbody></table>${X.bowl.length?`<table class="sc-t"><thead><tr><th>Bowling</th><th>O</th><th>R</th><th>W</th><th>Econ</th></tr></thead><tbody>${X.bowl.map(r=>`<tr><td>${e3(r.n)}<small>${r.h}</small></td><td>${e3(r.ov)}</td><td>${r.rg}</td><td><b>${r.w}</b></td><td>${OB(r.ov)?(r.rg/(OB(r.ov)/6)).toFixed(1):''}</td></tr>`).join('')}</tbody></table>`:''}</div>`;
  const sum=(H,I)=>`<div>${chip(H)}<b class="${m.win===H?'w':''}">${RW(I)}</b><small>${ov(I)}</small></div>`,head=`<div class="mc-comp">${mName(m)}</div><div class="sc-cs">${sum(m.a,m.x)}${sum(m.b,m.y)}</div>${m.win?resLine(m,sp):'<div class="sc-pom">Result not added yet</div>'}${pomL(m)}`;
  return m.card?`<details class="mc-card sc-m"><summary>${head}<span class="sc-tap">Tap for full scorecard</span></summary><div class="sc-two">${card(inn(m.a,m.b,m.x))}${card(inn(m.b,m.a,m.y))}</div></details>`:`<div class="mc-card sc-m">${head}</div>`}).join('');
 if(!rows.length)return h;
 const P=agg(rows,(o,r)=>{o.r=(o.r||0)+r.r;o.b=(o.b||0)+r.b;o.f4=(o.f4||0)+r.f4;o.s6=(o.s6||0)+r.s6;o.inn=(o.inn||0)+(r.bat?1:0);o.outs=(o.outs||0)+(isOut(r.out)?1:0);o.hs=Math.max(o.hs||0,r.r);o.w=(o.w||0)+r.w;o.bb=(o.bb||0)+OB(r.ov);o.rg=(o.rg||0)+r.rg;o.ct=(o.ct||0)+r.ct;o.pom=(o.pom||0)+(r.pom?1:0)});
 P.forEach(x=>{x.sr=x.b?x.r/x.b*100:0;x.ec=x.bb?x.rg/(x.bb/6):0;x.pts=x.r+x.f4+x.s6*2+x.w*20+x.ct*10+x.pom*10});
 h+=`<div class="mc-lb sc-h">Player of the tournament race</div><div class="sc-leads">`+top(P,x=>x.pts,'Top performers',x=>x.pts+' pts')+top(P,x=>x.r,'Most runs',x=>x.r+`<small>${x.b?'SR '+x.sr.toFixed(0):''}</small>`,x=>x.b)+top(P,x=>x.w,'Most wickets',x=>x.w+`<small>${x.bb?'Econ '+x.ec.toFixed(1):''}</small>`,x=>x.ec)+top(P,x=>x.s6,'Most sixes',x=>x.s6)+top(P,x=>x.ct,'Most catches',x=>x.ct)+`</div><div class="sc-key">Points: run 1, four +1, six +2, wicket 20, catch 10, player of the match 10.</div>`;
 return h}
function resRow(r){const A=parseFloat(r.sa),Bv=parseFloat(r.sb);const wa=A>Bv,wb=Bv>A;return `<div class="mc-card mc-res"><div class="mc-comp">${e3(r.comp)}${r.round?' · '+e3(r.round):''}</div><div class="mc-sb sm"><div class="${wa?'w':''}">${chip(r.a)}</div><b class="${wa?'w':''}">${e3(r.sa)}</b><span>–</span><b class="${wb?'w':''}">${e3(r.sb)}</b><div class="${wb?'w':''}">${chip(r.b)}</div></div>${r.note?`<div class="mc-meta">${e3(r.note)}</div>`:''}</div>`}
let mcTimer=0;
function openMC(v){if(v)MC.view=v;MC.jumped=0;document.body.classList.add('mc-open');mcEl.setAttribute('aria-hidden','false');mcRender();mcPull();clearInterval(mcTimer);mcTimer=setInterval(mcPull,30000);setTimeout(()=>{const b=mcEl.querySelector('.mc-seg .on');b&&b.focus({preventScroll:true})},50)}
function closeMC(){document.body.classList.remove('mc-open');mcEl.setAttribute('aria-hidden','true');clearInterval(mcTimer)}
document.addEventListener('click',e=>{const o=e.target.closest('[data-mc]');if(o){if(o.dataset.sp2)MC.sp=o.dataset.sp2;e.preventDefault();if(typeof map!=='undefined')map.classList.remove('on');openMC(o.dataset.mc);return}
 const v=e.target.closest('#mc [data-mv]');if(v){MC.view=v.dataset.mv;MC.jumped=0;mcB.scrollTop=0;mcRender();return}
 const sp=e.target.closest('#mc [data-sp]');if(sp){MC.sp=sp.dataset.sp;mcRender();return}
 const hb=e.target.closest('#mc [data-h]');if(hb){MC.h=hb.dataset.h;mcRender()}});
document.getElementById('mcBack').addEventListener('click',closeMC);
mcEl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const t=e.target.closest('.mc-seg [data-mv]');if(!t)return;const all=[...mcEl.querySelectorAll('.mc-seg [data-mv]')];const i=(all.indexOf(t)+(e.key==='ArrowRight'?1:-1)+all.length)%all.length;all[i].click();all[i].focus()}});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMC()});
mcPull();setInterval(()=>{if(!document.body.classList.contains('mc-open'))mcPull()},90000);

/* ---------- bottom bar: back / next / jump dots ---------- */
const navEl=document.getElementById('nav'),navT=document.getElementById('navT'),navN=document.getElementById('navN'),navD=document.getElementById('navD');
navD.innerHTML=NAVT.map((t,i)=>`<button data-go="${i}" aria-label="${e3(t)}" title="${e3(t)}"></button>`).join('');
const navDots=[...navD.children];
document.getElementById('navP').addEventListener('click',()=>window.__step&&window.__step(-1));
document.getElementById('navX').addEventListener('click',()=>window.__step&&window.__step(1));
const _onStop=window.__onStop;window.__onStop=k=>{_onStop(k);navT.textContent=NAVT[k];navN.textContent=String(k+1).padStart(2,'0')+' / '+NAVT.length;navDots.forEach((d,i)=>{d.classList.toggle('on',i===k);d.classList.toggle('past',i<k)});
 document.getElementById('navP').disabled=k===0;document.getElementById('navX').disabled=k===NAVT.length-1;document.getElementById('navX').querySelector('span').textContent=k===NAVT.length-1?'Done':'Next'};
window.__onStop(0);
