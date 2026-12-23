import * as T from 'three';
import './hall-register.css';
import {registerDesk as desk} from './hall-navigation.js';

const storageKey = 'hogwarts.arrival-register.v1';

export function createHallRegister(scene, camera) {
  let entry = null;
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (typeof stored?.name === 'string' && typeof stored.date === 'string') entry = stored;
  } catch { /* Private browsing may restrict storage. */ }

  const root = new T.Group();
  root.position.set(desk.x,0,desk.z);
  root.rotation.y=.22;
  scene.add(root);
  const oak = new T.MeshStandardMaterial({color:0x472e20,roughness:.64});
  const brass = new T.MeshStandardMaterial({color:0xba965b,metalness:.52,roughness:.43});
  const board = new T.MeshStandardMaterial({color:0x573735,roughness:.75});
  function part(geometry,material,x,y,z) {
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x,y,z); mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);return mesh;
  }
  part(new T.BoxGeometry(1.2,.13,.85),oak,0,.085,0);
  part(new T.CylinderGeometry(.16,.28,1.12,8),oak,0,.7,0);
  part(new T.CylinderGeometry(.23,.24,.07,8),brass,0,1.20,0);
  const slope=-.22;
  function slab(w,h,d,y,material) {
    const top=part(new T.BoxGeometry(w,h,d),material,0,y,0); top.rotation.x=-slope;
  }
  slab(1.24,.12,.85,1.31,oak);slab(1.08,.045,.72,1.397,board);
  const paper=document.createElement('canvas');paper.width=768;paper.height=512;
  const ink=paper.getContext('2d');
  const map=new T.CanvasTexture(paper);map.colorSpace=T.SRGBColorSpace;
  const pages=part(new T.PlaneGeometry(1.03,.69),new T.MeshStandardMaterial({map,roughness:.91}),0,1.429,0);
  pages.rotation.x=-Math.PI/2-slope;
  function writePage() {
    const fill=ink.createLinearGradient(0,0,768,0);
    for(const [x,c] of [[0,'#d3b986'],[.12,'#efe0bc'],[.46,'#ead7ad'],[.5,'#a68b68'],[.535,'#e9d3a5'],[.86,'#f2e1bf'],[1,'#c8ad81']])fill.addColorStop(x,c);
    ink.fillStyle=fill;ink.fillRect(0,0,768,512);
    ink.strokeStyle='#a28359';ink.lineWidth=2;
    for(const x of [24,406])ink.strokeRect(x,25,337,460);
    ink.fillStyle='#513a30';ink.textAlign='center';ink.font='40px serif';ink.fillText('抵达名册',192,164);
    ink.font='16px Georgia';ink.fillText('H O G W A R T S',192,208);
    ink.strokeStyle='#b8a17d';for(let y=163;y<440;y+=54){ink.beginPath();ink.moveTo(431,y);ink.lineTo(715,y);ink.stroke();}
    ink.font='23px serif';ink.fillText('冬季来访',575,101);
    if(entry){ink.fillStyle='#59453d';ink.font='32px serif';ink.fillText(entry.name,575,153,265);ink.font='18px serif';ink.fillText(entry.date,575,207);}
    map.needsUpdate=true;
  }
  writePage();

  const cue=document.createElement('button');
  cue.id='register-cue';cue.type='button';cue.hidden=true;
  document.querySelector('#hall-ui').append(cue);
  const dialog=document.createElement('dialog');dialog.id='register-dialog';dialog.setAttribute('aria-labelledby','register-heading');
  dialog.innerHTML=`<form><h2 id="register-heading">礼堂抵达名册</h2><label for="register-name">在羊皮纸上签名</label><input id="register-name" maxlength="24" required autocomplete="off"><p id="register-date"></p><p class="register-storage" role="status">签名保存在此浏览器。</p><div><button type="button" value="close">合上名册</button><button type="submit">落笔</button></div></form>`;
  document.body.append(dialog);
  const field=dialog.querySelector('input'), status=dialog.querySelector('[role=status]');
  function close(){dialog.close();}
  function open() {
    if(dialog.open)return;
    field.value=entry?.name??'';
    dialog.querySelector('#register-date').textContent=entry?'上次落笔 · '+entry.date:'';
    status.textContent='签名保存在此浏览器。';
    dialog.showModal();
    field.focus();
  }
  cue.onclick=open;dialog.querySelector('[value=close]').onclick=close;
  field.oninput=()=>field.setCustomValidity('');
  dialog.querySelector('form').onsubmit=e=>{
    e.preventDefault();const name=field.value.trim();
    if(!name){field.setCustomValidity('请写下名字');field.reportValidity();return;}
    const date=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric'}).format(new Date());
    entry={name,date};writePage();
    try{localStorage.setItem(storageKey,JSON.stringify(entry));close();}
    catch{status.textContent='已写在本次名册中。浏览器未能保存，下次打开时会清空。';}
  };
  const anchor=new T.Vector3(desk.x,1.78,desk.z);
  const projected=new T.Vector3();
  function update(blocked) {
    const near=camera.position.distanceToSquared(anchor)<100;
    if(near && !blocked) {
      camera.updateMatrixWorld();projected.copy(anchor).project(camera);
    }
    cue.hidden=blocked||!near||Math.abs(projected.x)>.85||projected.y<-.52||projected.y>.68||Math.abs(projected.z)>1;
    if (!cue.hidden) {
      const label=entry?'翻看签名':'在名册上签名';
      if(cue.textContent!==label)cue.textContent=label;
      cue.style.left='clamp(58px, '+(projected.x*.5+.5)*100+'%, calc(100% - 58px))';
      cue.style.top=(.5-projected.y*.5)*100+'%';
    }
  }
  return {root,open,update,hide(){cue.hidden=true;if(dialog.open)close();}};
}
