import * as T from 'three';
import { buildFlightModels } from './flight-models.js';
import { terrainHeight, lake, grounds } from './layout.js';

export function createFlying({ scene, camera, controls, canvas, buildings, onStart, onExit }) {
  const rig = new T.Group();
  camera.add(rig);
  scene.add(camera);
  rig.visible = false;
  const { models, wings } = buildFlightModels(rig);
  const panel = document.createElement('section');
  panel.id = 'flight-ui';
  panel.hidden = true;
  panel.innerHTML =
    '<div class="flight-top"><strong>第一视角飞行</strong><button id="flight-exit">结束飞行<span class="keyboard-hint"> · Esc</span></button></div><div class="flight-bottom"><div class="flight-mounts"><button data-mount="broom">扫帚</button><button data-mount="thestral">夜骐</button><button data-mount="dragon">龙</button><button data-mount="owl">猫头鹰</button></div><p>拖动转向 · W/S 前后 · A/D 横移 · Q/E 降低/升高 · Shift 加速</p><span id="flight-status">准备起飞</span><div class="flight-touch"><button data-fly="KeyQ">下降</button><button data-fly="KeyA">←</button><button data-fly="KeyW">前进</button><button data-fly="KeyD">→</button><button data-fly="KeyE">上升</button></div></div>';
  document.body.appendChild(panel);
  let active = false,
    mount = 'broom',
    yaw = 0,
    pitch = 0,
    saved = null,
    drag = null,
    clock = 0;
  const keys = new Set(),
    ray = new T.Raycaster();
  const velocity = new T.Vector3(),
    intent = new T.Vector3(),
    next = new T.Vector3(),
    direction = new T.Vector3();
  let bank = 0;
  const obstacles = Array.from(buildings.values(), (object) => ({ object, box: new T.Box3().setFromObject(object) }));
  const status = panel.querySelector('#flight-status');
  const stopInput = () => {
    keys.clear();
    velocity.setScalar(0);
    drag = null;
  };
  function choose(id) {
    mount = id;
    for (const [k, g] of models) g.visible = k === id;
    panel
      .querySelectorAll('[data-mount]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mount === id)));
  }
  panel.querySelectorAll('[data-mount]').forEach((b) => (b.onclick = () => choose(b.dataset.mount)));
  function stop() {
    if (!active) return;
    active = false;
    stopInput();
    rig.visible = false;
    panel.hidden = true;
    document.body.classList.remove('first-flight');
    camera.position.copy(saved.position);
    camera.quaternion.copy(saved.rotation);
    camera.fov = saved.fov;
    camera.updateProjectionMatrix();
    controls.target.copy(saved.target);
    controls.enabled = true;
    onExit(saved.aspect);
  }
  panel.querySelector('#flight-exit').onclick = stop;
  addEventListener('keydown', (e) => {
    if (!active || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]'))
      return;
    if (e.code === 'Escape') {
      e.preventDefault();
      stop();
      return;
    }
    if (
      ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'KeyQ', 'KeyE', 'ShiftLeft', 'ShiftRight', 'ArrowUp', 'ArrowDown'].includes(
        e.code
      )
    ) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', stopInput);
  document.addEventListener('visibilitychange', stopInput);
  canvas.addEventListener('pointerdown', (e) => {
    if (active) {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    }
  });
  canvas.addEventListener('pointermove', (e) => {
    if (active && drag) {
      bank = T.MathUtils.clamp(bank - (e.clientX - drag.x) * 0.0015, -0.17, 0.17);
      yaw -= (e.clientX - drag.x) * 0.003;
      pitch = T.MathUtils.clamp(pitch - (e.clientY - drag.y) * 0.003, -1.2, 1.2);
      drag = { x: e.clientX, y: e.clientY };
    }
  });
  canvas.addEventListener('pointerup', () => (drag = null));
  canvas.addEventListener('pointercancel', () => (drag = null));
  panel.querySelectorAll('[data-fly]').forEach((b) => {
    b.onpointerdown = (e) => {
      keys.add(b.dataset.fly);
      b.setPointerCapture(e.pointerId);
    };
    b.onpointerup = b.onlostpointercapture = b.onpointercancel = () => keys.delete(b.dataset.fly);
  });
  function start(origin) {
    if (active) return;
    onStart();
    saved = {
      position: camera.position.clone(),
      rotation: camera.quaternion.clone(),
      target: controls.target.clone(),
      fov: camera.fov,
      aspect: camera.aspect,
    };
    active = true;
    controls.enabled = false;
    bank = 0;
    stopInput();
    if (origin === 'village' || (saved.position.x < -110 && saved.position.z > 160)) {
      camera.position.set(-202, 9, 291);
      yaw = 0.108;
      pitch = -0.151;
    } else if (origin === 'pitch' || origin === 'quidditch') {
      const [x, y, z] = grounds.quidditch;
      camera.position.set(x + 6, y + 18, z + 17);
      yaw = 0.177;
      pitch = -0.237;
    } else {
      camera.position.set(42, 11, 105);
      yaw = 0.434;
      pitch = 0.041;
    }
    camera.fov = camera.aspect < 0.88 ? 69 : 57;
    camera.updateProjectionMatrix();
    rig.visible = true;
    panel.hidden = false;
    document.body.classList.add('first-flight');
    choose(mount);
  }
  function update(dt, animate) {
    if (!active) return;
    if (document.querySelector('dialog[open]') || !document.querySelector('#atlas-panel').hidden) stopInput();
    if (animate) clock += dt;
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
    const speed =
      { broom: 16, thestral: 20, dragon: 25, owl: 13 }[mount] *
      (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 1.8 : 1);
    const lateral = Number(keys.has('KeyD')) - Number(keys.has('KeyA'));
    const forward = Number(keys.has('KeyW') || keys.has('ArrowUp')) - Number(keys.has('KeyS') || keys.has('ArrowDown'));
    intent.set(lateral, 0, -forward).applyQuaternion(camera.quaternion);
    intent.y += Number(keys.has('KeyE')) - Number(keys.has('KeyQ'));
    if (intent.lengthSq() > 0) intent.normalize().multiplyScalar(speed);
    velocity.lerp(intent, animate ? 1 - Math.exp(-dt * (intent.lengthSq() ? 6.5 : 11)) : 1);
    let blocked = false;
    const rate = velocity.length();
    if (rate > 0.04) {
      direction.copy(velocity).normalize();
      ray.set(camera.position, direction);
      ray.far = rate * dt + 1.3;
      next.copy(camera.position).addScaledVector(velocity, dt);
      blocked =
        next.y < Math.max(lake.level + 2, terrainHeight(next.x, next.z) + 2) ||
        next.y > 160 ||
        Math.hypot(next.x, next.z) > 430;
      // Reject distant buildings before testing any of their carved surfaces.
      for (const { object, box } of obstacles) {
        if (blocked) break;
        if (!object.visible || box.distanceToPoint(camera.position) > ray.far || !ray.ray.intersectsBox(box)) continue;
        blocked = ray.intersectObject(object, true).length > 0;
      }
      if (blocked) velocity.setScalar(0);
      else camera.position.copy(next);
    }
    bank = T.MathUtils.lerp(bank, -0.112 * lateral, 1 - Math.exp(-dt * 6.4));
    rig.rotation.z = animate ? bank : 0;
    rig.position.y = animate ? Math.sin(clock * 2) * 0.014 : 0;
    for (const { wing, side, id } of wings) {
      if (id !== mount) continue;
      const cycle = clock * (id === 'owl' ? 4.36 : id === 'dragon' ? 1.84 : 2.66);
      wing.rotation.z = side * (0.024 + (Math.sin(cycle) + 0.12 * Math.sin(2 * cycle)) * 0.184);
      wing.rotation.x = 0.082 * Math.cos(cycle - 0.47);
    }
    const message = blocked
      ? '前方障碍 · 转向或升高'
      : `高度 ${Math.round(camera.position.y - lake.level)} m · ${Math.round(rate)} m/s`;
    if (status.textContent !== message) status.textContent = message;
  }
  return {
    get active() {
      return active;
    },
    start,
    stop,
    update,
  };
}
