import * as T from 'three';
import {castleStairs} from './layout.js';

export function createNightLighting(scene, buildings) {
  const group = new T.Group(); scene.add(group);
  const glowCanvas = document.createElement('canvas'); glowCanvas.width = glowCanvas.height = 64;
  const ctx = glowCanvas.getContext('2d'), gradient = ctx.createRadialGradient(32,32,0,32,32,32);
  gradient.addColorStop(0,'#fff4cf'); gradient.addColorStop(.12,'#ffd489'); gradient.addColorStop(.35,'#ffab4538'); gradient.addColorStop(1,'#ffab4500');
  ctx.fillStyle=gradient; ctx.fillRect(0,0,64,64);
  const glowMap=new T.CanvasTexture(glowCanvas), flames=[];
  const brass=new T.MeshStandardMaterial({color:0x66503a,metalness:.65,roughness:.5});
  const flameMaterial=new T.MeshBasicMaterial({color:0xffd898,toneMapped:false});
  function lamp(x,y,z,owner) {
    const lantern=new T.Group(); lantern.position.set(x,y,z); group.add(lantern);
    const pole=new T.Mesh(new T.CylinderGeometry(.055,.09,1.45,6),brass); pole.position.y=.72; lantern.add(pole);
    const cap=new T.Mesh(new T.ConeGeometry(.28,.25,4),brass); cap.position.y=1.95; lantern.add(cap);
    const flame=new T.Mesh(new T.SphereGeometry(.13,8,6),flameMaterial); flame.scale.y=1.6; flame.position.y=1.65; lantern.add(flame);
    const halo=new T.Sprite(new T.SpriteMaterial({map:glowMap,color:0xffd69a,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})); halo.position.y=1.65; halo.scale.setScalar(2.1); lantern.add(halo);
    flames.push({lantern,halo,owner});
  }
  for(let x=-6;x<=18;x+=4)for(const z of [16.7,21.3])lamp(x,1,z,'bridge');
  for(let x=21;x<=49;x+=7)lamp(x,1,26.8,'courtyard');
  lamp(32,1,36.5,'gate');lamp(40,1,36.5,'gate');
  const route=castleStairs;
  for(let j=1;j<route.length;j++)for(let k=0;k<4;k++){const a=new T.Vector3(...route[j-1]),b=new T.Vector3(...route[j]),p=a.clone().lerp(b,k/4),side=new T.Vector3(b.z-a.z,0,a.x-b.x).normalize().multiplyScalar(1.7);lamp(p.x+side.x,p.y+.35,p.z+side.z,'boathouse');}
  for(const x of [-45.3,-30.7])for(const z of [58,64,70])lamp(x,-23.6,z,'boathouse');
  const lights=[[-34,6,25,170,22,'hall'],[-23,7,8,100,22,'astronomy'],[36,5,38,150,20,'gate'],[7,4,19,95,19,'bridge'],[-38,-19,56,130,22,'boathouse']].map(([x,y,z,power,distance,owner])=>{
    const light=new T.PointLight(0xffbd70,0,distance,2);light.position.set(x,y,z);group.add(light);return{light,power,owner};
  });
  const moonCanvas=document.createElement('canvas');moonCanvas.width=moonCanvas.height=128;
  const mc=moonCanvas.getContext('2d'), haze=mc.createRadialGradient(64,64,13,64,64,64);
  haze.addColorStop(0,'#b9cfff65');haze.addColorStop(1,'#b9cfff00');mc.fillStyle=haze;mc.fillRect(0,0,128,128);
  mc.fillStyle='#dce4ee';mc.beginPath();mc.arc(64,64,14,0,Math.PI*2);mc.fill();
  mc.fillStyle='#8495aa45';for(let i=0;i<12;i++){mc.beginPath();mc.arc(64+Math.sin(i*8)*9,64+Math.cos(i*5)*10,1+i%3,0,Math.PI*2);mc.fill();}
  const moon=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(moonCanvas),fog:false,transparent:true,depthWrite:false,toneMapped:false}));
  moon.position.set(-100,120,-360);moon.scale.set(75,75,1);scene.add(moon);
  let strength=0;
  return {
    setLight(mode){strength=mode==='night'?1:mode==='dusk'?.5:0;group.visible=strength>0;moon.visible=mode==='night';},
    update(t,isolated){group.visible=strength>0&&!isolated;moon.visible=strength===1&&!isolated;
      for(const [i,{lantern,halo,owner}]of flames.entries()){lantern.visible=buildings.get(owner).visible;halo.material.opacity=strength*(.72+Math.sin(t*2.1+i*1.7)*.08);}
      for(const {light,power,owner}of lights)light.intensity=buildings.get(owner).visible?power*strength:0;
    }
  };
}
