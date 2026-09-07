import * as T from 'three';

// Follow the landing and stair centerlines; linear segments do not cut across railings.
export const arrivalStages = [
  {name:'黑湖 · 提灯渡船',duration:22,points:[[-43,-23.6,143],[-48,-23.6,114],[-45,-23.6,88],[-42.7,-23.6,68]],boat:true},
  {name:'船屋 · 踏上木码头',duration:10,points:[[-44.5,-22,68],[-44.5,-22,56],[-44.5,-22,44.5],[-38,-22.1,44]]},
  {name:'临湖石阶 · 城堡入口',duration:24,points:[[-38,-22.1,44],[-46,-17.6,42],[-30,-11,36],[-48,-4.3,30],[-34,2.4,24]]},
];
export function sampleArrival(stage,t){
  const points=stage.points,lengths=points.slice(1).map((p,i)=>Math.hypot(...p.map((v,k)=>v-points[i][k]))),total=lengths.reduce((a,b)=>a+b,0);
  let d=T.MathUtils.clamp(t,0,1)*total;
  for(let i=0;i<lengths.length;i++){if(d<=lengths[i]||i===lengths.length-1)return points[i].map((v,k)=>T.MathUtils.lerp(v,points[i+1][k],d/lengths[i]));d-=lengths[i];}
}
export function createArrivalRoute({camera,controls,scene,reduced,onStart,onFinish,onCancel}){
  const panel=document.querySelector('#arrival-panel'),label=document.querySelector('#arrival-stage'),progress=document.querySelector('#arrival-progress'),veil=document.querySelector('#arrival-fade');
  let active=false,paused=false,index=0,elapsed=0,phase=0,saved=null;
  const targetCamera=new T.PerspectiveCamera(),look=new T.Vector3();
  const rig=new T.Group();camera.add(rig);scene.add(camera);rig.visible=false;
  const wood=new T.MeshStandardMaterial({color:0x614431,roughness:.82}),iron=new T.MeshStandardMaterial({color:0x262d2d,metalness:.6,roughness:.45});
  function part(geo,mat,x,y,z){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);rig.add(m);return m;}
  for(const x of [-.95,.95])part(new T.BoxGeometry(.14,.17,3.5),wood,x,-.9,-1.1);
  part(new T.BoxGeometry(1.9,.1,.4),wood,0,-.98,-1.3);
  part(new T.CylinderGeometry(.035,.045,1.4,8),iron,.68,-.22,-2);
  const lamp=part(new T.CylinderGeometry(.13,.13,.28,8),new T.MeshBasicMaterial({color:0xffcc85}),.68,.35,-2);
  for(const x of [-.13,.13])for(const z of [-.1,.1])part(new T.CylinderGeometry(.018,.018,.35,6),iron,.68+x,.35,-2+z);
  for(const y of [.17,.52])part(new T.CylinderGeometry(.19,.14,.08,8),iron,.68,y,-2);
  const light=new T.PointLight(0xffc17d,8,5,2);light.position.copy(lamp.position);rig.add(light);
  function show(){label.textContent=arrivalStages[index].name;rig.visible=arrivalStages[index].boat;progress.value=index/arrivalStages.length;}
  function restore(){camera.position.copy(saved.position);camera.quaternion.copy(saved.rotation);camera.fov=saved.fov;camera.updateProjectionMatrix();controls.target.copy(saved.target);controls.enabled=true;controls.update();}
  function finishUI(){active=false;rig.visible=false;panel.hidden=true;veil.style.opacity='0';document.body.classList.remove('arrival-active');camera.fov=saved.fov;camera.updateProjectionMatrix();}
  function next(){if(index===arrivalStages.length-1){finishUI();controls.target.set(-34,4,24);onFinish();return;}index++;elapsed=0;camera.position.set(...sampleArrival(arrivalStages[index],0));show();}
  function cancel(){if(!active)return;finishUI();restore();onCancel();}
  document.querySelector('#arrival-cancel').onclick=cancel;
  document.querySelector('#arrival-next').onclick=()=>{if(active){camera.position.set(...sampleArrival(arrivalStages[index],1));next();}};
  document.querySelector('#arrival-pause').onclick=e=>{paused=!paused;if(paused)veil.style.opacity='0';e.currentTarget.textContent=paused?'继续旅程':'暂停旅程';e.currentTarget.setAttribute('aria-pressed',String(paused));};
  window.addEventListener('keydown',e=>{if(active&&e.key==='Escape'){e.preventDefault();cancel();}});
  return {start(){if(active)return;saved={position:camera.position.clone(),rotation:camera.quaternion.clone(),target:controls.target.clone(),fov:camera.fov};onStart();active=true;paused=false;index=0;elapsed=0;phase=0;controls.enabled=false;camera.fov=57;camera.updateProjectionMatrix();document.body.classList.add('arrival-active');panel.hidden=false;document.querySelector('#arrival-pause').textContent='暂停旅程';document.querySelector('#arrival-pause').setAttribute('aria-pressed','false');veil.style.opacity='1';show();},
    update(dt){if(!active||paused||document.hidden)return;phase+=dt;elapsed+=dt;const stage=arrivalStages[index],duration=reduced?1.5:stage.duration,t=Math.min(elapsed/duration,1);camera.position.set(...sampleArrival(stage,t));
      if(stage.boat&&!reduced)camera.position.y+=Math.sin(phase*1.3)*.045;
      look.set(...sampleArrival(stage,Math.min(t+.045,1)));if(t>.96)look.set(index===0?-38:-34,index===0?-17:4,index===0?49:24);
      if(stage.boat){look.set(-34,5,12);look.lerp(new T.Vector3(-38,-21,55),T.MathUtils.smoothstep(t,.55,1));}targetCamera.position.copy(camera.position);targetCamera.lookAt(look);camera.quaternion.slerp(targetCamera.quaternion,1-Math.exp(-dt*3));
      rig.rotation.z=reduced?0:Math.sin(phase*.7)*.012;progress.value=(index+t)/arrivalStages.length;
      veil.style.opacity=String(Math.max(0,1-elapsed/.55,t>.975?(t-.975)/.025:0));if(t===1)next();},get active(){return active;},get onBoat(){return active&&index===0;}};
}
