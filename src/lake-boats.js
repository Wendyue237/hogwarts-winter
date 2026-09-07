import * as T from 'three';
import { lake } from './layout.js';
export function createLakeBoats(parent){
  const group=new T.Group();parent.add(group);const boats=[];
  const timber=new T.MeshStandardMaterial({color:0x69452d,roughness:.75,side:T.DoubleSide});
  const cloak=new T.MeshStandardMaterial({color:0x18222a,roughness:1});const face=new T.MeshStandardMaterial({color:0xa68969,roughness:1});
  const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32);grad.addColorStop(0,'#fff4ce');grad.addColorStop(.12,'#ffc778');grad.addColorStop(.35,'#ffb94855');grad.addColorStop(1,'#ffb94800');ctx.fillStyle=grad;ctx.fillRect(0,0,64,64);const glow=new T.CanvasTexture(c);
  const flame=new T.MeshBasicMaterial({color:0xffca75,toneMapped:false});
  for(let i=0;i<6;i++){
    const boat=new T.Group();boat.position.set(-57+i*19,lake.level+.35,90+(i%3)*15);boat.rotation.y=.1*Math.sin(i*4);group.add(boat);
    const hull=new T.SphereGeometry(1,20,12,0,Math.PI*2,Math.PI/2,Math.PI/2);hull.scale(1.5,1,3.4);boat.add(new T.Mesh(hull,timber));
    for(const z of [-1.6,0,1.6]){const seat=new T.Mesh(new T.BoxGeometry(2.5,.16,.4),timber);seat.position.set(0,-.1,z);boat.add(seat);}
    for(const z of [-1,1])for(const x of [-.55,.55]){const body=new T.Mesh(new T.ConeGeometry(.35,.9,8),cloak);body.position.set(x,.32,z);boat.add(body);const head=new T.Mesh(new T.SphereGeometry(.21,10,8),face);head.position.set(x,.9,z);boat.add(head);}
    const post=new T.Mesh(new T.CylinderGeometry(.055,.065,2.5,8),timber);post.position.set(0,1,-2.1);boat.add(post);
    const lamp=new T.Mesh(new T.SphereGeometry(.2,10,8),flame);lamp.scale.y=1.5;lamp.position.set(0,2.3,-2.1);boat.add(lamp);const halo=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false}));halo.position.copy(lamp.position);halo.scale.setScalar(3.5);lamp.add(halo);halo.position.set(0,0,0);
    const light=new T.PointLight(0xffbd75,0,9,2);light.position.copy(lamp.position);boat.add(light);boats.push({boat,light,lamp,i});
  }
  return{setLight(mode){for(const b of boats){b.light.intensity=mode==='night'?80:mode==='dusk'?24:0;b.lamp.visible=mode!=='day';}},update(t){for(const{boat,i,light}of boats){boat.position.y=lake.level+.35+Math.sin(t*.7+i*2)*.12;boat.rotation.z=Math.sin(t*.6+i)*.025;boat.rotation.x=Math.cos(t*.5+i)*.016;}}};
}
