import * as T from 'three';
import { christmasTrees, tableCenters } from './hall-navigation.js';

export function createHallFestivities(scene, register) {
  const dummy=new T.Object3D(), people=[];
  const robe=new T.MeshStandardMaterial({color:0x202129,roughness:.94});
  const skin=new T.MeshStandardMaterial({roughness:.8});
  const hairMat=new T.MeshStandardMaterial({roughness:.9});
  const bodies=new T.InstancedMesh(new T.CylinderGeometry(.24,.37,.83,10),robe,54);
  const legs=new T.InstancedMesh(new T.CylinderGeometry(.09,.11,.65,8),robe,108);
  const heads=new T.InstancedMesh(new T.SphereGeometry(.18,12,8),skin,54);
  const hair=new T.InstancedMesh(new T.SphereGeometry(.185,12,8,0,Math.PI*2,0,Math.PI*.58),hairMat,54);
  const arms=new T.InstancedMesh(new T.CapsuleGeometry(.085,.42,3,8),robe,108);
  const scarves=new T.InstancedMesh(new T.BoxGeometry(.12,.5,.07),new T.MeshStandardMaterial({roughness:.9}),54);
  const cups=new T.InstancedMesh(new T.CylinderGeometry(.07,.045,.15,8),new T.MeshStandardMaterial({color:0xb99a61,metalness:.65,roughness:.35}),54);
  for(const m of [bodies,legs,heads,hair,arms,scarves,cups]){scene.add(m);m.castShadow=m.receiveShadow=true;}
  tableCenters.forEach((x,house)=>{for(const side of [-1,1])for(const z of [-26,-23,-15,-12,-4,0])people.push({x:x+side*1.95,y:.94,z,angle:-side*Math.PI/2,house});});
  for(let i=0;i<6;i++)people.push({x:-10+i*4,y:1.65,z:-42.8,angle:0,house:i%4});
  function put(m,i,x,y,z,sx=1,sy=1,sz=1,angle=0){dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(0,angle,0);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);}
  for(const [i,p]of people.entries()){
    put(bodies,i,p.x,p.y+.38,p.z,1,1,1,p.angle);
    for(const side of [-1,1])put(legs,i*2+(side===1?1:0),p.x+Math.cos(p.angle)*side*.15+Math.sin(p.angle)*.17,p.y-.44,p.z-Math.sin(p.angle)*side*.15+Math.cos(p.angle)*.17);
    heads.setColorAt(i,new T.Color([0xd5ad89,0xb88762,0x80563e,0xc29473][i%4]));hair.setColorAt(i,new T.Color([0x28201d,0x563923,0xb0915b,0x67422c][i%4]));
    put(scarves,i,p.x+Math.sin(p.angle)*.24,p.y+.57,p.z+Math.cos(p.angle)*.24,1,1,1,p.angle);scarves.setColorAt(i,new T.Color([0x315544,0x822e2d,0xb0923e,0x345576][p.house]));
  }
  function updatePeople(t){for(const[i,p]of people.entries()){
    const turn=p.angle+Math.sin(t*.4+i*2)*.15;
    put(heads,i,p.x,p.y+1.01,p.z,1,1.15,1,turn);put(hair,i,p.x,p.y+1.06,p.z,1,1.12,1,turn);
    for(const side of [-1,1]){const lift=side===1?Math.max(0,Math.sin(t*.6+i*1.3))*.18:0,x=p.x+Math.cos(p.angle)*side*.28+Math.sin(p.angle)*.13,z=p.z-Math.sin(p.angle)*side*.28+Math.cos(p.angle)*.13;put(arms,i*2+(side===1?1:0),x,p.y+.5+lift,z,1,1,1,p.angle);if(side===1)put(cups,i,x,p.y+.82+lift,z);}
  }for(const m of [heads,hair,arms,cups])m.instanceMatrix.needsUpdate=true;}
  updatePeople(0);
  const trees=[],decor=new T.Group();scene.add(decor);
  const leaf=new T.MeshStandardMaterial({color:0x254737,roughness:1});
  const red=new T.MeshStandardMaterial({color:0x9d2028,metalness:.3,roughness:.35});
  const gold=new T.MeshStandardMaterial({color:0xc8a158,metalness:.55,roughness:.35});
  const lampMat=new T.MeshBasicMaterial({color:0xffd28c,toneMapped:false});
  christmasTrees.forEach(({x,z,r,h},index)=>{
    const tree=register(new T.Group(),'圣诞树','层叠的常青枝叶、红金饰球和暖色灯串装点礼堂。魔法雪花在触及长桌前消散。');trees.push(tree);
    for(let k=0;k<7;k++){const mesh=new T.Mesh(new T.ConeGeometry(r*(1-k*.115),h*.32,16),leaf);mesh.position.set(x,1+k*h*.105,z);mesh.castShadow=true;tree.add(mesh);}
    const balls=new T.InstancedMesh(new T.SphereGeometry(.085,8,6),index%2?red:gold,55),lights=new T.InstancedMesh(new T.SphereGeometry(.035,6,4),lampMat,85);tree.add(balls,lights);
    for(const[m,count]of [[balls,55],[lights,85]])for(let i=0;i<count;i++){const f=i/count,a=i*2.4,radius=r*(1-f)*.88;put(m,i,x+Math.cos(a)*radius,.65+f*h*.83,z+Math.sin(a)*radius);}
    const star=new T.Mesh(new T.OctahedronGeometry(.22),gold);star.position.set(x,h*.91,z);tree.add(star);
  });
  const garlands=new T.InstancedMesh(new T.SphereGeometry(.33,7,5),leaf,144);decor.add(garlands);
  const ornaments=new T.InstancedMesh(new T.SphereGeometry(.12,8,6),red,48);decor.add(ornaments);
  for(let i=0;i<144;i++){const side=i<72?-1:1,k=i%72,z=-39+k*.78,y=11+Math.sin(k*.28)*.55;put(garlands,i,side*16.2,y,z,1,1,1.5);if(i%3===0)put(ornaments,i/3,side*15.95,y-.2,z);}
  const ice=new T.InstancedMesh(new T.ConeGeometry(.075,.75,6),new T.MeshStandardMaterial({color:0xc5e1e5,transparent:true,opacity:.62,roughness:.2}),48);decor.add(ice);for(let i=0;i<48;i++){dummy.position.set(i<24?-16:16,17.5,-38+i%24*2.2);dummy.rotation.set(Math.PI,0,0);dummy.scale.setScalar(.6+(i%5)*.2);dummy.updateMatrix();ice.setMatrixAt(i,dummy.matrix);}
  const positions=new Float32Array(1200*3);for(let i=0;i<1200;i++){positions[i*3]=Math.sin(i*41)*16;positions[i*3+1]=4+(i%97)/97*25;positions[i*3+2]=-42+(i%113)/113*59;}
  const snowGeo=new T.BufferGeometry();snowGeo.setAttribute('position',new T.BufferAttribute(positions,3));const snowMat=new T.PointsMaterial({color:0xddeeff,size:.065,transparent:true,opacity:.65,depthWrite:false});snowMat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('void main() {','varying float snowFade; void main() { snowFade=smoothstep(4.,7.,position.y);');s.fragmentShader=s.fragmentShader.replace('void main() {','varying float snowFade; void main() {').replace('#include <opaque_fragment>','diffuseColor.a*=snowFade;\n#include <opaque_fragment>');};const snow=new T.Points(snowGeo,snowMat);decor.add(snow);
  return {setTheme(theme){decor.visible=theme==='christmas';trees.forEach(g=>g.visible=decor.visible);},update(t){updatePeople(t);for(let i=0;i<1200;i++){positions[i*3+1]=4+((i%97)/97*25-t*.65%25+25)%25;positions[i*3]=Math.sin(i*41)*16+Math.sin(t*.3+i)*.12;}snowGeo.attributes.position.needsUpdate=true;}};
}
