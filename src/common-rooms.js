import * as T from 'three';
import { buildCommonRoom } from './room-builder.js';
import { moveInRoom } from './room-navigation.js';

export function createCommonRooms(renderer, canvas, interiors) {
  const cache = new Map(),
    camera = new T.PerspectiveCamera(66, innerWidth / innerHeight, 0.08, 220);
  let active = false,
    room = null,
    yaw = 0,
    pitch = 0,
    elapsed = 0,
    arrival = -1,
    drag = null,
    selectedRoot = null,
    zoomed = false;
  const keys = new Set(),
    ray = new T.Raycaster(),
    pointer = new T.Vector2();
  const blocked = () => document.body.classList.contains('in-passage') || document.querySelector('dialog[open]');
  function orient() {
    camera.rotation.order = 'YXZ';
    camera.rotation.set(pitch, yaw, 0);
  }
  function clearSelection() {
    selectedRoot = null;
    zoomed = false;
    document.querySelector('#room-item-focus').textContent = '放大查看';
    document.querySelector('#room-item').hidden = true;
  }
  function reset() {
    if (!room) return;
    arrival = -1;
    keys.clear();
    drag = null;
    camera.position.set(room.start.x, room.start.y, room.start.z);
    yaw = room.start.yaw;
    pitch = room.start.pitch;
    orient();
    clearSelection();
  }
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  function activate(id) {
    if (!cache.has(id)) {
      const built = buildCommonRoom(id);
      interiors.prepare(built.scene, id);
      cache.set(id, built);
    }
    room = cache.get(id);
    active = true;
    reset();
    arrival = matchMedia('(prefers-reduced-motion: reduce)').matches ? -1 : 0;
    resize();
  }
  function deactivate() {
    active = false;
    keys.clear();
    drag = null;
    clearSelection();
  }
  function step(forward, sideways, distance) {
    if (!active || blocked()) return;
    const norm = Math.hypot(forward, sideways) || 1;
    const next = moveInRoom(
      camera.position,
      ((-Math.sin(yaw) * forward + Math.cos(yaw) * sideways) * distance) / norm,
      ((-Math.cos(yaw) * forward - Math.sin(yaw) * sideways) * distance) / norm,
      room.bounds,
      room.obstacles
    );
    camera.position.x = next.x;
    camera.position.z = next.z;
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!active || blocked()) return;
    drag = { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active || !drag || blocked()) return;
    yaw -= (e.clientX - drag.x) * 0.003;
    pitch = T.MathUtils.clamp(pitch - (e.clientY - drag.y) * 0.003, -1.05, 1.2);
    drag.x = e.clientX;
    drag.y = e.clientY;
    drag.moved ||= Math.hypot(e.clientX - drag.ox, e.clientY - drag.oy) > 5;
    orient();
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!active || !drag || blocked()) return;
    if (!drag.moved && !document.body.classList.contains('hidden-hud')) {
      clearSelection();
      pointer.set((e.clientX / innerWidth) * 2 - 1, (-e.clientY / innerHeight) * 2 + 1);
      ray.setFromCamera(pointer, camera);
      const hit = ray.intersectObjects(room.objects, true)[0];
      if (hit) {
        let root = hit.object;
        while (root.parent !== room.scene) root = root.parent;
        selectedRoot = root;
        document.querySelector('#room-item h3').textContent = root.userData.title;
        document.querySelector('#room-item p').textContent = root.userData.description;
        document.querySelector('#room-item').hidden = false;
      }
    }
    drag = null;
  });
  canvas.addEventListener('pointercancel', () => {
    keys.clear();
    drag = null;
  });
  window.addEventListener('keydown', (e) => {
    if (!active || blocked() || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => {
    keys.clear();
    drag = null;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) keys.clear();
  });
  document.querySelectorAll('[data-room-walk]').forEach((button) => {
    const key = button.dataset.roomWalk;
    let started = 0;
    button.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      started = performance.now();
      keys.add(key);
      button.setPointerCapture(e.pointerId);
    });
    button.addEventListener('pointerup', () => {
      if (performance.now() - started < 200)
        step(key === 'KeyW' ? 1 : key === 'KeyS' ? -1 : 0, key === 'KeyD' ? 1 : key === 'KeyA' ? -1 : 0, 0.7);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'])
      button.addEventListener(event, () => keys.delete(key));
    button.addEventListener('keydown', (e) => {
      if ([' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        keys.add(key);
      }
    });
    button.addEventListener('keyup', () => keys.delete(key));
  });
  document.querySelector('#room-item-focus').onclick = () => {
    if (!selectedRoot) return;
    zoomed = !zoomed;
    if (zoomed) {
      const center = new T.Box3().setFromObject(selectedRoot).getCenter(new T.Vector3()),
        direction = center.sub(camera.position).normalize();
      yaw = Math.atan2(-direction.x, -direction.z);
      pitch = Math.asin(direction.y);
      orient();
    }
    document.querySelector('#room-item-focus').textContent = zoomed ? '恢复视野' : '放大查看';
  };
  document.querySelector('#room-reset').onclick = reset;
  document.querySelector('#room-item-close').onclick = clearSelection;
  function render(dt, animate) {
    camera.fov = T.MathUtils.lerp(
      camera.fov,
      zoomed ? 38 : 66 + Math.max(0, 1 - camera.aspect) * 30,
      1 - Math.exp(-dt * 8)
    );
    camera.updateProjectionMatrix();
    if (arrival >= 0) {
      arrival = Math.min(arrival + dt / 0.65, 1);
      camera.position.z = room.start.z + 1.2 * (1 - arrival) ** 3;
      if (arrival === 1) arrival = -1;
    }
    if (animate) elapsed += dt;
    if (blocked()) keys.clear();
    const forward =
        (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0),
      side = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    step(forward, side, dt * 3.2);
    room.update(elapsed);
    renderer.toneMappingExposure = room.exposure;
    return interiors.draw(room.scene, camera, 0.91);
  }
  return {
    position: camera.position,
    get arrived() {
      return arrival < 0;
    },
    activate,
    deactivate,
    render,
    reset,
    resize,
  };
}
