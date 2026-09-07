import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createProfessor } from './professors.js';
import { encounterNavigation, labTables, professorSpots } from './encounter-layout.js';

export function buildEncounter(id) {
  const potions=id==='potions';
  const scene=new T.Scene(), architecture=new T.Group(), objects=[], animations=[]; scene.add(architecture);
  scene.background=new T.Color(potions?0x192328:0x172131);
  scene.fog=new T.Fog(0x192328,32,80);
  let seed=819; const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const mat=(color,roughness=.8,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const stoneCanvas=document.createElement('canvas');stoneCanvas.width=stoneCanvas.height=512;const ctx=stoneCanvas.getContext('2d');
  ctx.fillStyle='#272c2f';ctx.fillRect(0,0,512,512);
  for(let y=0;y<512;y+=64)for(let x=-128;x<512;x+=128){const shade=70+Math.floor(random()*45);ctx.fillStyle=`rgb(${shade+15},${shade+10},${shade})`;ctx.fillRect(x+(y/64%2)*64+3,y+3,122,58);ctx.fillStyle='#ffffff15';ctx.fillRect(x+(y/64%2)*64+4,y+4,119,2);}
  for(let i=0;i<22000;i++){ctx.fillStyle=random()>.5?'#ffffff10':'#00000018';ctx.fillRect(random()*512,random()*512,2,2);}
  const tex=new T.CanvasTexture(stoneCanvas);tex.colorSpace=T.SRGBColorSpace;tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
  const stone=new T.MeshStandardMaterial({map:tex,bumpMap:tex,bumpScale:.15,roughness:.88,color:potions?0x989e9c:0xd6c8b3});
  const trim=mat(0x8b7e69),wood=mat(0x35271f),woodEdge=mat(0x584532),gold=mat(0xad8950,.32,.72),iron=mat(0x252c31,.37,.65),snow=mat(0xd0dce0,.95),glass=mat(0x416f80,.24,.25);
  const flame=new T.MeshBasicMaterial({color:new T.Color(1.55,.79,.3)});
  const wc=document.createElement('canvas');wc.width=wc.height=256;const wctx=wc.getContext('2d');wctx.fillStyle='#aa9580';wctx.fillRect(0,0,256,256);for(let i=0;i<2200;i++){wctx.strokeStyle=random()>.5?'#dfcab32c':'#24170f2b';const y=random()*256,x=random()*256;wctx.beginPath();wctx.moveTo(x,y);wctx.bezierCurveTo(x+45,y+random()*3,x+95,y-2,x+180,y);wctx.stroke();}const grain=new T.CanvasTexture(wc);grain.colorSpace=T.SRGBColorSpace;for(const m of[wood,woodEdge]){m.map=grain;m.bumpMap=grain;m.bumpScale=.045;}
  const cube=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,16,12);
  function mesh(g,geo,m,x=0,y=0,z=0){const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;g.add(o);return o;}
  function box(g,w,h,d,x,y,z,m=wood){let geo=cube;if(m===stone){geo=new T.BoxGeometry(w,h,d);const p=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(Math.abs(n.getX(i))>.5?p.getZ(i):p.getX(i))/4,(Math.abs(n.getY(i))>.5?p.getZ(i):p.getY(i))/4);return mesh(g,geo,m,x,y,z);}const o=mesh(g,geo,m,x,y,z);o.scale.set(w,h,d);return o;}
  function ball(g,x,y,z,s,m){const o=mesh(g,sphere,m,x,y,z);o.scale.set(...s);return o;}
  function cylinder(g,r,h,x,y,z,m=gold,top=r){return mesh(g,new T.CylinderGeometry(top,r,h,24),m,x,y,z);}
  function rod(g,a,b,r,m=gold){const v=new T.Vector3(...b).sub(new T.Vector3(...a)),o=cylinder(g,r,v.length(),...a,m);o.position.addScaledVector(v,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return o;}
  function tube(g,pts,r,m=trim){return mesh(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),40,r,8,false),m);}
  function ring(g,r,x,y,z,m=gold,rotation=0){const o=mesh(g,new T.TorusGeometry(r,.035,8,64),m,x,y,z);o.rotation.x=rotation;return o;}
  function batch(g){g.updateWorldMatrix(true,true);const inv=g.matrixWorld.clone().invert(),buckets=new Map();g.traverse(o=>{if(!o.isMesh)return;const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(inv.clone().multiply(o.matrixWorld));if(!buckets.has(o.material))buckets.set(o.material,[]);buckets.get(o.material).push(geo);});g.clear();for(const[m,geos]of buckets){mesh(g,mergeGeometries(geos),m);geos.forEach(g=>g.dispose());}}
  function register(title,description){const g=new T.Group();g.userData={title,description};scene.add(g);objects.push(g);return g;}
  function light(x,y,z,color,power,distance=25){const l=new T.PointLight(color,power,distance,2);l.position.set(x,y,z);scene.add(l);return l;}
  function spot(position,target,color,power){const l=new T.SpotLight(color,power,45,.95,.7,2);l.position.set(...position);l.target.position.set(...target);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.normalBias=.035;scene.add(l,l.target);}
  function arch(g,x,z,w,h,rot=0){const a=new T.Group();a.position.set(x,0,z);a.rotation.y=rot;g.add(a);for(const s of[-1,1]){cylinder(a,.21,h*.68,s*w/2,h*.34,0,trim);cylinder(a,.32,.2,s*w/2,.12,0,trim);cylinder(a,.29,.15,s*w/2,h*.67,0,trim);}tube(a,[[-w/2,h*.66,0],[-w*.39,h*.89,0],[0,h,0],[w*.39,h*.89,0],[w/2,h*.66,0]],.22);return a;}
  function label(g,text,x,y,z,w=1.5){const c=document.createElement('canvas');c.width=512;c.height=128;const cc=c.getContext('2d');cc.fillStyle='#d4c1a0';cc.fillRect(0,0,512,128);cc.strokeStyle='#614d35';cc.lineWidth=5;cc.strokeRect(9,9,494,110);cc.fillStyle='#382b22';cc.font='34px serif';cc.textAlign='center';cc.fillText(text,256,79);const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;mesh(g,new T.PlaneGeometry(w,w/4),new T.MeshStandardMaterial({map:texture,roughness:.9}),x,y,z);}
  function table(g,x,z,w,d){box(g,w,.18,d,x,1.3,z,woodEdge);box(g,w-.14,.13,d-.14,x,1.42,z,potions?trim:wood);for(const sx of[-1,1])for(const sz of[-1,1]){box(g,.17,1.2,.17,x+sx*(w/2-.2),.62,z+sz*(d/2-.2));ball(g,x+sx*(w/2-.2),.17,z+sz*(d/2-.2),[.17,.13,.17],woodEdge);}box(g,w-.4,.14,.13,x,.34,z);}
  function candle(g,x,y,z){cylinder(g,.075,.48,x,y+.24,z,mat(0xd9c9a6));cylinder(g,.16,.045,x,y,z);ball(g,x,y+.55,z,[.045,.12,.045],flame);}
  function shelves(side){const g=architecture,x=side*8;box(g,1,7,15,x,3.5,-2.7);for(let row=0;row<6;row++){box(g,1.4,.12,15,x,row*1.05+.45,-2.7,woodEdge);}for(let z=-10;z<5;z+=3)box(g,1.45,7,.13,x,3.5,z,woodEdge);}
  function bottles(g,placements){const palette=[0x437f74,0x9e7040,0x596a8b,0x774c56].map(c=>mat(c,.27,.15));const geometry=new T.LatheGeometry([[.07,0],[.14,.03],[.145,.26],[.12,.35],[.047,.41],[.047,.6],[.058,.61]].map(p=>new T.Vector2(...p)),14);const corkGeo=new T.CylinderGeometry(.058,.056,.055,10),labelGeo=new T.BoxGeometry(.19,.12,.012);const dummy=new T.Object3D();palette.forEach((m,index)=>{const ps=placements.filter((_,i)=>i%4===index),b=new T.InstancedMesh(geometry,m,ps.length),c=new T.InstancedMesh(corkGeo,woodEdge,ps.length),l=new T.InstancedMesh(labelGeo,mat(0xcbba94),ps.length);ps.forEach((p,i)=>{const scale=p.s||1;dummy.position.set(p.x,p.y,p.z);dummy.scale.setScalar(scale);dummy.rotation.set(0,p.rot||0,0);dummy.updateMatrix();b.setMatrixAt(i,dummy.matrix);dummy.position.y+=.62*scale;dummy.updateMatrix();c.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+.2*scale;dummy.position.x+=Math.sin(p.rot||0)*.14*scale;dummy.position.z+=Math.cos(p.rot||0)*.14*scale;dummy.updateMatrix();l.setMatrixAt(i,dummy.matrix);});b.castShadow=true;g.add(b,c,l);});}
  function books(g,placements){const palette=[0x603830,0x3a5151,0x686044,0x3c455d].map(c=>mat(c));const dummy=new T.Object3D();palette.forEach((m,index)=>{const ps=placements.filter((_,i)=>i%4===index),b=new T.InstancedMesh(cube,m,ps.length);ps.forEach((p,i)=>{dummy.position.set(p.x,p.y,p.z);dummy.rotation.set(0,p.rot||0,0);dummy.scale.set(p.w||.15,p.h||.6,.42);dummy.updateMatrix();b.setMatrixAt(i,dummy.matrix);});b.castShadow=true;g.add(b);});}
  function cauldron(g,x,z,s=1){const p=new T.Group();p.position.set(x,1.5,z);p.scale.setScalar(s);g.add(p);const geo=new T.LatheGeometry([[.28,.2],[.48,.24],[.65,.55],[.62,.85],[.46,1.04],[.49,1.1],[.43,1.1],[.41,1.01],[.52,.75],[.53,.5]].map(p=>new T.Vector2(...p)),32);mesh(p,geo,iron);ring(p,.47,0,1.09,0,iron,Math.PI/2);cylinder(p,.435,.02,0,1.02,0,mat(0x39776d,.22));for(const side of[-1,1]){ring(p,.16,side*.61,.8,0,iron);rod(p,[side*.35,.32,0],[side*.4,0,.1],.045,iron);}cylinder(p,.54,.09,0,.06,0,iron);ball(p,0,.16,0,[.23,.13,.23],flame);return [x,1.5+1.08*s,z];}
  function steam(sources){const count=sources.length*24,positions=new Float32Array(count*3),phases=Array.from({length:count},()=>random()),geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(positions,3));const c=document.createElement('canvas');c.width=c.height=64;const cc=c.getContext('2d'),gradient=cc.createRadialGradient(32,32,0,32,32,32);gradient.addColorStop(0,'#d5e8dd55');gradient.addColorStop(.5,'#d5e8dd22');gradient.addColorStop(1,'#d5e8dd00');cc.fillStyle=gradient;cc.fillRect(0,0,64,64);const p=new T.Points(geo,new T.PointsMaterial({map:new T.CanvasTexture(c),size:.9,transparent:true,depthWrite:false,opacity:.45}));scene.add(p);animations.push(t=>{for(let i=0;i<count;i++){const source=sources[i%sources.length],u=(phases[i]+t*.115)%1;positions[i*3]=source[0]+Math.sin(u*4+phases[i]*7)*u*.45;positions[i*3+1]=source[1]+u*1.8;positions[i*3+2]=source[2]+Math.cos(u*5+phases[i]*8)*u*.3;}geo.attributes.position.needsUpdate=true;});}

  // Stonework, real column depth and an uninterrupted central walking aisle.
  box(architecture,18,.35,21,0,-.2,-.5,stone);
  for(let z=-10;z<10;z+=1.25)box(architecture,17.7,.018,.026,0,.005,z,trim);
  {
    box(architecture,.65,10,21,-9,5,-.5,stone);box(architecture,.65,10,21,9,5,-.5,stone);if(potions)box(architecture,18,16,.65,0,8,-10.6,stone);
    else {
      const wall=new T.Shape();wall.moveTo(-9,0);wall.lineTo(9,0);wall.lineTo(9,16);wall.lineTo(-9,16);wall.closePath();
      const hole=new T.Path();hole.moveTo(-3,2);hole.lineTo(-3,8.5);hole.quadraticCurveTo(-2.8,10.8,0,12);hole.quadraticCurveTo(2.8,10.8,3,8.5);hole.lineTo(3,2);hole.closePath();wall.holes.push(hole);
      const wallGeo=new T.ExtrudeGeometry(wall,{depth:.65,bevelEnabled:false,curveSegments:24}),uv=wallGeo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/4,uv.getY(i)/4);mesh(architecture,wallGeo,stone,0,0,-10.9);
      const pane=new T.MeshStandardMaterial({color:0x254766,emissive:0x19345c,emissiveIntensity:.45,roughness:.35});box(architecture,6,10,.08,0,7,-10.85,pane);
      arch(architecture,0,-10.14,6,12.1);for(const x of [-1.5,0,1.5])rod(architecture,[x,2,-10.07],[x,10.5,-10.07],.055,iron);for(const y of[4,6,8])rod(architecture,[-3,y,-10.07],[3,y,-10.07],.045,iron);
    }
    box(architecture,18,16,.65,0,8,10,stone);
    const roof=new T.CylinderGeometry(9,9,21,48,1,true,0,Math.PI);roof.rotateZ(Math.PI/2);roof.rotateY(Math.PI/2);const roofMat=stone.clone();roofMat.side=T.DoubleSide;mesh(architecture,roof,roofMat,0,6.5,-.5);
    for(let z=-9;z<=9;z+=4.5)arch(architecture,0,z,17.5,potions?10:13);
    for(const side of[-1,1]){shelves(side);for(let z=-7;z<6;z+=4.5){arch(architecture,side*8.62,z,3,7.8,Math.PI/2);}}
    const chandelier=new T.Group();architecture.add(chandelier);ring(chandelier,2.1,0,6.8,1,gold,Math.PI/2);rod(chandelier,[0,6.8,1],[0,10.5,1],.055);for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.cos(a)*2.1,z=1+Math.sin(a)*2.1;candle(chandelier,x,6.8,z);rod(chandelier,[0,8.6,1],[x,6.8,z],.03);}
    light(0,6.2,1,0xffd6a0,potions?150:180);scene.add(new T.HemisphereLight(0xbdcbd6,0x373027,potions?.8:1));
    spot([0,8,5],[0,1,-5],0xffe0b4,potions?520:650);spot([-6,7,-7],[0,1,-4],0x9bbdda,potions?240:350);
  }

  if(potions){
    const supplies=register('魔药材料架','琥珀瓶、药草罐与手写标签沿地窖石壁排列。请沿中央或两侧通道靠近教授的实验台。'),bp=[];
    for(const side of[-1,1])for(let row=0;row<6;row++)for(let i=0;i<34;i++)bp.push({x:side*7.4,y:.53+row*1.05,z:-9.55+i*.42,s:.72+random()*.36,rot:-side*Math.PI/2});bottles(supplies,bp);
    const sources=[];
    for(const p of [...labTables,{x:0,z:-6.4,w:5.3,d:1.7}]){const g=register('坩埚与实验台','黑铁坩埚里缓缓升起蒸汽。瓶罐、量杯和翻开的课堂笔记摆在耐热石台上。');table(g,p.x,p.z,p.w,p.d);sources.push(cauldron(g,p.x===0?-.3:p.x,p.z,p.x===0?.62:.72));for(const s of[-1,1]){box(g,.62,.08,.45,p.x+s*1.1,1.56,p.z+.3,woodEdge);box(g,.58,.015,.41,p.x+s*1.1,1.61,p.z+.3,snow);}batch(g);bottles(g,[-1,1].flatMap(side=>[0,1].map(i=>({x:p.x+side*(.95+i*.33),y:1.52,z:p.z-.3,s:.68+i*.12}))));}
    steam(sources);label(architecture,'POTIONS · 魔药学',0,4.7,-10.2,3.6);
    const board=register('课堂黑板','今天的练习：观察药液的颜色变化，耐心控制搅拌与火候。');box(board,3.4,2,.12,0,3.55,-10.15,mat(0x26372f));label(board,'火候 · 顺序 · 耐心',0,3.6,-10.07,2.7);batch(board);
  } else {
    const library=register('校长的藏书','旧书沿塔楼两侧的深色书架向上延伸，青铜仪器与书页在暖光中留下细小反光。'),bp=[];
    for(const side of[-1,1])for(let row=0;row<6;row++)for(let i=0;i<62;i++)bp.push({x:side*7.43,y:.54+row*1.05+.36,z:-9.7+i*.23,rot:Math.PI/2,w:.14+random()*.07,h:.46+random()*.3});books(library,bp);
    const desk=register('校长办公桌','雕花木桌上摆着书卷与银器。桌后的高背椅面向来客，背后是缓慢旋转的天文仪器。');table(desk,0,-3.8,4.8,1.8);box(desk,4.5,.95,.15,0,.8,-2.95);for(let x=-1.8;x<=1.8;x+=.6){ring(desk,.28,x,.9,-2.84,gold);rod(desk,[x,.37,-2.84],[x,1.27,-2.84],.023);}box(desk,1.1,1.5,.18,0,1.9,-6.05,woodEdge);box(desk,1.1,.18,1.1,0,1.2,-5.65);arch(desk,0,-6.06,1.1,3);candle(desk,-1.9,1.53,-3.8);candle(desk,1.9,1.53,-3.8);for(let i=0;i<4;i++)box(desk,.75,.12,.5,.7,1.59+i*.12,-3.8,woodEdge);cylinder(desk,.19,.23,-.8,1.66,-3.5,iron);batch(desk);
    const instrument=register('天文仪器','多层黄铜轨道环绕深蓝星球，缓缓转动的轨迹映在后方石拱之间。');instrument.position.set(0,4.8,-8.3);ball(instrument,0,0,0,[1.5,1.5,1.5],glass);for(let i=0;i<12;i++){const a=i*Math.PI/6;tube(instrument,[[Math.sin(a)*1.5,-.15,Math.cos(a)*1.5],[Math.sin(a)*1.1,1.05,Math.cos(a)*1.1],[0,1.51,0]],.013,gold);}for(let i=0;i<3;i++){const orbit=ring(instrument,1.8+i*.22,0,0,0,gold);orbit.rotation.y=i*.7;orbit.rotation.x=i*.65;}batch(instrument);animations.push(t=>instrument.rotation.y=t*.075);for(const side of[-1,1])arch(architecture,side*2.9,-9.2,1.8,10.2);box(architecture,5.1,.22,2,0,2,-8.2,wood);for(let x=-2.4;x<=2.4;x+=.6)rod(architecture,[x,2.1,-7.2],[x,3,-7.2],.038,iron);rod(architecture,[-2.5,3,-7.2],[2.5,3,-7.2],.055,iron);
    const phoenix=register('福克斯','火红与金色的凤凰栖在黄铜架上，尾羽垂向石地。走近可以看到层叠的翼羽与轻轻转动的头部。');phoenix.position.set(5,0,-3.8);cylinder(phoenix,.58,.12,0,.1,0);cylinder(phoenix,.055,2.1,0,1.17,0);ring(phoenix,.55,0,1.9,0);rod(phoenix,[-.65,2.25,0],[.65,2.25,0],.06);const red=mat(0x9c3829),orange=mat(0xd38a39),bird=new T.Group();phoenix.add(bird);bird.position.y=2.65;ball(bird,0,0,0,[.28,.48,.24],red);ball(bird,0,.53,.05,[.19,.22,.19],orange);const beak=mesh(bird,new T.ConeGeometry(.08,.23,12),gold,0,.49,.26);beak.rotation.x=Math.PI/2;for(const s of[-1,1]){ball(bird,s*.13,.57,.17,[.022,.025,.018],iron);for(let i=0;i<8;i++){const feather=ball(bird,s*(.24+i*.018),-.07-i*.05,-.025-i*.025,[.07,.38,.04],i%3?red:orange);feather.rotation.z=s*.25;}for(let i=0;i<4;i++)tube(bird,[[s*.05,-.3,-.15],[s*(.1+i*.04),-.75,-.3],[s*(.14+i*.07),-1.5-i*.08,-.18]],.027,i%2?red:orange);}for(let i=0;i<4;i++)tube(bird,[[0,.68,0],[(i-1.5)*.07,.96,-.12]],.015,orange);batch(bird);animations.push(t=>bird.rotation.y=Math.sin(t*.4)*.09);light(3,4,-4,0xffbd7a,40,12);
  }
  batch(architecture);
  const names={snape:'西弗勒斯 · 斯内普',dumbledore:'阿不思 · 邓布利多'};
  const descriptions={snape:'黑袍教授守在实验台后，低头留意坩埚的变化，手中搅拌棒缓缓移动。点击「放大查看」观察人物的长发、衣领与细密纽扣。',dumbledore:'银须、半月眼镜与绣边长袍。邓布利多站在办公桌旁，身后的天文仪器徐徐转动，福克斯停在另一侧的栖架上。'};
  for(const p of professorSpots[id]){const npc=createProfessor(p.kind);npc.root.position.set(p.x,0,p.z);npc.root.rotation.y=p.rotation;npc.root.userData={title:names[p.kind],description:descriptions[p.kind]};scene.add(npc.root);objects.push(npc.root);animations.push(npc.update);}
  const navigation=encounterNavigation(id);
  return {scene,objects,...navigation,
    get start(){return innerWidth<600&&!potions?{...navigation.start,x:-1.4,z:7}:navigation.start;},
    exposure:potions?1.15:1.05,update(t){animations.forEach(fn=>fn(t));}};
}
