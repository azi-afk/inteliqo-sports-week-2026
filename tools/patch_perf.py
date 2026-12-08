B='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/'
s=open(B+'scene.js').read()
i=s.index("function person(color,skin){");j=s.index("function animPeeps(")
k=s.index("\n",s.index("else{u.arms.forEach",j))
NEW=r'''const VC=new THREE.MeshLambertMaterial({vertexColors:true});const gcache={};const _mm=new THREE.Matrix4();
function vcol(geo,hex,m){const g=geo.clone();if(m)g.applyMatrix4(m);const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let q=0;q<n;q++){a[q*3]=c.r;a[q*3+1]=c.g;a[q*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
const T=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
function pgeo(key,make){return gcache[key]||(gcache[key]=make())}
function person(color,skin){const g=new THREE.Group();const sk=skin??SKIN[(Math.random()*SKIN.length)|0];const hr=HAIR[(Math.random()*HAIR.length)|0];const dk=color===0x1a1a1a?0x3b1660:0x1d0430;
 const legG=pgeo('l'+sk,()=>mergeGeometries([vcol(PG.leg,sk,T(0,-.38,0)),vcol(PG.shoe,0xf7f5f0,T(0,-.76,.05))]));
 const armG=pgeo('a'+color+'_'+sk,()=>mergeGeometries([vcol(PG.arm,color,T(0,-.29,0)),vcol(PG.hand,sk,T(0,-.6,0))]));
 const bodyG=pgeo('b'+color+'_'+sk+'_'+hr,()=>mergeGeometries([vcol(PG.shorts,dk,T(0,.88,0)),vcol(PG.torso,color,T(0,1.24,0).multiply(new THREE.Matrix4().makeScale(1.12,1,.78))),vcol(PG.neck,sk,T(0,1.66,0)),vcol(PG.head,sk,T(0,1.84,0)),vcol(PG.hair,hr,T(0,1.85,-.015).multiply(new THREE.Matrix4().makeRotationX(-.25)))]));
 const legs=[],arms=[];const body=new THREE.Mesh(bodyG,VC);g.add(body);
 for(const s of[-1,1]){const hip=new THREE.Group();hip.position.set(s*.12,.82,0);hip.add(new THREE.Mesh(legG,VC));g.add(hip);legs.push(hip)}
 for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.3,1.5,0);sh.rotation.z=s*.12;sh.add(new THREE.Mesh(armG,VC));g.add(sh);arms.push(sh)}
 g.userData={arms,legs,ph:Math.random()*6.28,body};peeps.push(g);return g}
function animPeeps(t,camP){for(const p of peeps){const u=p.userData;if(!u.wp){p.updateWorldMatrix(true,false);u.wp=new V3().setFromMatrixPosition(p.matrixWorld)}const d2=u.wp.distanceToSquared(camP);const vis=d2<90000;if(p.visible!==vis)p.visible=vis;if(RM||d2>16000)continue;const ph=u.ph;
 if(u.pose==='run'){const k=Math.sin(t*9+ph);u.legs[0].rotation.x=k*.65;u.legs[1].rotation.x=-k*.65;u.arms[0].rotation.x=-k*.7;u.arms[1].rotation.x=k*.7}
 else if(u.pose==='cheer'){u.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.z=s*(2.55+Math.sin(t*7+ph+i)*.25);a.rotation.x=0})}
 else if(u.pose==='pull'){u.arms.forEach(a=>{a.rotation.x=-1.35+Math.sin(t*4+ph)*.06;a.rotation.z=0});u.legs[0].rotation.x=.35;u.legs[1].rotation.x=-.25}
 else{u.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.x=Math.sin(t*1.6+ph+i*.6)*.09;a.rotation.z=s*(.12+Math.sin(t*1.1+ph)*.03)})}}}'''
s=s[:i]+NEW+s[k:]
o="if(!RM)animPeeps(time,camP);"
assert s.count(o)==1
s=s.replace(o,"animPeeps(time,camP);")
open(B+'scene.js','w').write(s)
print('ok')
