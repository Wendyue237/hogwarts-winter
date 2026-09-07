import * as T from 'three';
import { terrainHeight, lake } from './layout.js';

export function createFlying({scene,camera,controls,canvas,buildings,onStart,onExit}) {
  const rig=new T.Group();camera.add(rig);scene.add(camera);rig.visible=false;
  const wood=new T.MeshStandardMaterial({color:0x503525,roughness:.8});
  const scales=document.createElement('canvas');scales.width=scales.height=128;const sc=scales.getContext('2d');sc.fillStyle='#45515a';sc.fillRect(0,0,128,128);for(let row=0;row<16;row++)for(let col=0;col<16;col++){sc.fillStyle=(row+col)%3?'#303b43':'#53606a';sc.beginPath();sc.ellipse(col*8+(row%2)*4,row*8,3.8,5,0,0,Math.PI*2);sc.fill();}const scaleMap=new T.CanvasTexture(scales);scaleMap.wrapS=scaleMap.wrapT=T.RepeatWrapping;scaleMap.repeat.set(3,3);
  const skin=new T.MeshStandardMaterial({map:scaleMap,bumpMap:scaleMap,bumpScale:.045,color:0x9cabb7,roughness:.68,metalness:.15});
  const feather=new T.MeshStandardMaterial({color:0xc3b8a0,roughness:1,side:T.DoubleSide});
  const membrane=new T.MeshStandardMaterial({color:0x4b3940,roughness:.8,side:T.DoubleSide});
  const horn=new T.MeshStandardMaterial({color:0xa69879,roughness:.65});
  const models=new Map(),wings=[];
  function sphere(g,x,y,z,sx,sy,sz,mat){const m=new T.Mesh(new T.SphereGeometry(1,12,8),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);g.add(m);return m;}
  function rod(g,a,b,r,mat){const d=new T.Vector3().subVectors(b,a),m=new T.Mesh(new T.CylinderGeometry(r,r,d.length(),8),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(m);}
  for(const id of ['broom','thestral','dragon','owl']){
    const g=new T.Group();rig.add(g);models.set(id,g);
    if(id==='broom'){
      rod(g,new T.Vector3(.2,-.65,-.3),new T.Vector3(0,-.48,-2.7),.055,wood);
      for(const x of [-.22,.3]){sphere(g,x,-.63,-.85,.16,.12,.22,wood);rod(g,new T.Vector3(x*2,-1,-.2),new T.Vector3(x,-.63,-.85),.11,skin);}
      continue;
    }
    if(id!=='owl'){
      sphere(g,0,-1,-1.4,.45,.45,.9,skin);sphere(g,0,-.64,-2.1,.22,.55,.3,skin);sphere(g,0,-.38,-2.5,.24,.22,.44,skin);
      for(const x of [-.18,.18]){const h=new T.Mesh(new T.ConeGeometry(.09,.48,7),horn);h.position.set(x,-.12,-2.35);h.rotation.z=-x*2;g.add(h);}
      if(id==='dragon')for(let i=0;i<7;i++){const spike=new T.Mesh(new T.ConeGeometry(.09,.28,6),horn);spike.position.set(0,-.58+i*.04,-.7-i*.22);g.add(spike);}
      for(const x of [-.23,.23])rod(g,new T.Vector3(x,-.7,-.4),new T.Vector3(x*.6,-.4,-2.4),.018,wood);
    }
    for(const side of [-1,1]){
      const wing=new T.Group();wing.position.set(side*.35,-.8,-1);g.add(wing);wings.push({wing,side,id});
      if(id==='owl')for(let j=0;j<13;j++){const f=sphere(wing,side*(.18+j*.13),.03,-j*.065,.16,.045,.6-j*.017,feather);f.rotation.y=side*.35;}
      else{
        const shape=new T.Shape();shape.moveTo(0,0);shape.lineTo(side*1.2,-.3);shape.lineTo(side*2.6,.1);shape.quadraticCurveTo(side*1.6,.6,side*2,1.4);shape.quadraticCurveTo(side*.9,.7,side*.7,1.4);shape.lineTo(0,.8);
        const m=new T.Mesh(new T.ShapeGeometry(shape),membrane);m.rotation.x=-Math.PI/2;wing.add(m);
        for(const [x,z]of [[1.2,-.3],[2.6,.1],[2,1.4],[.7,1.4]])rod(wing,new T.Vector3(0,0,0),new T.Vector3(side*x,0,-z),.035,skin);
      }
    }
  }
  const panel=document.createElement('section');panel.id='flight-ui';panel.hidden=true;panel.innerHTML='<div class="flight-top"><strong>第一视角飞行</strong><button id="flight-exit">结束飞行 · Esc</button></div><div class="flight-bottom"><div class="flight-mounts"><button data-mount="broom">扫帚</button><button data-mount="thestral">夜骐</button><button data-mount="dragon">龙</button><button data-mount="owl">猫头鹰</button></div><p>拖动转向 · W/S 前后 · A/D 横移 · Q/E 降低/升高 · Shift 加速</p><span id="flight-status">准备起飞</span><div class="flight-touch"><button data-fly="KeyQ">下降</button><button data-fly="KeyA">←</button><button data-fly="KeyW">前进</button><button data-fly="KeyD">→</button><button data-fly="KeyE">上升</button></div></div>';document.body.appendChild(panel);
  let active=false,mount='broom',yaw=0,pitch=0,saved=null,drag=null,clock=0;const keys=new Set(),ray=new T.Raycaster();
  function choose(id){mount=id;for(const[k,g]of models)g.visible=k===id;panel.querySelectorAll('[data-mount]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mount===id)));}
  panel.querySelectorAll('[data-mount]').forEach(b=>b.onclick=()=>choose(b.dataset.mount));
  function stop(){if(!active)return;active=false;keys.clear();rig.visible=false;panel.hidden=true;document.body.classList.remove('first-flight');camera.position.copy(saved.position);camera.quaternion.copy(saved.rotation);camera.fov=saved.fov;camera.updateProjectionMatrix();controls.target.copy(saved.target);controls.enabled=true;onExit();}
  panel.querySelector('#flight-exit').onclick=stop;
  addEventListener('keydown',e=>{if(!active)return;if(e.code==='Escape'){e.preventDefault();stop();return;}if(['KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ShiftLeft','ShiftRight','ArrowUp','ArrowDown'].includes(e.code)){e.preventDefault();keys.add(e.code);}});
  addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{keys.clear();drag=null;});
  canvas.addEventListener('pointerdown',e=>{if(active){drag={x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);}});
  canvas.addEventListener('pointermove',e=>{if(active&&drag){yaw-=(e.clientX-drag.x)*.003;pitch=T.MathUtils.clamp(pitch-(e.clientY-drag.y)*.003,-1.2,1.2);drag={x:e.clientX,y:e.clientY};}});
  canvas.addEventListener('pointerup',()=>drag=null);canvas.addEventListener('pointercancel',()=>drag=null);
  panel.querySelectorAll('[data-fly]').forEach(b=>{b.onpointerdown=e=>{keys.add(b.dataset.fly);b.setPointerCapture(e.pointerId);};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.fly);});
  return {get active(){return active;},start(){if(active)return;onStart();saved={position:camera.position.clone(),rotation:camera.quaternion.clone(),target:controls.target.clone(),fov:camera.fov};active=true;controls.enabled=false;if(document.querySelector('[data-view="village"]')?.classList.contains('active')||(saved.position.x<-110&&saved.position.z>160))camera.position.set(-202,9,291);else camera.position.set(5,16,85);yaw=0;pitch=.05;camera.fov=65;camera.updateProjectionMatrix();rig.visible=true;panel.hidden=false;document.body.classList.add('first-flight');choose(mount);},stop,
    update(dt,animate){if(!active)return;if(animate)clock+=dt;camera.rotation.set(pitch,yaw,0,'YXZ');const speed=({broom:16,thestral:20,dragon:25,owl:13})[mount]*(keys.has('ShiftLeft')||keys.has('ShiftRight')?1.8:1);
      const local=new T.Vector3(Number(keys.has('KeyD'))-Number(keys.has('KeyA')),0,Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp')));local.applyQuaternion(camera.quaternion);local.y+=Number(keys.has('KeyE'))-Number(keys.has('KeyQ'));if(local.lengthSq()>0)local.normalize().multiplyScalar(speed*dt);
      let blocked=false;if(local.lengthSq()>0){ray.set(camera.position,local.clone().normalize());ray.far=local.length()+1.3;blocked=ray.intersectObjects([...buildings.values()].filter(g=>g.visible),true).length>0;const next=camera.position.clone().add(local);blocked ||= next.y<Math.max(lake.level+2,terrainHeight(next.x,next.z)+2)||next.y>160||Math.hypot(next.x,next.z)>430;if(!blocked)camera.position.copy(next);}
      rig.position.y=animate?Math.sin(clock*2)*.018:0;for(const{wing,side,id}of wings)wing.rotation.z=side*Math.sin(clock*(id==='owl'?4:2))*.23;
      panel.querySelector('#flight-status').textContent=blocked?'前方障碍 · 转向或升高':`高度 ${Math.round(camera.position.y-lake.level)} m · ${local.lengthSq()?Math.round(speed):0} m/s`;
    }};
}
