import * as T from 'three';
import { views } from './layout.js';

const { clamp, lerp, smoothstep } = T.MathUtils;

// A vertical viewport needs a wider field. Keep the foreground branches, the
// water line and the two tallest towers in view without moving inside a wall.
export function frameView(name, aspect) {
  const v = views[name] ?? views.overview;
  const fov = v.fov ?? 43;
  const portrait = 1 - smoothstep(aspect, 0.53, 1.35);
  let distance = 1,
    angle = fov;
  if (name === 'overview') {
    angle = (2 * Math.atan(Math.tan((fov * Math.PI) / 360) * Math.max(1, 1.39 / aspect)) * 180) / Math.PI;
    angle = Math.min(77, angle);
    distance = Math.max(1, 0.46 / aspect);
  } else if (name === 'map') {
    angle = 44 + portrait * 15;
    distance = 1 + portrait * 0.72;
  } else if (name === 'village') {
    angle = fov + portrait * 17;
  } else if (name === 'lakeside') {
    angle = fov + portrait * 24;
    distance = 1 + portrait * 0.11;
  } else {
    angle = fov + portrait * 15;
    if (name === 'flight') distance = 1 + portrait * 0.39;
  }
  const p = new T.Vector3(...v.position),
    target = new T.Vector3(...v.target);
  p.sub(target).multiplyScalar(distance).add(target);
  // Pull back along the water, not down the sloping sight line. The latter
  // submerges the lens when framing the boathouse in portrait orientation.
  if (name === 'lakeside' || name === 'overview') p.y = v.position[1];
  return { position: p.toArray(), target: target.toArray(), fov: angle };
}

// Fixed scenic shots. A local drift is applied to the framed position rather
// than accumulated in world space so a resize never changes the tour route.
export const tourStops = ['overview', 'lakeside', 'map', 'courtyard', 'village', 'flight'];
const shots = {
  overview: { seconds: 9, offset: [-13, 0.8, 1.2], pan: [0.7, 0.25, 0], zoom: 1.15 },
  lakeside: { seconds: 9, offset: [6.5, 0, -5.4], pan: [1.5, 0.65, 1], zoom: 1 },
  map: { seconds: 6, offset: [28, -48, -17], pan: [14, 4, -26], zoom: 3.7 },
  courtyard: { seconds: 8, offset: [-0.65, 0, -2.75], pan: [0.8, 4, -1.7], zoom: 1.4 },
  village: { seconds: 9, offset: [1.2, 0, -5.2], pan: [-1.5, 1, 0], zoom: 1.3 },
  flight: { seconds: 12, offset: [0, 9, 0], pan: [0, 0, 0], zoom: 3 },
};
export function shotLength(name) {
  return shots[name].seconds;
}
export function tourFrame(name, aspect, t) {
  const result = frameView(name, aspect);
  const { offset, pan, zoom } = shots[name];
  const u = smoothstep(t, 0, 1);
  if (name === 'flight') {
    const [px, , pz] = result.position,
      [tx, , tz] = result.target;
    const a = -0.87 * u;
    result.position[0] = tx + (px - tx) * Math.cos(a) + (pz - tz) * Math.sin(a);
    result.position[2] = tz + (pz - tz) * Math.cos(a) - (px - tx) * Math.sin(a);
  }
  for (let i = 0; i < 3; i++) {
    result.position[i] += offset[i] * u;
    result.target[i] += pan[i] * u;
  }
  result.fov -= zoom * u;
  return result;
}

// Retain a continuous dolly where there is open water. A brief dip to blue
// bridges distant cuts and enclosed courtyards without flying through masonry.
export function cameraMove(eye, target, fov, position, look, lens, duration, reduced) {
  const p0 = eye.clone(),
    p1 = new T.Vector3(...position);
  const t0 = target.clone(),
    t1 = new T.Vector3(...look);
  const open = (p) => p.z >= 85 && p.x > -90 && p.x < 146;
  const cut = !reduced && !(open(p0) && open(p1)) && p0.distanceTo(p1) > 10;
  const total = reduced ? 0 : cut ? 0.91 : duration;
  let elapsed = 0;
  return (dt) => {
    elapsed += dt;
    const t = total ? clamp(elapsed / total, 0, 1) : 1;
    const s = cut ? +(t >= 0.47) : smoothstep(t, 0, 1);
    const opacity = cut ? smoothstep(t, 0, 0.41) * (1 - smoothstep(t, 0.53, 1)) : 0;
    eye.lerpVectors(p0, p1, s);
    target.lerpVectors(t0, t1, s);
    if (!cut && !reduced && p0.distanceTo(p1) > 40) eye.y += Math.sin(Math.PI * s) * 3;
    return { fov: lerp(fov, lens, s), opacity, complete: t >= 1 };
  };
}
