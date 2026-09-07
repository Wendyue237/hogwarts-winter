import * as T from 'three';
import { placedPoint, grounds, lake } from './layout.js';

// Locations preserve the novel's vertical relationships within this original castle model.
export const destinations = [
  { id:'potions', name:'魔药教室', label:'斯内普', point:[-47,4,10], color:'#91b9b0' },
  { id:'office', name:'邓布利多办公室', label:'校长高塔', point:[28,43,-28], color:'#d3b682' },
  { id: 'hall', name: '大礼堂', label: '宴会厅', point: placedPoint('hall', [-23, 6, 17.7]), color: '#dfc18b' },
  { id: 'gryffindor', name: '格兰芬多', label: '塔楼', point: placedPoint('central', [0, 25.5, 7.2]), color: '#d89880' },
  { id: 'ravenclaw', name: '拉文克劳', label: '高塔', point: [grounds.ravenclaw[0], 31, grounds.ravenclaw[2]+4.3], color: '#a6c8ec' },
  { id: 'hufflepuff', name: '赫奇帕奇', label: '厨房下层', point: placedPoint('hall', [-29, 1.5, 11]), color: '#dfcb80' },
  { id: 'slytherin', name: '斯莱特林', label: '湖底地牢', point: [-22, lake.level, 38], interiorPoint: grounds.slytherin, approach: [[-17, -7, 77], [-22, -23, 49]], color: '#90c3aa' },
];
const ease = t => t * t * t * (t * (t * 6 - 15) + 10);

export function createPortals({ camera, controls, reduced, isInside, onEnter, onLeave, onStart }) {
  const layer = document.querySelector('#castle-portals'), veil = document.querySelector('#passage-veil');
  let journey = null, savedView = null, current = null, returnPath = null;
  const projected = new T.Vector3();
  const markers = destinations.map(destination => {
    const button = document.createElement('button'); button.className = 'castle-portal'; button.dataset.destination = destination.id; button.style.setProperty('--portal-color', destination.color);
    button.setAttribute('aria-label', '从城堡进入' + destination.name); button.innerHTML = `<i></i><span>${destination.name}<small>${destination.label} ↗</small></span>`;
    button.onclick = () => go(destination.id); layer.appendChild(button);
    return { destination, button, point: new T.Vector3(...destination.point) };
  });
  function nearPoint(destination) { return new T.Vector3(...(destination.interiorPoint||destination.point)).add(new T.Vector3(0, .3, 2.5)); }
  function beginApproach(destination) {
    const point = new T.Vector3(...(destination.interiorPoint||destination.point)), start = camera.position.clone(), far = point.clone().add(new T.Vector3(0, 4, 24));
    const path = [start];
    const atHallDoor=destination.id==='hall'&&start.distanceTo(point)<12;
    if(atHallDoor)path.push(nearPoint(destination));
    else if (start.z < 25) path.push(new T.Vector3(start.x, 72, start.z), new T.Vector3(point.x, 72, 49));
    else path.push(start.clone().lerp(far, .5).add(new T.Vector3(0, 4, 0)));
    if(atHallDoor){}else if(destination.approach)path.push(...destination.approach.map(p=>new T.Vector3(...p)),nearPoint(destination));else path.push(far, nearPoint(destination));
    journey = { phase: 'approach', elapsed: 0, duration: reduced ? .01 : atHallDoor ? 1.4 : start.z < 25 ? 3 : 2.3, path: new T.CatmullRomCurve3(path), target0: controls.target.clone(), target1: point, destination };
  }
  function go(id) {
    if (journey) return;
    const destination = destinations.find(d => d.id === id); if (!destination) return;
    if (!isInside()) savedView = { position: camera.position.clone(), target: controls.target.clone() };
    onStart(); controls.enabled = false; document.body.classList.add('in-passage');
    veil.style.background=destination.id==='slytherin'?'#0b2429':'#10191e';veil.querySelector('span').textContent = destination.label; veil.querySelector('strong').textContent = destination.name;
    if (isInside()) journey = { phase: 'switch-out', elapsed: 0, duration: reduced ? .01 : .25, destination };
    else beginApproach(destination);
  }
  function exit() {
    if (journey || !isInside()) return;
    onStart(); controls.enabled = false; document.body.classList.add('in-passage');
    veil.querySelector('span').textContent = '沿来路返回'; veil.querySelector('strong').textContent = '霍格沃茨';
    journey = { phase: 'exit-out', elapsed: 0, duration: reduced ? .01 : .25, destination: current };
  }
  function finish() { journey = null; veil.style.opacity = '0'; document.body.classList.remove('in-passage'); controls.enabled = !isInside(); }
  function update(dt) {
    layer.hidden = isInside() || !!journey || document.body.classList.contains('inspecting');
    if (!layer.hidden) {
      const occupied=[];
      for (const { button, point } of markers) {
        projected.copy(point).project(camera);
        button.hidden = projected.z > 1 || projected.z < -1 || Math.abs(projected.x) > .95 || Math.abs(projected.y) > .9 || camera.position.z < point.z;
        if(button.hidden)continue;
        const anchorX=(projected.x*.5+.5)*innerWidth,anchorY=(-projected.y*.5+.5)*innerHeight;
        const w=button.offsetWidth,h=button.offsetHeight;
        let x=T.MathUtils.clamp(anchorX,8+w/2,innerWidth-8-w/2),y=anchorY;
        // Pack labels without moving their projected castle pins.
        for(let attempt=0;attempt<32;attempt++) {
          const rect={left:x-w/2,right:x+w/2,top:y-h,bottom:y};
          if(!occupied.some(r=>rect.left<r.right+6&&rect.right>r.left-6&&rect.top<r.bottom+6&&rect.bottom>r.top-6))break;
          y-=h+8;
          if(y-h<110){y=anchorY;x+=w+14;if(x+w/2>innerWidth-8)x=T.MathUtils.clamp(anchorX-w-14,8+w/2,innerWidth-8-w/2);}
        }
        occupied.push({left:x-w/2,right:x+w/2,top:y-h,bottom:y});
        button.style.left=x+'px';button.style.top=y+'px';
        button.style.setProperty('--anchor-shift',(anchorX-x)+'px');button.style.setProperty('--anchor-lift',(anchorY-y)+'px');
      }
    }
    if (!journey) return;
    const j = journey; j.elapsed += dt; const t = Math.min(j.elapsed / j.duration, 1), s = ease(t);
    if (j.phase === 'approach') {
      camera.position.copy(j.path.getPoint(s)); controls.target.lerpVectors(j.target0, j.target1, s); camera.lookAt(controls.target);
      veil.style.opacity = String(Math.max(0, (t - (j.destination.id==='slytherin'?.7:.84)) / (j.destination.id==='slytherin'?.3:.16)));
      if (t === 1) { current = j.destination; returnPath = j.path; onEnter(current.id); journey = { phase: 'reveal', elapsed: 0, duration: reduced ? .01 : .65 }; }
    } else if (j.phase === 'reveal') {
      veil.style.opacity = String(1 - s); if (t === 1) finish();
    } else if (j.phase === 'switch-out') {
      veil.style.opacity = String(s); if (t === 1) { onLeave(); beginApproach(j.destination); }
    } else if (j.phase === 'exit-out') {
      veil.style.opacity = String(s);
      if (t === 1) {
        onLeave(); camera.position.copy(nearPoint(j.destination)); controls.target.set(...(j.destination.interiorPoint||j.destination.point)); camera.lookAt(controls.target);
        journey = { phase: 'retreat', elapsed: 0, duration: reduced ? .01 : 2.1, destination:j.destination, p0: camera.position.clone(), t0: controls.target.clone() };
      }
    } else if (j.phase === 'retreat') {
      veil.style.opacity = String(Math.max(0, 1 - t * 5));
      camera.position.copy(returnPath.getPoint(1 - s)); controls.target.lerpVectors(j.t0, savedView.target, s); camera.lookAt(controls.target);
      if(j.destination.id==='slytherin')veil.style.opacity=String(T.MathUtils.clamp((lake.level+5-camera.position.y)/8,0,1));
      if (t === 1) finish();
    }
  }
  return { go, exit, update, get busy() { return !!journey; } };
}
