import * as T from 'three';
import { castleStairs } from './layout.js';
import { createArrivalLantern } from './arrival-lantern.js';

// Follow the landing and stair centerlines; linear segments do not cut across railings.
const stairEyes = [...castleStairs].reverse().map(([x, y, z]) => [x, y + 1.8, z]);
export const arrivalStages = [
  {
    name: '黑湖 · 提灯渡船',
    duration: 22,
    points: [
      [-43, -23.6, 143],
      [-48, -23.6, 114],
      [-45, -23.6, 88],
      [-42.7, -23.6, 68],
    ],
    boat: true,
  },
  { name: '船屋 · 踏上木码头', duration: 10, points: [[-44.5, -22, 68], [-44.5, -22, 56], stairEyes[0]] },
  { name: '临湖石阶 · 城堡入口', duration: 31, points: stairEyes },
];
export function sampleArrival(stage, t) {
  const points = stage.points;
  if (t <= 0) return [...points[0]];
  if (t >= 1) return [...points.at(-1)];
  const lengths = points.slice(1).map((p, i) => Math.hypot(...p.map((v, k) => v - points[i][k]))),
    total = lengths.reduce((a, b) => a + b, 0);
  let d = T.MathUtils.clamp(t, 0, 1) * total;
  for (let i = 0; i < lengths.length; i++) {
    if (d <= lengths[i] || i === lengths.length - 1)
      return points[i].map((v, k) => T.MathUtils.lerp(v, points[i + 1][k], d / lengths[i]));
    d -= lengths[i];
  }
}
export function createArrivalRoute({
  camera,
  controls,
  scene,
  timber,
  reduced,
  onStart,
  onFinish,
  onCancel,
  onSignal,
}) {
  const panel = document.querySelector('#arrival-panel'),
    label = document.querySelector('#arrival-stage'),
    progress = document.querySelector('#arrival-progress'),
    veil = document.querySelector('#arrival-fade');
  let active = false,
    paused = false,
    index = 0,
    elapsed = 0,
    phase = 0,
    saved = null;
  const targetCamera = new T.PerspectiveCamera(),
    look = new T.Vector3();
  scene.add(camera);
  const lantern = createArrivalLantern(scene, camera, timber);
  const signal = document.createElement('button');
  signal.type = 'button';
  document.querySelector('#arrival-pause').before(signal);
  function setLifted(lifted) {
    signal.textContent = lifted ? '放低提灯' : '举起提灯';
    signal.setAttribute('aria-pressed', String(lifted));
  }
  signal.onclick = () => {
    if (!active) return;
    const lifted = lantern.lift(reduced);
    setLifted(lifted);
    if (lifted && arrivalStages[index].boat) onSignal(Math.hypot(camera.position.x + 45, camera.position.z - 65));
    if (paused) placeLantern(1);
  };
  function show() {
    label.textContent = arrivalStages[index].name;
    progress.value = index / arrivalStages.length;
  }
  function placeLantern(dt) {
    const stage = arrivalStages[index];
    const p = sampleArrival(stage, Math.min(elapsed / (reduced ? 1.5 : stage.duration) + 0.005, 1));
    const heading = Math.atan2(camera.position.x - p[0], camera.position.z - p[2]);
    lantern.update(dt, phase, Boolean(stage.boat), reduced, heading);
  }
  function restore() {
    camera.position.copy(saved.position);
    camera.quaternion.copy(saved.rotation);
    camera.fov = saved.fov;
    camera.updateProjectionMatrix();
    controls.target.copy(saved.target);
    controls.enabled = true;
    controls.update();
  }
  function finishUI() {
    active = false;
    lantern.hide();
    panel.hidden = true;
    veil.style.opacity = '0';
    document.body.classList.remove('arrival-active');
    camera.fov = saved.fov;
    camera.updateProjectionMatrix();
  }
  function next() {
    if (index === arrivalStages.length - 1) {
      finishUI();
      onFinish(saved);
      return;
    }
    index++;
    elapsed = 0;
    camera.position.set(...sampleArrival(arrivalStages[index], 0));
    if (paused) setPaused(false);
    show();
  }
  function cancel() {
    if (!active) return;
    finishUI();
    restore();
    onCancel(saved.aspect);
  }
  document.querySelector('#arrival-cancel').onclick = cancel;
  document.querySelector('#arrival-next').onclick = () => {
    if (active) {
      camera.position.set(...sampleArrival(arrivalStages[index], 1));
      next();
    }
  };
  const pause = document.querySelector('#arrival-pause');
  function setPaused(value) {
    paused = value;
    if (paused) veil.style.opacity = '0';
    pause.textContent = paused ? '继续旅程' : '暂停旅程';
    pause.setAttribute('aria-pressed', String(paused));
  }
  pause.onclick = () => setPaused(!paused);
  window.addEventListener('keydown', (e) => {
    if (active && !e.defaultPrevented && !document.querySelector('dialog[open]') && e.key === 'Escape') {
      e.preventDefault();
      cancel();
    }
  });
  return {
    start() {
      if (active) return;
      saved = {
        position: camera.position.clone(),
        rotation: camera.quaternion.clone(),
        target: controls.target.clone(),
        fov: camera.fov,
        aspect: camera.aspect,
      };
      onStart();
      active = true;
      paused = false;
      index = 0;
      elapsed = 0;
      phase = 0;
      camera.position.set(...arrivalStages[0].points[0]);
      camera.lookAt(-34, -1, 12);
      controls.enabled = false;
      camera.fov = 57;
      camera.updateProjectionMatrix();
      document.body.classList.add('arrival-active');
      panel.hidden = false;
      document.querySelector('#arrival-pause').textContent = '暂停旅程';
      document.querySelector('#arrival-pause').setAttribute('aria-pressed', 'false');
      veil.style.opacity = '1';
      lantern.show();
      setLifted(false);
      show();
    },
    update(dt) {
      if (!active || paused || document.hidden) return;
      phase += dt;
      elapsed += dt;
      const stage = arrivalStages[index],
        duration = reduced ? 1.5 : stage.duration,
        t = Math.min(elapsed / duration, 1);
      camera.position.set(...sampleArrival(stage, t));
      if (stage.boat && !reduced) camera.position.y += Math.sin(phase * 1.3) * 0.045;
      look.set(...sampleArrival(stage, Math.min(t + (index === 2 ? 0.026 : 0.077), 1)));
      if (index === 2) {
        const face = T.MathUtils.smoothstep(t, 0.872, 0.943);
        look.lerp(new T.Vector3(-34, 3.81, 23.76), face);
      } else if (t > 0.96) look.set(-44.7, -21.5, 40.5);
      if (stage.boat) {
        look.set(-34, -1, 12);
        look.lerp(new T.Vector3(-38, -21, 55), T.MathUtils.smoothstep(t, 0.55, 1));
      }
      if (!stage.boat && t < 0.948) {
        const reach = Math.hypot(look.x - camera.position.x, look.z - camera.position.z);
        look.y = camera.position.y + Math.min(reach * 0.45, look.y - camera.position.y);
      }
      targetCamera.position.copy(camera.position);
      targetCamera.lookAt(look);
      const entering = elapsed <= dt;
      camera.quaternion.slerp(targetCamera.quaternion, entering ? 1 : 1 - Math.exp(-dt * 5.04));
      placeLantern(dt);
      progress.value = (index + t) / arrivalStages.length;
      const closing = index === 2 ? T.MathUtils.smoothstep(t, 0.958, 0.982) : T.MathUtils.smoothstep(t, 0.957, 1);
      veil.style.opacity = String(Math.max(0, 1 - T.MathUtils.smoothstep(elapsed, 0, 0.55), closing));
      if (t === 1) next();
    },
    get active() {
      return active;
    },
    get onBoat() {
      return active && index === 0;
    },
  };
}
