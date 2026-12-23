import * as T from 'three';
import { placedPoint, grounds, lake } from './layout.js';

// Locations preserve the novel's vertical relationships within this original castle model.
export const destinations = [
  { id: 'potions', name: '魔药教室', label: '斯内普', point: [-47, 4, 10], color: '#91b9b0' },
  { id: 'office', name: '邓布利多办公室', label: '校长高塔', point: [28, 43, -28], color: '#d3b682' },
  { id: 'hall', name: '大礼堂', label: '宴会厅', point: placedPoint('hall', [-23, 6, 17.7]), color: '#dfc18b' },
  {
    id: 'gryffindor',
    name: '格兰芬多',
    label: '塔楼',
    point: placedPoint('central', [0, 25.5, 7.2]),
    color: '#d89880',
  },
  {
    id: 'ravenclaw',
    name: '拉文克劳',
    label: '高塔',
    point: [grounds.ravenclaw[0], 31, grounds.ravenclaw[2] + 4.3],
    color: '#a6c8ec',
  },
  {
    id: 'hufflepuff',
    name: '赫奇帕奇',
    label: '厨房下层',
    point: placedPoint('hall', [-12.3, 4, 14.9]),
    color: '#dfcb80',
  },
  {
    id: 'slytherin',
    name: '斯莱特林',
    label: '湖底地牢',
    point: [-22, lake.level, 38],
    interiorPoint: grounds.slytherin,
    approach: [
      [-17, -7, 77],
      [-22, -23, 49],
    ],
    color: '#90c3aa',
  },
];
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);

// Place the whole hit target, not just its glowing centre. Slide a crowded
// entrance to the nearest free edge and keep a short line to the real door.
export function placePortal(x, y, size, width, height, occupied) {
  const radius = size / 2;
  const fits = (cx, cy) =>
    cx >= radius &&
    cy >= radius &&
    cx <= width - radius &&
    cy <= height - radius &&
    !occupied.some(
      (r) => cx > r.left - radius && cx < r.right + radius && cy > r.top - radius && cy < r.bottom + radius
    );
  if (fits(x, y)) return { x, y };
  const xs = [T.MathUtils.clamp(x, radius, width - radius)];
  const ys = [T.MathUtils.clamp(y, radius, height - radius)];
  const limit = size * 1.35;
  for (const r of occupied) {
    for (const cx of [r.left - radius - 1, r.right + radius + 1]) if (Math.abs(cx - x) < limit) xs.push(cx);
    for (const cy of [r.top - radius - 1, r.bottom + radius + 1]) if (Math.abs(cy - y) < limit) ys.push(cy);
  }
  let best = null,
    score = limit ** 2;
  for (const cx of xs)
    for (const cy of ys) {
      const cost = (cx - x) ** 2 + (cy - y) ** 2;
      if (cost < score && fits(cx, cy)) {
        best = { x: cx, y: cy };
        score = cost;
      }
    }
  return best;
}

// The label itself is clickable on desktop, so keep it off other entrances.
function layoutLabel({ button, rect, x }, occupied) {
  const halfWidth = 74,
    height = 59;
  let best,
    score = Infinity;
  for (const shift of [0, -54, 54]) {
    const center = T.MathUtils.clamp(x + shift, halfWidth, innerWidth - halfWidth);
    for (const below of [false, true]) {
      const top = below ? rect.bottom - 1 : rect.top + 1 - height;
      if (top < 1 || top + height > innerHeight) continue;
      const blocked = occupied.some(
        (r) =>
          r !== rect &&
          r.left < center + halfWidth &&
          r.right > center - halfWidth &&
          r.top < top + height &&
          r.bottom > top
      );
      const cost = (blocked ? 500 : 0) + Math.abs(center - x) + Number(below);
      if (cost < score) {
        best = { below, blocked, shift: center - x };
        score = cost;
      }
    }
  }
  if (!best) return;
  button.classList.toggle('label-below', best.below);
  button.classList.toggle('label-blocked', best.blocked);
  button.style.setProperty('--label-shift', best.shift + 'px');
}

export function createPortals({ camera, controls, reduced, isInside, onEnter, onLeave, onStart, onReturned }) {
  const layer = document.querySelector('#castle-portals'),
    veil = document.querySelector('#passage-veil');
  let journey = null,
    savedView = null;
  const projected = new T.Vector3();
  const touch = matchMedia('(pointer: coarse)');
  const obstacles = [
    ...document.querySelectorAll('.brand, .sky-times, #interior-links, #arrival-start, footer, .atlas-dock'),
  ];
  const markers = destinations.map((destination) => {
    const button = document.createElement('button');
    button.className = 'castle-portal';
    button.dataset.destination = destination.id;
    button.style.setProperty('--portal-color', destination.color);
    button.setAttribute('aria-label', '从城堡进入' + destination.name);
    button.innerHTML = `<i></i><span>${destination.name}<small>进入 · ${destination.label} ↗</small></span>`;
    button.onclick = () => go(destination.id);
    layer.appendChild(button);
    return { destination, button, point: new T.Vector3(...destination.point) };
  });
  markers.sort((a, b) => Number(b.destination.id === 'hall') - Number(a.destination.id === 'hall'));
  const phase = (name, duration, destination) => ({
    name,
    elapsed: 0,
    duration: reduced ? 0.01 : duration,
    destination,
  });
  function setPose(view) {
    camera.position.copy(view.position);
    controls.target.copy(view.target);
    camera.fov = view.fov;
    camera.updateProjectionMatrix();
    camera.lookAt(controls.target);
  }
  function go(id, arrivalView = null) {
    const destination = destinations.find((d) => d.id === id);
    if (journey || !destination) return;
    const switching = isInside();
    const origin = onStart();
    if (!switching)
      savedView = arrivalView ??
        origin ?? {
          position: camera.position.clone(),
          target: controls.target.clone(),
          fov: camera.fov,
          aspect: camera.aspect,
        };
    controls.enabled = false;
    document.body.classList.add('in-passage');
    veil.style.background = id === 'slytherin' ? '#0b2429' : '#10191e';
    veil.querySelector('span').textContent = destination.label;
    veil.querySelector('strong').textContent = destination.name;
    if (arrivalView) {
      // The last stair shot has already faded out. Preserve its black frame.
      veil.style.opacity = '1';
      journey = phase('covered', 0.14, destination);
    } else if (switching) {
      journey = phase('switch', 0.36, destination);
    } else {
      const { x, y, z } = camera.position;
      const openWater = !origin && z > 88 && z < 275 && x > -90 && x < 109 && y < 72;
      journey = phase('approach', openWater ? 1.52 : 0.52, destination);
      if (openWater) {
        // Only dolly over unobstructed water. Distant shots and streets keep
        // their original position so no route can cut through a roof.
        const aim = new T.Vector3(...destination.point);
        const end = destination.approach ? new T.Vector3(...destination.approach[0]) : aim;
        const t = Math.min(0.66, (z - 68) / Math.max(1, z - end.z));
        journey.eye = camera.position.clone().lerp(end, t);
        journey.look = controls.target.clone().lerp(aim, 0.94);
      }
    }
  }
  function exit() {
    if (journey || !isInside()) return;
    onStart();
    controls.enabled = false;
    document.body.classList.add('in-passage');
    veil.querySelector('span').textContent = '沿来路返回';
    veil.querySelector('strong').textContent = '霍格沃茨';
    journey = phase('exit', 0.38);
  }
  function finish() {
    journey = null;
    veil.style.opacity = '0';
    document.body.classList.remove('in-passage');
    controls.enabled = !isInside();
  }
  function update(dt) {
    layer.hidden = isInside() || !!journey || document.body.classList.contains('inspecting');
    if (!layer.hidden && layer.getClientRects().length) {
      const occupied = obstacles.map((element) => element.getBoundingClientRect()).filter((rect) => rect.width);
      const visible = [];
      const size = touch.matches || innerWidth < 680 ? 44 : 38;
      const radius = size / 2;
      layer.style.setProperty('--portal-size', size + 'px');
      for (const { button, point } of markers) {
        projected.copy(point).project(camera);
        const x = (projected.x * 0.5 + 0.5) * innerWidth,
          y = (-projected.y * 0.5 + 0.5) * innerHeight;
        const inView =
          Math.abs(projected.z) <= 1 &&
          Math.abs(projected.x) < 1 &&
          Math.abs(projected.y) < 1 &&
          camera.position.z >= point.z &&
          camera.position.x >= -115;
        const pin = inView && placePortal(x, y, size, innerWidth, innerHeight, occupied);
        button.hidden = !pin;
        if (!pin) continue;
        const rect = { left: pin.x - radius, right: pin.x + radius, top: pin.y - radius, bottom: pin.y + radius };
        occupied.push(rect);
        visible.push({ rect, button, x: pin.x });
        button.style.left = pin.x + 'px';
        button.style.top = pin.y + 'px';
        const leader = Math.hypot(x - pin.x, y - pin.y);
        button.style.setProperty('--leader-length', (leader > 10 ? leader : 0) + 'px');
        button.style.setProperty('--leader-angle', Math.atan2(y - pin.y, x - pin.x) + 'rad');
      }
      for (const pin of visible) layoutLabel(pin, occupied);
    }
    if (!journey) return;
    const j = journey;
    j.elapsed += dt;
    const t = Math.min(j.elapsed / j.duration, 1),
      s = ease(t);
    if (j.name === 'approach') {
      if (j.eye && !reduced) {
        const advance = 1 - Math.cos((t * Math.PI) / 2);
        camera.position.lerpVectors(savedView.position, j.eye, advance);
        controls.target.lerpVectors(savedView.target, j.look, s);
        camera.lookAt(controls.target);
      }
      veil.style.opacity = String(j.eye ? T.MathUtils.smoothstep(t, 0.48, 1) : s);
      if (t === 1) journey = phase('covered', 0.1, j.destination);
    } else if (j.name === 'covered') {
      if (t === 1) {
        if (isInside()) onLeave();
        onEnter(j.destination.id);
        journey = phase('reveal', 0.68);
      }
    } else if (j.name === 'switch') {
      veil.style.opacity = String(s);
      if (t === 1) journey = phase('covered', 0.11, j.destination);
    } else if (j.name === 'exit') {
      veil.style.opacity = String(s);
      if (t === 1) {
        onLeave();
        setPose(savedView);
        if (savedView.onReturn) savedView.onReturn(savedView.aspect);
        else onReturned(savedView.aspect);
        savedView = null;
        journey = phase('reveal', 0.64);
      }
    } else if (j.name === 'reveal') {
      veil.style.opacity = String(1 - s);
      if (t === 1) finish();
    }
  }
  return {
    go,
    exit,
    update,
    get busy() {
      return !!journey;
    },
  };
}
