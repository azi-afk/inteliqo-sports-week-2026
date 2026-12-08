B='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/'
def patch(f,pairs):
    s=open(B+f).read()
    for o,n in pairs:
        assert s.count(o)==1,(f,o[:80],s.count(o))
        s=s.replace(o,n)
    open(B+f,'w').write(s)

FINALE=r'''
/* ---------------- finale: Inteliqo statue, ball, fireworks ---------------- */
const FIN_T=STOPS[STOPS.length-1].t;
const statue=new THREE.Group();statue.position.copy(at(FIN_T+dT(44),-1.2,0));statue.lookAt(at(FIN_T,CAMOFF,0));scene.add(statue);
const goldM=new THREE.MeshStandardMaterial({color:0xf2c230,metalness:.8,roughness:.3,emissive:0x5a3c00,emissiveIntensity:.7});
{const a=cyl(4.4,4.8,.9,0x2e0848,40);a.position.y=.45;const b=cyl(3.5,3.8,.9,0x3b0f5c,40);b.position.y=1.35;const r=new THREE.Mesh(new THREE.TorusGeometry(3.62,.09,8,64),goldM);r.rotation.x=Math.PI/2;r.position.y=1.82;statue.add(a,b,r);
 const mono=box(5.4,6.6,1.1,0x1d0430);mono.position.y=5.1;statue.add(mono);
 for(const [w,h,x,y] of [[5.7,.2,0,8.4],[5.7,.2,0,1.8],[.2,6.8,-2.75,5.1],[.2,6.8,2.75,5.1]]){const f=new THREE.Mesh(new THREE.BoxGeometry(w,h,1.22),goldM);f.position.set(x,y,0);statue.add(f)}
 const plate=new THREE.Mesh(new THREE.PlaneGeometry(4.4,.86),new THREE.MeshBasicMaterial({map:textTex('SPORTS WEEK 2026',{w:1024,h:200,bg:'#1d0430',fg:'#f2c230',border:false,size:120})}));plate.position.set(0,2.9,.56);statue.add(plate);
 const lg=document.querySelector('#top .id img');if(lg)new THREE.TextureLoader().load(lg.src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();const im=t.image,w=4.5,h=Math.min(3.4,w*im.height/im.width);for(const s of[1,-1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,5.7,s*.565);if(s<0)m.rotation.y=Math.PI;statue.add(m)}});
 const bowl=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.4,0],[.26,.3],[.3,.6],[1.1,1.25],[1.25,1.4],[0,1.15]].map(([x,y])=>new THREE.Vector2(x,y)),28),goldM);bowl.position.y=8.5;statue.add(bowl);
 const sg=glow(26,0x9b6be0,.32);sg.position.y=5;statue.add(sg)}
const restP=new V3(),ballP=new V3();
let msgMesh=null;function makeMsg(){if(msgMesh)return;const t=tex(2048,560,(x,w,h)=>{x.clearRect(0,0,w,h);if('fontStretch' in x)x.fontStretch='condensed';x.textAlign='center';x.textBaseline='middle';const L1='MAY THE BEST HOUSE WIN';let s=240;x.font=`900 ${s}px ${FONT}`;while(x.measureText(L1).width>w-140){s-=8;x.font=`900 ${s}px ${FONT}`}x.shadowColor='rgba(242,194,48,.65)';x.shadowBlur=46;x.fillStyle='#f2c230';x.fillText(L1,w/2,h*.4);x.shadowBlur=0;x.fillText(L1,w/2,h*.4);x.fillStyle='#ece3ff';x.font=`600 56px "JetBrains Mono", monospace`;x.fillText("YOU'VE RUN THE WHOLE COURSE · SEE YOU ON THE FIELD",w/2,h*.83)});
 msgMesh=new THREE.Mesh(new THREE.PlaneGeometry(30,30*560/2048),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:0}));msgMesh.position.set(0,18.5,0);msgMesh.renderOrder=5;msgMesh.scale.setScalar(narrow()?.55:1);statue.add(msgMesh)}
const FW_N=1500,fwG=new THREE.BufferGeometry(),fwP=new Float32Array(FW_N*3),fwC=new Float32Array(FW_N*3),fwV=new Float32Array(FW_N*3),fwB=new Float32Array(FW_N*3),fwL=new Float32Array(FW_N),fwL0=new Float32Array(FW_N);let fwI=0,fwAct=0;
for(let i=0;i<FW_N;i++)fwP[i*3+1]=-999;fwG.setAttribute('position',new THREE.BufferAttribute(fwP,3));fwG.setAttribute('color',new THREE.BufferAttribute(fwC,3));
const fw=new THREE.Points(fwG,new THREE.PointsMaterial({size:1.1,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));fw.frustumCulled=false;scene.add(fw);
const FWC=[[0xf2c230,0xfff2b0],[0x9b6be0,0xe6dbff],[0xf7f5f0,0xf2c230],[0xff4d6d,0xf2c230],[0x7c3fd1,0xf2c230]];
function burst(c){const pair=FWC[(Math.random()*FWC.length)|0].map(h=>new THREE.Color(h));const n=160,sp=7+Math.random()*4;for(let k=0;k<n;k++){const i=fwI;fwI=(fwI+1)%FW_N;const u=Math.random()*2-1,th=Math.random()*6.283,r=Math.sqrt(1-u*u),s=sp*(.85+Math.random()*.3);
 fwV[i*3]=r*Math.cos(th)*s;fwV[i*3+1]=u*s;fwV[i*3+2]=r*Math.sin(th)*s;fwP[i*3]=c.x;fwP[i*3+1]=c.y;fwP[i*3+2]=c.z;const col=k%3?pair[0]:pair[1];fwB[i*3]=col.r;fwB[i*3+1]=col.g;fwB[i*3+2]=col.b;fwL[i]=fwL0[i]=1.3+Math.random()*.9}fwAct=3}
const rk=[],rkG=new THREE.BufferGeometry(),rkP=new Float32Array(30);for(let i=0;i<10;i++)rkP[i*3+1]=-999;rkG.setAttribute('position',new THREE.BufferAttribute(rkP,3));
const rkPts=new THREE.Points(rkG,new THREE.PointsMaterial({size:1.6,map:glowTex,color:0xfff2c8,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));rkPts.frustumCulled=false;scene.add(rkPts);
function launch(){if(rk.length>=10)return;const x=(Math.random()*2-1)*(narrow()?9:15);const b=statue.localToWorld(new V3(x,13+Math.random()*10,-3-Math.random()*8));const a=statue.localToWorld(new V3(x*.35,2,-2));rk.push({a,b,t:0})}
function stepFX(dt){for(let i=rk.length-1;i>=0;i--){const r=rk[i];r.t+=dt/.65;if(r.t>=1){burst(r.b);rk.splice(i,1)}}for(let i=0;i<10;i++){const r=rk[i];if(r){const e=1-Math.pow(1-r.t,2);rkP[i*3]=r.a.x+(r.b.x-r.a.x)*e;rkP[i*3+1]=r.a.y+(r.b.y-r.a.y)*e;rkP[i*3+2]=r.a.z+(r.b.z-r.a.z)*e}else rkP[i*3+1]=-999}rkG.attributes.position.needsUpdate=true;
 if(fwAct<=0)return;fwAct-=dt;const dr=Math.pow(.35,dt);for(let i=0;i<FW_N;i++){if(fwL[i]<=0)continue;fwL[i]-=dt;const k=Math.max(0,fwL[i]/fwL0[i]);fwV[i*3+1]-=4.2*dt;fwV[i*3]*=dr;fwV[i*3+1]*=dr;fwV[i*3+2]*=dr;fwP[i*3]+=fwV[i*3]*dt;fwP[i*3+1]+=fwV[i*3+1]*dt;fwP[i*3+2]+=fwV[i*3+2]*dt;const f=k*k*(.75+.25*Math.random());fwC[i*3]=fwB[i*3]*f;fwC[i*3+1]=fwB[i*3+1]*f;fwC[i*3+2]=fwB[i*3+2]*f;if(fwL[i]<=0)fwP[i*3+1]=-999}fwG.attributes.position.needsUpdate=true;fwG.attributes.color.needsUpdate=true}
let finShow=false,finClock=0,nextBurst=0,msgO=0;
function finale(pt,dt,time){const u=clamp((tCur-(FIN_T-dT(30)))/dT(30),0,1),e=u*u*(3-2*u);
 if(e>0){statue.updateMatrixWorld();restP.set(0,10.15,0);statue.localToWorld(restP);ballP.copy(pt).lerp(restP,e);ballP.y+=Math.sin(e*Math.PI)*7;pacer.position.copy(ballP);pg.position.copy(ballP)}
 pg.scale.setScalar(4*(1+e*1.4+(finShow?Math.sin(time*3)*.12:0)));
 if(u>.995&&!finShow){finShow=true;finClock=0;nextBurst=.3;makeMsg();if(started)cheer()}
 if(u<.9&&finShow)finShow=false;
 if(finShow){finClock+=dt;if(!RM&&finClock>=nextBurst){launch();if(finClock<2.6&&Math.random()<.5)launch();nextBurst+=finClock<3?.5:1+Math.random()*.7}}
 if(msgMesh){msgO=damp(msgO,finShow&&finClock>.8?1:0,3,dt);msgMesh.material.opacity=msgO;msgMesh.visible=msgO>.01}
 stepFX(dt)}
'''
patch('scene.js',[
 ("/* ---------------- pacer light + confetti ---------------- */\nconst pacer=new THREE.Mesh(new THREE.SphereGeometry(.3,16,12),basic(0xfff2b0));const pg=glow(4,0xf2c230,1);scene.add(pacer,pg);",
  "/* ---------------- pacer light + confetti ---------------- */\nconst pacer=new THREE.Mesh(new THREE.SphereGeometry(.3,16,12),basic(0xfff2b0));const pg=glow(4,0xf2c230,1);scene.add(pacer,pg);"+FINALE),
 ("pacer.position.copy(pt);pg.position.copy(pt);","pacer.position.copy(pt);pg.position.copy(pt);finale(pt,dt,time);"),
 ("const freeZone=t=>t&&t.closest&&t.closest('#dossier,#map,#spMenu,#tabs,#sport');",
  "const freeZone=t=>t&&t.closest&&t.closest('#dossier,#map,#spMenu,#tabs,#sport,#mc,#nav');"),
 ("const blocked=()=>document.body.classList.contains('dz-open')||$('#map').classList.contains('on');",
  "const blocked=()=>document.body.classList.contains('dz-open')||document.body.classList.contains('mc-open')||$('#map').classList.contains('on');"),
 ("function stepBy(d){const base=(tgt!==null&&Math.abs(sNow()-tgt)>.02)?tgt:curStop();const t=clamp(base+d,0,N-1);if(t===base)return;window.__jump(t)}",
  "function stepBy(d){const base=(tgt!==null&&Math.abs(sNow()-tgt)>.02)?tgt:curStop();const t=clamp(base+d,0,N-1);if(t===base)return;window.__jump(t)}\nwindow.__step=d=>{if(!started){if(d>0)window.__go(0);return}stepBy(d)};"),
 ("const vis=d2<90000;","const vis=d2<48400;"),
])
s=open(B+'scene.js').read()
assert 'function damp' in s or 'const damp' in s, 'no damp'
print('ok')
