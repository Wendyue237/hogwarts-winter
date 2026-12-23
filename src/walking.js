import { MathUtils, Vector3, Spherical } from 'three';
import { highStreet } from './layout.js';

const { clamp } = MathUtils;
export const atStreet = (view) => view === 'village' || view === 'courtyard';
const validKeys = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD']);

// The village has a gently curving street. In the court the path splits to
// either side of the armillary sphere. Resolve motion along each axis so that
// brushing a wall or the pedestal lets the visitor slide past it.
export function walkPoint(view, x, z, dx, dz) {
  const village = view === 'village';
  const inside = (x, z) => {
    if (village) {
      if (z < 211.1 || z > 287.6 || Math.abs(x - highStreet(z)) > 3.14) return false;
      // A single lamp projects onto the paving near the mouth of the street.
      if (Math.hypot(x - (highStreet(272.8) - 2.48), z - 272.8) < 0.64) return false;
      return Math.hypot(x + 211.1, z - 251.6) > 2.22;
    }
    return z >= -23.3 && z <= 10.29 && x >= 26.94 && x <= 34.47 && Math.hypot(x - 30.5, z + 9.5) >= 2.74;
  };
  const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.16));
  for (let i = 0; i < n; i++) {
    if (inside(x + dx / n, z)) x += dx / n;
    if (inside(x, z + dz / n)) z += dz / n;
  }
  return { x, z };
}

export function createOutdoorWalk({ camera, controls, canvas, canMove, takeOver, setLens }) {
  const keys = new Set(),
    touches = new Map();
  const look = new Vector3(),
    shift = new Vector3(),
    spherical = new Spherical();
  let street = '',
    lookMode = false;
  const pad = document.querySelector('#outdoor-walk');
  const reset = () => {
    keys.clear();
    touches.clear();
  };
  function enable(view) {
    const next = atStreet(view) ? view : '';
    if (street === next) return;
    street = next;
    reset();
    lookMode = !!street;
    controls.enableRotate = controls.enableZoom = controls.enablePan = !lookMode;
    controls.maxPolarAngle = lookMode ? Math.PI - 0.19 : Math.PI * 0.79;
    pad.hidden = !lookMode;
  }
  function move(dt, key) {
    const has = (k) => Number(key ? key === k : keys.has(k));
    const forward = has('KeyW') - has('KeyS'),
      side = has('KeyD') - has('KeyA');
    if (!(forward || side)) return;
    const speed = dt / Math.hypot(forward, side);
    if (!lookMode) {
      // Aerial views dolly and orbit, keeping the selected landscape in view.
      look.subVectors(camera.position, controls.target);
      const d = look.length();
      look.applyAxisAngle(new Vector3(0, 1, 0), speed * side * 0.72);
      look.setLength(clamp(d * Math.exp(-speed * forward * 0.68), Math.min(d, 37), 780));
      camera.position.copy(controls.target).add(look);
      return;
    }
    look.subVectors(controls.target, camera.position);
    look.y = 0;
    look.normalize();
    const step = speed * (street === 'village' ? 5.45 : 4.45);
    const dx = (forward * look.x - side * look.z) * step,
      dz = (forward * look.z + side * look.x) * step;
    const { x, z } = walkPoint(street, camera.position.x, camera.position.z, dx, dz);
    shift.set(x - camera.position.x, 0, z - camera.position.z);
    camera.position.add(shift);
    controls.target.add(shift);
  }
  function rotate(dx, dy) {
    look.subVectors(controls.target, camera.position);
    spherical.setFromVector3(look);
    const rate = clamp((2 * Math.tan((camera.fov * Math.PI) / 360)) / innerHeight, 0.0012, 0.0055);
    spherical.theta -= dx * rate * 1.29;
    spherical.phi = clamp(spherical.phi + dy * rate * 1.22, 0.24, 2.45);
    controls.target.copy(camera.position).add(look.setFromSpherical(spherical));
    camera.lookAt(controls.target);
  }
  function zoom(factor) {
    setLens(clamp(camera.fov * factor, 33, 91));
  }
  function separation() {
    const [a, b] = [...touches.values()];
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!lookMode || !canMove() || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  });
  canvas.addEventListener('pointermove', (e) => {
    const start = touches.get(e.pointerId);
    if (!start || !canMove()) return;
    const pinch = touches.size === 2;
    const span = pinch ? separation() : 0,
      dx = e.clientX - start.x,
      dy = e.clientY - start.y;
    start.x = e.clientX;
    start.y = e.clientY;
    if (pinch) zoom(span / separation());
    else rotate(dx, dy);
  });
  for (const name of ['pointercancel', 'pointerup', 'lostpointercapture'])
    canvas.addEventListener(name, (e) => touches.delete(e.pointerId));
  canvas.addEventListener(
    'wheel',
    (e) => {
      if (!lookMode || !canMove()) return;
      e.preventDefault();
      zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 13 : 1) * 0.001, -0.16, 0.16)));
    },
    { passive: false }
  );
  window.addEventListener('keydown', (e) => {
    if (
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      !canMove() ||
      !validKeys.has(e.code) ||
      e.target.closest('input,textarea,select,[contenteditable]')
    )
      return;
    e.preventDefault();
    takeOver();
    keys.add(e.code);
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  for (const button of pad.querySelectorAll('button')) {
    const code = button.dataset.step;
    let start;
    button.addEventListener('pointerdown', (e) => {
      if (!canMove()) return;
      e.preventDefault();
      takeOver();
      start = performance.now();
      keys.add(code);
      button.setPointerCapture(e.pointerId);
    });
    button.addEventListener('pointerup', () => {
      if (canMove() && keys.has(code) && performance.now() - start < 115) move(0.106, code);
    });
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'])
      button.addEventListener(name, () => keys.delete(code));
    button.addEventListener('click', (e) => {
      if (!e.detail && canMove()) {
        takeOver();
        move(0.18, code);
      }
    });
  }
  window.addEventListener('blur', reset);
  document.addEventListener('visibilitychange', reset);
  return {
    enable,
    reset,
    update(dt) {
      if (!canMove()) {
        if (keys.size || touches.size) reset();
        return;
      }
      if (keys.size) move(dt);
    },
  };
}
