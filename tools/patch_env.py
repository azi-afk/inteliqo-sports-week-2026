B='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/'
def patch(f,pairs):
    s=open(B+f).read()
    for o,n in pairs:
        assert s.count(o)==1,(f,o[:80],s.count(o))
        s=s.replace(o,n)
    open(B+f,'w').write(s)

PERSON = r'''const smat={};const SM=c=>smat[c]||(smat[c]=new THREE.MeshLambertMaterial({color:c}));
const HAIR=[0x1a1110,0x2b1a12,0x3a2414,0x0e0e0e,0x4a2e1a];
const PG={leg:new THREE.CapsuleGeometry(.1,.5,4,10),torso:new THREE.CapsuleGeometry(.22,.36,4,14),arm:new THREE.CapsuleGeometry(.072,.44,4,8),head:new THREE.SphereGeometry(.2,22,16),hair:new THREE.SphereGeometry(.212,22,12,0,Math.PI*2,0,Math.PI*.5),hand:new THREE.SphereGeometry(.075,10,8),shoe:new THREE.BoxGeometry(.16,.1,.3),shorts:new THREE.CylinderGeometry(.24,.26,.26,16),neck:new THREE.CylinderGeometry(.075,.085,.14,10)};
const peeps=[];
function person(color,skin){const g=new THREE.Group();const sk=SM(skin??SKIN[(Math.random()*SKIN.length)|0]);const jer=SM(color);const dk=SM(color===0x1a1a1a?0x3b1660:0x1d0430);
 const legs=[],arms=[];
 for(const s of[-1,1]){const hip=new THREE.Group();hip.position.set(s*.12,.82,0);const l=new THREE.Mesh(PG.leg,sk);l.position.y=-.38;const sh=new THREE.Mesh(PG.shoe,SM(0xf7f5f0));sh.position.set(0,-.76,.05);hip.add(l,sh);g.add(hip);legs.push(hip)}
 const shorts=new THREE.Mesh(PG.shorts,dk);shorts.position.y=.88;g.add(shorts);
 const torso=new THREE.Mesh(PG.torso,jer);torso.position.y=1.24;torso.scale.set(1.12,1,.78);g.add(torso);
 for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.3,1.5,0);sh.rotation.z=s*.12;const a=new THREE.Mesh(PG.arm,jer);a.position.y=-.29;const h=new THREE.Mesh(PG.hand,sk);h.position.y=-.6;sh.add(a,h);g.add(sh);arms.push(sh)}
 const neck=new THREE.Mesh(PG.neck,sk);neck.position.y=1.66;g.add(neck);
 const head=new THREE.Mesh(PG.head,sk);head.position.y=1.84;g.add(head);
 const hair=new THREE.Mesh(PG.hair,SM(HAIR[(Math.random()*HAIR.length)|0]));hair.position.set(0,1.85,-.015);hair.rotation.x=-.25;g.add(hair);
 g.userData={arms,legs,ph:Math.random()*6.28,body:torso};peeps.push(g);return g}
function animPeeps(t,camP){for(const p of peeps){const u=p.userData;if(!u.wp){p.updateWorldMatrix(true,false);u.wp=new V3().setFromMatrixPosition(p.matrixWorld)}if(u.wp.distanceToSquared(camP)>16000)continue;const ph=u.ph;
 if(u.pose==='run'){const k=Math.sin(t*9+ph);u.legs[0].rotation.x=k*.65;u.legs[1].rotation.x=-k*.65;u.arms[0].rotation.x=-k*.7;u.arms[1].rotation.x=k*.7}
 else if(u.pose==='cheer'){u.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.z=s*(2.55+Math.sin(t*7+ph+i)*.25);a.rotation.x=0})}
 else if(u.pose==='pull'){u.arms.forEach(a=>{a.rotation.x=-1.35+Math.sin(t*4+ph)*.06;a.rotation.z=0});u.legs[0].rotation.x=.35;u.legs[1].rotation.x=-.25}
 else{u.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.x=Math.sin(t*1.6+ph+i*.6)*.09;a.rotation.z=s*(.12+Math.sin(t*1.1+ph)*.03)})}}}
'''
OLD_PERSON_START="function person(color,skin){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.9,2,6),M(color));"
s=open(B+'scene.js').read()
i=s.index(OLD_PERSON_START);j=s.index('\n',i)
old_person=s[i:j]
SKY = r'''
/* sky dome, far hills, drifting lights */
const sky=new THREE.Mesh(new THREE.SphereGeometry(2400,40,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 vP;void main(){float h=vP.y;vec3 hor=vec3(.165,.043,.278);vec3 zen=vec3(.03,.004,.06);vec3 c=mix(hor,zen,smoothstep(0.,.5,h));c+=vec3(.36,.1,.42)*exp(-max(h,0.)*6.)*.5;c+=vec3(.7,.38,.3)*exp(-abs(h-.01)*38.)*.22;float a=atan(vP.x,vP.z);c+=vec3(.18,.06,.3)*exp(-max(h,0.)*3.)*(.5+.5*sin(a*3.+1.))*.18;if(h<0.)c=hor;gl_FragColor=vec4(c,1.);}'}));
sky.renderOrder=-10;sky.frustumCulled=false;scene.add(sky);
const hills=new THREE.Group();scene.add(hills);
[[2050,420,0x23093b,1.3,7],[1780,300,0x16052a,2.2,3]].forEach(([R,H,col,amp,seed])=>{const t=tex(2048,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#fff';x.beginPath();x.moveTo(0,h);let y=h*.55;for(let i=0;i<=w;i+=8){const k=i/w*Math.PI*2;y=h*(.62-.22*amp*.5*(Math.sin(k*3+seed)*.5+Math.sin(k*7+seed*2)*.3+Math.sin(k*17+seed)*.12+Math.sin(k*41)*.05));x.lineTo(i,y)}x.lineTo(w,h);x.closePath();x.fill()});t.wrapS=THREE.RepeatWrapping;t.repeat.x=2;
 const m=new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,96,1,true),new THREE.MeshBasicMaterial({color:col,alphaMap:t,transparent:true,alphaTest:.5,side:THREE.BackSide,fog:false,depthWrite:false}));m.position.y=H/2-40;m.renderOrder=-9;hills.add(m)});
const FFN=narrow()?150:300;const ffMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uC:{value:new V3()},uPR:{value:1}},
 vertexShader:'uniform float uT;uniform vec3 uC;uniform float uPR;attribute float ph;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.35+ph)*2.5;p.y+=sin(uT*.6+ph*1.7)*.9;p.z+=cos(uT*.28+ph)*2.5;vec3 w=vec3(mod(p.x-uC.x,110.)-55.+uC.x,p.y,mod(p.z-uC.z,110.)-55.+uC.z);vec4 mv=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mv;float d=-mv.z;vA=(.5+.5*sin(uT*1.8+ph*3.))*smoothstep(58.,18.,d)*smoothstep(1.5,5.,d);gl_PointSize=uPR*clamp(110./d,1.5,8.);}',
 fragmentShader:'varying float vA;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,r);gl_FragColor=vec4(1.,.84,.45,a*a*vA);}'});
{const g=new THREE.BufferGeometry(),a=new Float32Array(FFN*3),ph=new Float32Array(FFN);for(let i=0;i<FFN;i++){a[i*3]=Math.random()*110;a[i*3+1]=1+Math.random()*13;a[i*3+2]=Math.random()*110;ph[i]=Math.random()*6.28}
 g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('ph',new THREE.BufferAttribute(ph,1));const ff=new THREE.Points(g,ffMat);ff.frustumCulled=false;scene.add(ff)}

/* string lights along the course */
{const SPN=14,segs=Math.floor(FINISH_T*L/SPN),bul=[],wire=[],posts=[];const busy=(t0,t1,side)=>t0<dT(36)||STOPS.some(st=>(st.k==='sport'||st.k==='board')&&st.side===side&&t1>st.t-dT(4)&&t0<st.t+dT(48))||GANTRIES.some(([gt])=>t1>gt-dT(16)&&t0<gt+dT(26));
 for(const side of[-1,1]){const off=side*(HW+3.2);for(let i=0;i<segs;i++){const t0=i*SPN/L,t1=(i+1)*SPN/L;if(busy(t0,t1,side))continue;const a=at(t0,off,5.2),b=at(t1,off,5.2);posts.push(a.clone(),b.clone());
  let prev=null;for(let k=0;k<=10;k++){const q=k/10;const p=a.clone().lerp(b,q);p.y=5.15-1.1*4*q*(1-q);if(prev)wire.push(prev.x,prev.y,prev.z,p.x,p.y,p.z);prev=p;if(k>0&&k<10)bul.push(p.clone().setY(p.y-.16))}}}
 const BC=[0xffd27a,0xfff3d6,0xf2c230,0xd9b8ff];const bm=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,10,8),new THREE.MeshBasicMaterial({color:0xffffff}),bul.length);const m4=new THREE.Matrix4(),c=new THREE.Color();
 bul.forEach((p,i)=>{m4.makeTranslation(p.x,p.y,p.z);bm.setMatrixAt(i,m4);bm.setColorAt(i,c.setHex(BC[i%4]))});scene.add(bm);
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wire,3));scene.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x5a3a7a})));
 const pm=new THREE.InstancedMesh(new THREE.CylinderGeometry(.06,.08,5.2,6),lam(0x3b1660),posts.length);posts.forEach((p,i)=>{m4.makeTranslation(p.x,2.6,p.z);pm.setMatrixAt(i,m4)});scene.add(pm)}
'''
TREES_OLD="const cone=new THREE.InstancedMesh(new THREE.ConeGeometry(2.2,6,7),lam(0xffffff),n)"
TREES_NEW="const cone=new THREE.InstancedMesh(mergeGeometries([new THREE.ConeGeometry(2.4,3.4,9).translate(0,-1.3,0),new THREE.ConeGeometry(1.85,3,9).translate(0,.45,0),new THREE.ConeGeometry(1.25,2.5,9).translate(0,1.85,0)]),lam(0xffffff),n)"
patch('scene.js',[
 ("import {CSS3DRenderer,CSS3DObject} from 'three/addons/renderers/CSS3DRenderer.js';",
  "import {CSS3DRenderer,CSS3DObject} from 'three/addons/renderers/CSS3DRenderer.js';\nimport {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';"),
 (old_person, PERSON.strip()),
 ("scene.fog=new THREE.FogExp2(0x1a0530,.0042);","scene.fog=new THREE.FogExp2(0x2a0b47,.0042);"),
 ("t.anisotropy=8;","t.anisotropy=renderer.capabilities.getMaxAnisotropy();"),
 ("/* buildings with lit windows */", SKY.strip()+"\n\n/* buildings with lit windows */"),
 (TREES_OLD, TREES_NEW),
 # banners: sharper, unlit
 ("function banner(g,title,sub,y=9,w=14){const s=plane(w,w*.2,textTex(title,{w:1024,h:205,sub,size:110}),{mat:{emissive:0xffffff,emissiveIntensity:.3}});s.material.emissiveMap=s.material.map;",
  "function banner(g,title,sub,y=9,w=14){const bt=textTex(title,{w:2048,h:410,sub,size:220,bw:14});const s=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.2),new THREE.MeshBasicMaterial({map:bt}));"),
 # roadside signs sharper
 ("textTex(txt,{w:512,h:160,","textTex(txt,{w:1024,h:320,"),
 # crowd: smooth bodies and round heads
 ("bodies=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.3,.75,2,6),lam(0xffffff),n);heads=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(.25,0),lam(0xffffff),n);",
  "bodies=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.28,.7,4,12),new THREE.MeshLambertMaterial({color:0xffffff}),n);heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.22,14,10),new THREE.MeshLambertMaterial({color:0xffffff}),n);"),
 # poses
 ("pl.forEach((p,i)=>{if(i<4){","pl.forEach((p,i)=>{if(i<4){p.userData.pose='run';"),
 ("p.rotation.z=s*.38;p.rotation.y=s>0?-Math.PI/2:Math.PI/2;team.add(p);pulls.push(p)}",
  "p.rotation.z=s*.38;p.rotation.y=s>0?-Math.PI/2:Math.PI/2;p.userData.pose='pull';team.add(p);pulls.push(p)}"),
 ("f.rotation.y=s>0?Math.PI:0;g.add(f);","f.rotation.y=s>0?Math.PI:0;f.userData.pose='cheer';g.add(f);"),
 ("bow.rotation.y=-Math.PI/2;","bow.rotation.y=-Math.PI/2;bow.userData.pose=c<.4?'run':'';"),
 # frame updates
 ("animCrowd(time,camP);","animCrowd(time,camP);if(!RM)animPeeps(time,camP);sky.position.copy(camP);hills.position.set(camP.x,0,camP.z);ffMat.uniforms.uT.value=time;ffMat.uniforms.uC.value.copy(camP);ffMat.uniforms.uPR.value=renderer.getPixelRatio();"),
])
print('ok')
