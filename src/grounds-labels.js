import { Vector3, MathUtils } from 'three';
import { grounds } from './layout.js';

const { clamp } = MathUtils;

// Reserve the landmarks themselves before placing the text. The thin leader
// stays attached to the real building as the map turns, including at the edges.
export function labelLayout(anchors, width, height) {
  const tight = height < 520;
  const size = tight ? 0.56 : width < 600 ? 0.76 : 1;
  const top = tight ? 55 : 94,
    bottom = height - (width < 601 && !tight ? 150 : 58);
  const placed = [];
  for (const pin of anchors) {
    const { x, y, w, h, dx, dy } = pin;
    const targetX = clamp(x + dx * size, w + 9, width - w - 9);
    const targetY = clamp(y + dy * size, top + h, bottom - h);
    let best,
      score = Infinity;
    // Prefer a short leader in a fixed direction. Nearby rows on either side
    // also cover cases where the projected points almost coincide.
    for (const ox of [0, -1, 1, -2, 2])
      for (const oy of [0, -1, 1, -2, 2, -3, 3, -4, 4]) {
        const cx = clamp(targetX + ox * (w * 1.8 + 7), w + 9, width - w - 9);
        const cy = clamp(targetY + oy * (h * 2 + 6), top + h, bottom - h);
        const overlaps = placed.some((t) => Math.abs(cx - t.x) < w + t.w + 5 && Math.abs(cy - t.y) < h + t.h + 4);
        const obscured = anchors.some((t) => Math.abs(cx - t.x) < w + 9 && Math.abs(cy - t.y) < h + 8);
        const vx = cx - x,
          vy = cy - y;
        const crosses = anchors.some((t) => {
          if (t === pin) return false;
          const k = clamp(((t.x - x) * vx + (t.y - y) * vy) / Math.max(1, vx * vx + vy * vy), 0, 1);
          return Math.hypot(t.x - x - vx * k, t.y - y - vy * k) < 11;
        });
        const cost =
          (overlaps ? 1e7 : 0) +
          (obscured ? 1e5 : 0) +
          (crosses ? 1e3 : 0) +
          Math.hypot(targetX - cx, targetY - cy) +
          0.19 * Math.hypot(cx - x, cy - y);
        if (cost < score) {
          best = { x: cx, y: cy, w, h };
          score = cost;
        }
      }
    placed.push(best);
  }
  return placed;
}

export function makeMap(camera, select, view) {
  const layer = document.createElement('div');
  layer.id = 'grounds-labels';
  layer.setAttribute('aria-label', '校地地图标记');
  document.body.appendChild(layer);
  const entries = [
    ['castle', '霍格沃茨', [0, 21, 0], 75, -56, 'overview'],
    ['quidditch', '魁地奇球场', grounds.quidditch, 95, -20],
    ['hagrid', '海格小屋', grounds.hagrid, -93, 4],
    ['owlery', '猫头鹰棚屋', grounds.owlery, -55, -56],
    ['boathouse', '船屋', grounds.boathouse, -62, 46],
    ['hogsmeade', '霍格莫德', grounds.hogsmeade, -72, 51, 'village'],
  ].map(([id, name, point, dx, dy, destination]) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.dataset.landmark = id;
    button.onclick = () => (destination ? view(destination) : select(id, true));
    const leader = document.createElement('i');
    leader.setAttribute('aria-hidden', 'true');
    layer.append(leader, button);
    return { button, leader, point: new Vector3(...point), dx, dy };
  });
  const projection = new Vector3();
  return (show) => {
    layer.hidden = !show;
    if (!show || !layer.offsetWidth) return;
    const anchors = [];
    for (const { button, leader, point, dx, dy } of entries) {
      projection.copy(point).project(camera);
      leader.hidden = button.hidden =
        Math.abs(projection.x) > 1.01 || Math.abs(projection.y) > 0.98 || Math.abs(projection.z) > 1;
      if (button.hidden) continue;
      const x = (projection.x * 0.5 + 0.5) * innerWidth,
        y = (-projection.y * 0.5 + 0.5) * innerHeight;
      anchors.push({ button, leader, x, y, dx, dy, w: button.offsetWidth / 2, h: button.offsetHeight / 2 });
    }
    anchors.sort((a, b) => a.y - b.y);
    const positions = labelLayout(anchors, innerWidth, innerHeight);
    anchors.forEach(({ button, leader, x, y }, i) => {
      const pos = positions[i],
        vx = pos.x - x,
        vy = pos.y - y;
      button.style.left = pos.x + 'px';
      button.style.top = pos.y + 'px';
      leader.style.left = x + 'px';
      leader.style.top = y + 'px';
      leader.style.width = Math.hypot(vx, vy) + 'px';
      leader.style.setProperty('--bearing', Math.atan2(vy, vx) + 'rad');
    });
  };
}
