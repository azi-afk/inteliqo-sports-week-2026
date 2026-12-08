p='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/scene.js'
s=open(p).read()
a=s.find('let tCur=STOPS[0].t');b=s.find('function resize(){')
new=r'''let tCur=STOPS[0].t,tVel=0,last=performance.now(),runStart=0,stepAcc=0,prevCam=new V3(),spd=0,finished=false,passed=new Set();
const look=new V3(),lookS=new V3(),tmp=new V3(),fwd=new V3(),poiP=new V3();let lookInit=false,liftS=0,lastStage=-1,lastAt0=null,ftAvg=16,ftT=0,pr=renderer.getPixelRatio();
const txt=(el,v)=>{if(el._v!==v){el._v=v;el.textContent=v}};
const damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt));
const mapEl=$('#map'),mapMe=$('#mapme');
function frame(now){const raw=(now-last)/1000;const dt=Math.min(.05,raw);last=now;const time=now/1000;
 ftAvg=lerp(ftAvg,raw*1000,.05);ftT+=raw;if(ftT>2){ftT=0;if(ftAvg>24&&pr>1){pr=Math.max(1,pr-.25);renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight)}}
 const s=started?sNow():0;const tT=tFromS(s);
 if(RM){tCur=tT;tVel=0}else{const k=26,c=2*Math.sqrt(k),n=4,h=dt/n;for(let i=0;i<n;i++){tVel+=(k*(tT-tCur)-c*tVel)*h;tCur+=tVel*h}}
 const nar=narrow();let wsum=0,wmax=0,lift=0;poiP.set(0,0,0);
 for(const p of POI){const k=Math.exp(-Math.pow((tCur-p.t)/dT(p.kind==='set'?42:36),2));if(k<.001)continue;const lw=p.kind==='set'?(nar?.97:.92):(nar?.97:.62);const w=k*lw;poiP.addScaledVector(p.pos,w);if(p.kind==='set'&&nar)poiP.y-=5.5*w;wsum+=w;wmax=Math.max(wmax,w);if(p.kind==='set')lift+=k*(nar?8:6.5)}
 liftS=damp(liftS,lift,3,dt);
 const bob=RM?0:Math.sin(time*8.5)*Math.min(.09,spd*.003);
 const camP=at(tCur,CAMOFF,2.3+liftS+bob);
 if(!started&&!RM)camP.addScaledVector(RT(tCur),Math.sin(time*.3)*.6);
 cam.position.copy(camP);
 look.copy(at(tCur+dT(22),CAMOFF*.6,1.9));if(wsum>0){tmp.copy(poiP).multiplyScalar(1/wsum);look.lerp(tmp,Math.min(1,wmax))}
 if(!lookInit){lookS.copy(look);lookInit=true}else lookS.lerp(look,1-Math.exp(-(RM?30:5)*dt));cam.lookAt(lookS);
 const moved=camP.distanceTo(prevCam);prevCam.copy(camP);spd=damp(spd,moved/Math.max(dt,.001),4,dt);if(started&&spd>1.5){stepAcc+=moved;if(stepAcc>1.6){stepAcc=0;thump(Math.min(.22,spd*.012))}}
 const pt=at(tCur+dT(13),GOLDOFF,.55+(RM?0:Math.abs(Math.sin(time*5))*.25));pacer.position.copy(pt);pg.position.copy(pt);
 if(!RM)for(let i=0;i<beams.length;i++)beams[i].material.opacity=.045+Math.sin(time*2+i)*.012;
 animCrowd(time,camP);for(const a of anim){if(a.g.position.distanceToSquared(camP)<40000)a.f(time)}stepConf();
 cam.getWorldDirection(fwd);for(const b of boards){tmp.copy(b.o.position).sub(camP);const d=tmp.length(),front=tmp.dot(fwd)>0;const o=front?Math.round(clamp(1-(d-60)/50,0,1)*50)/50:0;if(b._o!==o){b._o=o;b.el.style.opacity=o;b.el.style.visibility=o<.02?'hidden':'visible';b.el.style.pointerEvents=o>.6?'auto':'none'}}
 const ki=Math.round(clamp(s,0,N-1)),stop=STOPS[ki],near=Math.abs(s-ki)<.32;
 txt(hud.k,(clamp(tCur/FINISH_T,0,1)*42.195).toFixed(3).padStart(6,'0'));txt(hud.s,String(stop.st+1).padStart(2,'0'));
 txt(hud.n,stop.k==='sport'&&stop.st===4?SP[stop.s].n:STAGES[stop.st]);hud.bar.style.transform=`scaleX(${clamp(tCur/STOPS[N-1].t,0,1).toFixed(4)})`;
 const kmps=spd*42.195/(FINISH_T*L);const pace=spd>.8?1/(kmps*60):0;
 txt(hud.p,pace>0&&pace<60?Math.floor(pace)+"'"+String(Math.floor(pace%1*60)).padStart(2,'0')+'"':'--:--');
 if(started){const e=Math.floor((now-runStart)/1000);txt(hud.t,String(Math.floor(e/60)).padStart(2,'0')+':'+String(e%60).padStart(2,'0'))}
 if(mapEl.classList.contains('on')){window.__mapProg(clamp(tCur,0,1));const [x,y]=window.__mapPt(tCur);mapMe.setAttribute('cx',x);mapMe.setAttribute('cy',y)}
 if(stop.st!==lastStage){lastStage=stop.st;document.querySelectorAll('#maplist [data-i]').forEach(el=>el.classList.toggle('cur',+el.dataset.st===stop.st))}
 const at0=started&&s<.35;if(at0!==lastAt0){lastAt0=at0;document.body.classList.toggle('at0',at0)}
 showSport(started&&stop.k==='sport'&&near?stop.s:null,stop.side);
 if(started)GANTRIES.forEach(([t],i)=>{if(i&&tCur>t&&!passed.has(i)){passed.add(i);cheer()}});
 if(started&&tCur>FINISH_T&&!finished){finished=true;confetti();cheer();whistle()}
 if(tCur<FINISH_T-.01)finished=false;
 if(S.ctx&&S.on&&now>cheerTill){let nr=0;GANTRIES.forEach(([t])=>{nr=Math.max(nr,1-Math.abs(tCur-t)/dT(60))});S.crowd.gain.setTargetAtTime(.05+clamp(nr,0,1)*.22,S.ctx.currentTime,.4)}
 renderer.render(scene,cam);css.render(scene,cam);requestAnimationFrame(frame)}

'''
s=s[:a]+new+s[b:]
def rep(o,n):
    global s
    assert o in s,o[:60]
    s=s.replace(o,n)
rep("g.lookAt(at(tc,0,0));builder(g);","g.lookAt(at(tc,0,0));const n0=anim.length;builder(g);for(let i=n0;i<anim.length;i++)anim[i]={f:anim[i],g};")
rep("function animCrowd(time,camPos){crowdPos.forEach((o,i)=>{const near=clamp(1-o.p.distanceTo(camPos)/60,0,1);","function animCrowd(time,camPos,all){crowdPos.forEach((o,i)=>{const dd=o.p.distanceTo(camPos);if(!all&&dd>140)return;const near=clamp(1-dd/60,0,1);")
rep("heads.setColorAt(i,c.setHex(SKIN[i%SKIN.length]))});scene.add(bodies,heads)}","heads.setColorAt(i,c.setHex(SKIN[i%SKIN.length]))});scene.add(bodies,heads)}\nsetTimeout(()=>animCrowd(0,new V3(),true));")
rep("const lamp=glow(5,0xf2c230,.5);scene.add(lamp);boards.push({s,o,el,legs,feet,lamp})","boards.push({s,o,el,legs,feet})")
rep("b.lamp.position.copy(base).setY(y+wh/2+.4);","")
open(p,'w').write(s)
print('ok')
