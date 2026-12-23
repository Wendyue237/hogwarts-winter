import { buildWinterPitch, addPitchFlags, dressStands } from './winter-stadium.js';
import { dressLanding, dressHut } from './landing-details.js';
import { addSpruces } from './spruces.js';
import { buildHogsmeade } from './hogsmeade.js';
import { dressPaving } from './winter-paths.js';
import { buildClockCourt, addArmillary } from './clock-court.js';
import { casement, dressMasonry } from './gothic-surfaces.js';
import * as T from 'three';
import {
  wallColor as stoneTex,
  wallHeight as stoneRelief,
  roofColor as roofTex,
  woodColor,
  pathColor,
  rockGrain,
  createWinterGround,
  makeTrail,
} from './winter-surfaces.js';
import { addHighlands } from './highlands.js';
import { createBlackLake } from './black-lake.js';
import {
  placements,
  grounds,
  castleStairs,
  stairDistance,
  terrainHeight,
  terrainNoise as noise,
  lake,
} from './layout.js';
import { batchStatic, tileSurface } from './static-meshes.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
let seed = 73;
const rand = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
// First-party composition of the shrine's CC0 winter-compatible scans.
export const materials = {
  stone: new T.MeshStandardMaterial({
    map: stoneTex,
    bumpMap: stoneRelief,
    bumpScale: 0.095,
    roughness: 0.925,
    color: 0xf3efeb,
  }),
  trim: new T.MeshStandardMaterial({ color: 0x777c78, roughness: 0.89 }),
  roof: new T.MeshStandardMaterial({
    map: roofTex,
    bumpMap: roofTex,
    bumpScale: 0.038,
    color: 0xc8d4de,
    roughness: 0.77,
  }),
  snow: new T.MeshStandardMaterial({ color: 0xdce6e8, roughness: 0.93 }),
  dark: new T.MeshStandardMaterial({ color: 0x0d1a23, roughness: 0.78 }),
  glass: new T.MeshStandardMaterial({
    color: 0x26343e,
    emissive: 0xe6b477,
    emissiveIntensity: 0.08,
    roughness: 0.42,
    metalness: 0.1,
  }),
  gold: new T.MeshStandardMaterial({ color: 0x927e54, roughness: 0.6, metalness: 0.5 }),
  wood: new T.MeshStandardMaterial({
    map: woodColor,
    color: 0xb49b87,
    bumpMap: woodColor,
    bumpScale: 0.03,
    roughness: 0.88,
  }),
};
function mesh(parent, geo, mat, x = 0, y = 0, z = 0, rotation = 0) {
  const m = new T.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.y = rotation;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function box(g, w, h, d, x, y, z, mat = materials.stone) {
  const geo = new T.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv,
    ns = geo.attributes.normal,
    ps = geo.attributes.position;
  if (mat.map === stoneTex || mat.map === pathColor || mat.map === woodColor) {
    for (let i = 0; i < uv.count; i++) {
      let u = Math.abs(ns.getX(i)) > 0.5 ? ps.getZ(i) : ps.getX(i);
      let v = Math.abs(ns.getY(i)) > 0.5 ? ps.getZ(i) : ps.getY(i);
      uv.setXY(i, u / 6, v / 6);
    }
  }
  return mesh(g, geo, mat, x, y, z);
}
function cyl(g, r, h, x, y, z, mat = materials.stone, sides = 32, top = r) {
  const geo = new T.CylinderGeometry(top, r, h, sides);
  if (mat.map === stoneTex) {
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * r * 0.8, (uv.getY(i) * h) / 8);
  }
  return mesh(g, geo, mat, x, y, z);
}
function rod(g, a, b, r, mat = materials.trim) {
  const delta = b.clone().sub(a),
    m = mesh(g, new T.CylinderGeometry(r, r, delta.length(), 5), mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
  return m;
}
function archShape(w, h) {
  const s = new T.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(-w / 2, h * 0.66);
  s.quadraticCurveTo(-w * 0.42, h * 0.86, 0, h);
  s.quadraticCurveTo(w * 0.42, h * 0.86, w / 2, h * 0.66);
  s.lineTo(w / 2, 0);
  s.closePath();
  return s;
}
const archCache = new Map();
function archGeometry(w, h, width = 0, depth = 0) {
  const key = [w, h, width, depth].join('/');
  if (archCache.has(key)) return archCache.get(key);
  const outline = archShape(w + width * 2, h + width);
  if (width) outline.holes.push(new T.Path(archShape(w, h).getPoints(10)));
  const geometry = depth
    ? mergeVertices(new T.ExtrudeGeometry(outline, { depth, bevelEnabled: false, curveSegments: 5 }))
    : new T.ShapeGeometry(outline, 5);
  archCache.set(key, geometry);
  return geometry;
}
const paneCache = new Map();
const largeGlass = casement(true),
  smallGlass = casement(),
  shadedGlass = smallGlass.clone();
shadedGlass.userData.transmission = 0.411;
shadedGlass.color.setHex(0x6b7683);
const ice = new T.MeshStandardMaterial({ color: 0xadc6de, roughness: 0.22, metalness: 0.22 });
const lead = new T.MeshStandardMaterial({ color: 0x464443, roughness: 0.71, metalness: 0.2 });
const edging = new T.MeshStandardMaterial({ color: 0x999084, roughness: 0.91 });
function pane(w, h) {
  const key = w + '/' + h;
  if (!paneCache.has(key)) {
    const geo = archGeometry(w, h).clone();
    const { uv, position } = geo.attributes;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / w + 0.5, position.getY(i) / h);
    paneCache.set(key, geo);
  }
  return paneCache.get(key);
}
function circularMoulding(g, x, y, z, r, thick, mat = materials.trim) {
  return mesh(g, new T.TorusGeometry(r, thick, 5, 24), mat, x, y, z);
}
function windowArch(g, w, h, x, y, z, rot = 0, lit = true) {
  const group = new T.Group();
  group.position.set(x, y, z);
  group.rotation.y = rot;
  g.add(group);
  const molding = Math.min(0.21, w * 0.157);
  const grand = w >= 2.1 && h > 3.3,
    tall = w >= 1.15 && h >= 3;
  const windowLight = grand
    ? largeGlass
    : Math.sin(x * 14.77 + y * 8.17 + z * 19.81 + rot) < -0.436
      ? shadedGlass
      : smallGlass;
  if (lit !== null) mesh(group, pane(w, h), lit ? windowLight : materials.dark, 0, 0, 0.028);
  mesh(group, archGeometry(w, h, molding * 0.48, 0.07), materials.dark, 0, 0, 0.032);
  mesh(group, archGeometry(w + molding * 0.96, h + molding * 0.48, molding, 0.164), materials.trim, 0, 0, 0.057);
  box(group, w + molding * 3.2, 0.127, 0.33, 0, 0, 0.098, edging);
  if (tall) {
    mesh(group, archGeometry(w + molding * 2.96, h + molding * 1.48, 0.068, 0.205), edging, 0, 0, 0.06);
    box(group, w + molding * 4.6, 0.072, 0.407, 0, 0.085, 0.112, materials.snow);
    box(group, w + molding * 3.8, 0.224, 0.253, 0, -0.15, 0.077, materials.trim);
    for (const side of [-1, 1]) {
      const px = side * (w * 0.5 + molding * 1.38);
      box(group, molding * 1.42, 0.187, 0.27, px, h * 0.643, 0.16, edging);
      box(group, molding * 1.36, 0.2, 0.3, px, 0.275, 0.134, materials.trim);
    }
  }
  if (lit === null) return group;
  const columns = grand ? 4 : tall ? 2 : 1;
  const radius = Math.min(w * 0.055, 0.105);
  for (let i = 1; i < columns; i++) {
    const u = w * (i / columns - 0.5);
    box(group, radius, h * 0.649, 0.13, u, h * 0.3245, 0.132, lead);
  }
  box(group, w, 0.055, 0.075, 0, h * 0.401, 0.096, lead);
  if (tall) {
    const sill = h * 0.61;
    for (let i = 0; i < columns; i++) {
      const ww = w / columns,
        xx = ww * (i + 0.5) - w * 0.5;
      const cuspHeight = sill + ww * 0.46;
      const points = [
        [xx - ww * 0.5, sill - 0.14, 0.157],
        [xx - ww * 0.433, sill + 0.113, 0.157],
        [xx, cuspHeight, 0.157],
        [xx + ww * 0.433, sill + 0.113, 0.157],
        [xx + ww * 0.5, sill - 0.14, 0.157],
      ];
      for (let k = 0; k < 4; k++)
        rod(group, new T.Vector3(...points[k]), new T.Vector3(...points[k + 1]), radius * 0.51, lead);
    }
    const cy = h * 0.742,
      rad = Math.min(w * 0.255, h * 0.126);
    circularMoulding(group, 0, cy, 0.136, rad, Math.min(0.054, w * 0.026), lead);
    if (grand) {
      circularMoulding(group, 0, cy, 0.16, rad * 1.115, 0.043, edging);
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI * 0.25;
        circularMoulding(
          group,
          Math.sin(a) * rad * 0.645,
          cy + Math.cos(a) * rad * 0.645,
          0.179,
          rad * 0.237,
          rad * 0.033,
          lead
        );
      }
      circularMoulding(group, 0, cy, 0.18, rad * 0.208, 0.034, materials.gold);
      for (const sign of [-1, 1]) {
        rod(
          group,
          new T.Vector3(sign * w * 0.476, h * 0.625, 0.153),
          new T.Vector3(sign * rad * 0.48, cy + rad * 0.91, 0.153),
          0.052,
          lead
        );
      }
    }
  }
  return group;
}

function roof(g, r, h, x, y, z, sides = 32) {
  const main = r > 3.4,
    detail = r > 1.22;
  const geo = new T.CylinderGeometry(0.02, r, h, sides, main ? 14 : detail ? 6 : 1);
  const { uv, position } = geo.attributes;
  for (let i = 0; i < uv.count; i++) {
    const t = Math.max(0, (position.getY(i) + h / 2) / h);
    const brim = 1 + 0.068 * Math.exp(-19 * t) - 0.038 * Math.sin(t * Math.PI);
    position.setX(i, position.getX(i) * brim);
    position.setZ(i, position.getZ(i) * brim);
    uv.setXY(i, uv.getX(i) * Math.max(1, Math.round(r * 1.025)), (uv.getY(i) * h) / 5.1);
  }
  geo.computeVertexNormals();
  mesh(g, geo, materials.roof, x, y + h / 2, z);
  const eave = r * 1.068;
  cyl(g, eave + 0.018, 0.106, x, y + 0.01, z, materials.snow, sides);
  if (detail) {
    cyl(g, eave, 0.215, x, y - 0.13, z, lead, sides, eave * 0.99);
    cyl(g, eave * 0.981, 0.19, x, y - 0.31, z, materials.trim, sides, eave);
  }
  const num = main ? 16 : detail ? 9 : 5;
  for (let i = 0; i < num; i++) {
    const a = (i * 2 * Math.PI) / num;
    const ridgeAt = (t) => {
      const brim = 1 + 0.068 * Math.exp(-19 * t) - 0.038 * Math.sin(t * Math.PI);
      const radius = (r * (1 - t) + 0.025) * brim;
      return new T.Vector3(x + Math.sin(a) * radius, y + h * t + 0.045, z + Math.cos(a) * radius);
    };
    const levels = main ? [0, 0.075, 0.27, 0.56, 1] : detail ? [0, 0.17, 1] : [0, 1];
    for (let j = 1; j < levels.length; j++)
      rod(g, ridgeAt(levels[j - 1]), ridgeAt(levels[j]), main ? 0.066 : detail ? 0.043 : 0.022, lead);
  }
  const finial = main ? 1.92 : detail ? 1.24 : 0.54;
  cyl(g, finial * 0.064, finial * 1.42, x, y + h + finial * 0.43, z, materials.gold, 8, 0.008);
  if (detail) {
    cyl(g, 0.095, 0.22, x, y + h + 0.15, z, materials.gold, 8, 0.183);
    mesh(g, new T.SphereGeometry(main ? 0.2 : 0.127, 8, 6), materials.gold, x, y + h + finial * 0.33, z);
    cyl(g, 0.12, 0.37, x, y + h - 0.28, z, lead, 8, 0.18);
  }
}
function ring(g, r, y, x, z, snow = true) {
  cyl(g, r, 0.225, x, y, z, materials.trim);
  cyl(g, r * 0.98, 0.124, x, y - 0.159, z, lead);
  if (snow) cyl(g, r + 0.025, 0.078, x, y + 0.154, z, materials.snow);
}
function roundTower(g, x, z, r, h, rh, base = 0) {
  const big = r > 3,
    small = r < 1.2;
  const sides = big ? 48 : small ? 12 : 24;
  cyl(g, r, h, x, base + h / 2, z, materials.stone, sides);
  ring(g, r + Math.min(0.28, r * 0.27), base + 0.25, x, z);
  if (!small) ring(g, r + 0.117, base + h * 0.46, x, z);
  ring(g, r + Math.min(0.42, r * 0.33), base + h - 0.185, x, z);
  const count = big ? 12 : small ? 4 : 6;
  const width = Math.min(0.87, r * 0.5);
  for (let a = 0; a < count; a++) {
    const angle = (a * Math.PI * 2) / count;
    const px = x + Math.sin(angle) * (r + 0.035),
      pz = z + Math.cos(angle) * (r + 0.035);
    for (let y = base + (small ? 3.1 : 3.2); y < base + h - 2.2; y += small ? 6.6 : 4.93)
      windowArch(g, width, big ? 2.46 : small ? 1.75 : 2.205, px, y, pz, angle, rand() > (big ? 0.31 : 0.56));
    if (small) continue;
    const theta = angle + Math.PI / count;
    const rib = new T.Group();
    rib.rotation.y = theta;
    rib.position.set(x, base, z);
    g.add(rib);
    const rw = big ? 0.49 : 0.31;
    box(rib, rw, h - 0.72, 0.418, 0, h * 0.5, r + 0.017);
    for (const fraction of big ? [0.31, 0.605, 0.87] : [0.48, 0.88]) {
      const level = fraction * h;
      box(rib, rw + 0.145, 0.275, 0.53, 0, level, r + 0.056, materials.trim);
      box(rib, rw + 0.156, 0.068, 0.559, 0, level + 0.17, r + 0.072, materials.snow);
    }
    box(rib, rw + 0.17, 0.42, 0.63, 0, h - 0.475, r + 0.075, materials.trim);
  }
  if (big) {
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16;
      const stone = box(
        g,
        0.314,
        0.72,
        0.42,
        x + Math.sin(a) * (r + 0.191),
        base + h - 0.735,
        z + Math.cos(a) * (r + 0.191),
        edging
      );
      stone.rotation.y = a;
    }
    cyl(g, r + 0.27, 0.33, x, base + h - 0.56, z, materials.trim, 48, r + 0.4);
    ring(g, r + 0.202, base + h - 1.32, x, z);
  }
  roof(g, r + (small ? 0.24 : big ? 0.61 : 0.405), rh, x, base + h, z, big ? 48 : small ? 12 : 24);
}
function gable(g, w, d, h, x, y, z, heavySnow = false) {
  const roofGroup = new T.Group();
  roofGroup.position.set(x, y, z);
  g.add(roofGroup);
  const half = w / 2,
    front = d / 2,
    back = -front;
  const roofPositions = [],
    roofUV = [],
    endPositions = [],
    endUV = [];
  for (const side of [-1, 1]) {
    const eave = side * half;
    const corners = [
      [eave, 0, back],
      [eave, 0, front],
      [0, h, back],
      [0, h, front],
    ];
    const order = side > 0 ? [0, 2, 1, 1, 2, 3] : [0, 1, 2, 1, 3, 2];
    for (const index of order) {
      const point = corners[index];
      roofPositions.push(...point);
      roofUV.push(point[2] / 6, ((point[1] / h) * Math.hypot(h, half)) / 6);
    }

    const face = [
      [-half, 0, side * front],
      [half, 0, side * front],
      [0, h, side * front],
    ];
    for (const k of side > 0 ? [0, 1, 2] : [1, 0, 2]) {
      endPositions.push(...face[k]);
      endUV.push(face[k][0] / 6, face[k][1] / 6);
    }
  }
  for (const [positions, uv, mat] of [
    [roofPositions, roofUV, materials.roof],
    [endPositions, endUV, materials.stone],
  ]) {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geometry.computeVertexNormals();
    mesh(roofGroup, geometry, mat);
  }
  dressGable(roofGroup, half, front, h, heavySnow);
  return roofGroup;
}
function oculus(g, x, y, z, r, lit = true) {
  mesh(g, new T.CircleGeometry(r, 32), lit ? largeGlass : materials.dark, x, y, z + 0.026);
  circularMoulding(g, x, y, z + 0.095, r + 0.082, 0.135, edging);
  circularMoulding(g, x, y, z + 0.116, r * 0.935, 0.048, lead);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI * 0.25;
    const along = (q) => new T.Vector3(x + Math.sin(a) * r * q, y + Math.cos(a) * r * q, z + 0.124);
    rod(g, along(0.095), along(0.94), 0.038, lead);
    circularMoulding(g, x + Math.sin(a) * r * 0.615, y + Math.cos(a) * r * 0.615, z + 0.148, r * 0.223, 0.031, lead);
  }
  circularMoulding(g, x, y, z + 0.13, r * 0.22, 0.053, materials.gold);
}
function dressGable(g, half, front, h, heavySnow) {
  const large = half > 3.25,
    mid = half > 1.16;
  if (!mid) return;
  const thickness = large ? 0.135 : 0.069;
  const height = h + thickness * 0.52;
  rod(g, new T.Vector3(0, height, -front), new T.Vector3(0, height, front), thickness, materials.trim);
  for (const side of [-1, 1]) {
    const z = side * front;
    for (const sign of [-1, 1]) {
      const delta = new T.Vector3(half * sign, -h, 0);
      const a = new T.Vector3(0, height, z);
      const b = a.clone().add(delta);
      const edge = box(
        g,
        thickness * 2.1,
        delta.length() + 0.18,
        thickness * 2.22,
        sign * half * 0.5,
        h * 0.5,
        z,
        materials.trim
      );
      edge.rotation.z = Math.atan2(sign * half, h);
      rod(g, a, b, thickness * 0.68, materials.snow);
      if (!large) continue;
      const count = Math.floor(delta.length() / 0.93);
      for (let j = 1; j < count; j++) {
        const point = a.clone().lerp(b, j / count);
        const corbel = box(g, 0.27, 0.27, 0.36, point.x, point.y + 0.03, z, edging);
        corbel.rotation.z = Math.atan2(sign * half, h);
      }
      if (!heavySnow) {
        const pillar = sign * (half - 0.23);
        box(g, 0.43, 1.03, 0.5, pillar, 0.13, z, edging);
        cyl(g, 0.224, 0.86, pillar, 1.09, z, materials.trim, 8, 0.024);
        mesh(g, new T.SphereGeometry(0.078, 8, 6), materials.gold, pillar, 1.57, z);
      }
    }
    if (large) {
      cyl(g, 0.148, 0.89, 0, h + 0.34, z, materials.trim, 8, 0.061);
      mesh(g, new T.SphereGeometry(0.137, 8, 6), materials.gold, 0, h + 0.82, z);
      cyl(g, 0.068, 0.69, 0, h + 1.12, z, materials.gold, 6, 0.01);
    }
    if (large && h > 3.65 && !heavySnow) {
      const face = new T.Group();
      face.rotation.y = side > 0 ? 0 : Math.PI;
      face.position.z = z;
      g.add(face);
      const r = Math.min(half * 0.223, h * 0.186);
      oculus(face, 0, h * 0.349, 0.054, r, true);
      box(face, half * 2.04, 0.21, 0.31, 0, 0.045, 0.077, edging);
      box(face, half * 2.07, 0.087, 0.39, 0, 0.21, 0.088, materials.snow);
      if (h > 9) {
        for (const sign of [-1, 1]) {
          box(face, 0.29, h * 0.71, 0.3, sign * 0.95, h * 0.351, 0.05, materials.trim);
          windowArch(face, 0.64, 3.2, sign * 0.44, h * 0.486, 0.045, 0, false);
        }
      }
    }
  }
  for (const sign of [-1, 1]) {
    box(g, 0.18, 0.315, front * 2.02, sign * half, -0.104, 0, lead);
    box(g, 0.25, 0.11, front * 2.02, sign * half, 0.095, 0, materials.snow);
    if (!large) continue;
    const count = Math.ceil(front / 1.1);
    for (let j = 0; j < count; j++) {
      const z = ((j + 0.5) * front * 2) / count - front;
      box(g, 0.52, 0.33, 0.265, sign * (half - 0.18), -0.32, z, materials.trim);
      // Short ice teeth at the low edge of the slate gutter.
      if (Math.sin(j * 9.76 + front + sign) < 0.04) continue;
      for (let k = 0; k < 6; k++) {
        const t = 0.5 + 0.5 * Math.sin(k * 11.32 - j * 2.76 + front);
        const drop = 0.121 + t * t * 0.443 + (heavySnow ? 0.116 : 0);
        cyl(g, 0.004, drop, sign * (half + 0.047), -0.19 - drop / 2, z + 0.111 * k + 0.25, ice, 5, 0.031 + 0.036 * t);
      }
    }
  }
}
// A lower pair of oak leaves is recessed under the illuminated fanlight.
function entrance(g, x, y, z, w, h) {
  const surround = windowArch(g, w, h, x, y, z, 0, true);
  const d = Math.min(3.2, h * 0.46);
  box(surround, w, 0.146, 0.435, 0, d + 0.09, 0.14, edging);
  box(surround, w, d, 0.179, 0, d * 0.5, 0.168, materials.wood);
  for (let i = 0; i <= 14; i++) {
    const px = (i / 14 - 0.5) * w;
    box(surround, i % 7 === 0 ? 0.125 : 0.024, d, 0.047, px, d * 0.5, 0.27, lead);
  }
  for (const sign of [-1, 1]) {
    for (const fraction of [0.17, 0.73, 0.88]) {
      box(surround, w * 0.397, 0.117, 0.075, sign * w * 0.296, d * fraction, 0.296, lead);
      for (const offset of [0.15, 0.25, 0.35, 0.45])
        mesh(surround, new T.SphereGeometry(0.036, 6, 4), materials.gold, sign * w * offset, d * fraction, 0.34);
    }
    circularMoulding(surround, sign * 0.235, 1.225, 0.334, 0.137, 0.033, materials.gold);
    box(surround, 0.38, d + 0.1, 0.37, sign * (w / 2 + 0.45), d / 2, 0.127, materials.stone);
    box(surround, 0.56, 0.225, 0.545, sign * (w / 2 + 0.45), 0.2, 0.138, edging);
    box(surround, 0.54, 0.225, 0.514, sign * (w / 2 + 0.45), d, 0.138, edging);
  }
  for (let i = 0; i < 3; i++) {
    box(surround, w + 0.84 + i * 0.35, 0.185, 0.41, 0, -0.064 - i * 0.177, 0.28 + i * 0.41, materials.trim);
    box(surround, w + 0.84 + i * 0.35, 0.04, 0.177, 0, 0.047 - i * 0.177, 0.43 + i * 0.41, materials.snow);
  }
}
function hall(g, x, z, w, d, h, mainDoor = false) {
  box(g, w, h, d, x, h / 2, z);
  box(g, w + 0.5, 0.36, d + 0.5, x, h - 0.22, z, materials.trim);
  box(g, w + 0.25, 0.23, d + 0.24, x, h - 0.59, z, edging);
  box(g, w + 0.32, 0.39, d + 0.36, x, 0.43, z, materials.trim);
  gable(g, w + 1, d + 1, w * 0.65, x, h, z);
  const num = Math.max(1, Math.floor(d / 3.12));
  for (const side of [-1, 1]) {
    const face = new T.Group();
    face.position.set(x + side * w * 0.5, 0, z);
    face.rotation.y = side * Math.PI * 0.5;
    g.add(face);
    box(face, d + 0.13, 0.21, 0.346, 0, h * 0.218, 0.064, materials.trim);
    for (let i = 0; i < num; i++) {
      const px = d * ((i + 0.5) / num - 0.5),
        xx = d * ((i + 1) / num - 0.5);
      windowArch(face, Math.min((d / num) * 0.456, 1.63), h * 0.57, px, h * 0.243, 0.035);
      box(face, 0.477, h + 0.3, 0.56, xx, h * 0.5, 0.138, materials.stone);
      box(face, 0.658, h * 0.34, 0.796, xx, h * 0.17, 0.172, materials.stone);
      box(face, 0.83, 0.22, 0.899, xx, h * 0.34, 0.173, edging);
      box(face, 0.82, 0.074, 0.895, xx, h * 0.34 + 0.14, 0.187, materials.snow);
      box(face, 0.663, 0.33, 0.69, xx, h - 0.87, 0.178, edging);
      box(face, 0.756, 0.098, 0.74, xx, h - 0.65, 0.19, materials.snow);
      if (h > 10 && d > 12) {
        box(face, 0.354, 0.77, 0.36, xx, h + 0.29, 0.125, materials.trim);
        cyl(face, 0.19, 1.075, xx, h + 1.2, 0.125, materials.trim, 8, 0.02);
        box(face, 0.492, 0.102, 0.495, xx, h + 0.702, 0.125, materials.snow);
        if (h >= 13) windowArch(face, 0.79, 1.63, px, 0.5, 0.04, 0, false);
        // Shallow dormers interrupt the long roof in the teaching ranges.
        if (i % 2 === 0 && d > 20 && !mainDoor) {
          box(face, 1.25, 1.65, 1.23, px, h + 1.75, -w * 0.21);
          gable(face, 1.54, 1.583, 1.271, px, h + 2.56, -w * 0.21);
          windowArch(face, 0.58, 1.18, px, h + 1.29, -w * 0.21 + 0.654, 0, i % 4 === 0);
        }
      }
    }
  }
  if (mainDoor) entrance(g, x, 0.51, z + d * 0.5 + 0.036, w * 0.453, h * 0.827);
  else windowArch(g, w * 0.45, h * 0.65, x, h * 0.22, z + d / 2 + 0.034);
  for (const sign of [-1, 1]) roundTower(g, x + (sign * w) / 2, z + d / 2, 0.7, h + 1, 4);
}
function viaduct(g) {
  const { start, end } = grounds.bridge,
    L = end[0] - start[0],
    mid = (start[0] + end[0]) * 0.5,
    z = start[2];
  const n = 4,
    span = L / n,
    spring = -5.55;
  box(g, L, 1.13, 4.87, mid, 0.285, z);
  box(g, L, 0.14, 5.06, mid, 0.911, z, materials.snow);
  // Solid spandrels, keystones and built-up bases under the pier caps.
  for (let j = 0; j <= n; j++) {
    const x = start[0] + span * j;
    box(g, 1.37, 30, 4.3, x, -15, z);
    box(g, 1.745, 19.1, 4.84, x, -15.18, z);
    box(g, 2.38, 4.4, 5.29, x, -23.8, z);
    for (const [level, width, d, h] of [
      [-21.59, 2.57, 5.58, 0.51],
      [-9.31, 1.85, 4.93, 0.277],
      [-6.54, 1.95, 5.12, 0.3],
      [-6.16, 2.22, 5.43, 0.44],
      [-5.84, 2.32, 5.56, 0.18],
    ]) {
      box(g, width, h, d, x, level, z, materials.trim);
      box(g, width + 0.09, 0.062, d + 0.083, x, level + h / 2 + 0.018, z, materials.snow);
    }
    for (const sign of [-1, 1]) {
      box(g, 0.576, 5.65, 0.34, x, -2.953, z + sign * 2.259, edging);
      box(g, 0.815, 0.861, 0.69, x, -0.374, z + sign * 2.29, materials.trim);
    }
    if (j === n) break;
    const cx = x + span * 0.5;
    const arch = new T.Shape();
    const r = span * 0.5 - 0.67;
    arch.moveTo(-span * 0.5, 0);
    arch.lineTo(-span * 0.5, spring);
    arch.lineTo(-r, spring);
    arch.bezierCurveTo(-r, -2.84, -r * 0.54, -1.65, 0, -1.12);
    arch.bezierCurveTo(r * 0.54, -1.65, r, -2.84, r, spring);
    arch.lineTo(span * 0.5, spring);
    arch.lineTo(span * 0.5, 0);
    arch.closePath();
    const body = new T.ExtrudeGeometry(arch, { depth: 4.3, bevelEnabled: false, curveSegments: 12 });
    const uv = body.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 5.3, uv.getY(i) / 5.3);
    mesh(g, body, materials.stone, cx, 0, z - 2.15);
    for (const side of [-1, 1]) {
      const pz = z + side * 2.21;
      for (const sign of [-1, 1]) {
        const curve = new T.CubicBezierCurve3(
          new T.Vector3(cx + sign * r, spring, pz),
          new T.Vector3(cx + sign * r, -2.84, pz),
          new T.Vector3(cx + sign * r * 0.54, -1.65, pz),
          new T.Vector3(cx, -1.12, pz)
        );
        const pts = curve.getPoints(13);
        for (let k = 1; k < pts.length; k++) {
          const a = pts[k - 1],
            b = pts[k],
            center = a.clone().lerp(b, 0.5);
          const m = box(
            g,
            0.415,
            a.distanceTo(b) * 0.982,
            0.265,
            center.x,
            center.y,
            center.z,
            k % 3 ? materials.trim : edging
          );
          m.rotation.z = -Math.atan2(b.x - a.x, b.y - a.y);
        }
      }
      box(g, 0.523, 0.628, 0.392, cx, -1.124, pz, edging);
    }
  }
  for (const sign of [-1, 1]) {
    const pz = z + sign * 2.31;
    box(g, L, 0.213, 0.585, mid, 0.17, pz, edging);
    box(g, L, 0.212, 0.454, mid, 0.99, pz, materials.trim);
    box(g, L, 0.133, 0.372, mid, 1.806, pz, materials.trim);
    box(g, L, 0.092, 0.396, mid, 1.923, pz, materials.snow);
    for (let k = 0; k <= 48; k++) {
      const x = start[0] + (k * L) / 48;
      if (k % 12 === 0) {
        box(g, 0.668, 1.66, 0.675, x, 1.41, pz);
        box(g, 0.845, 0.202, 0.832, x, 2.163, pz, edging);
        box(g, 0.87, 0.086, 0.883, x, 2.298, pz, materials.snow);
      } else {
        box(g, 0.109, 0.86, 0.154, x, 1.38, pz, materials.trim);
        box(g, 0.196, 0.17, 0.213, x, 1.66, pz, edging);
      }
    }
  }
}
function optimize(group) {
  return batchStatic(group, (parent, geometry, material) => {
    const m = mesh(parent, geometry, material.clone());
    if (material.userData.pitch) dressStands(m.material);
    else if (material.userData.pavingRadius) dressPaving(m.material);
    else dressMasonry(m.material);
    m.userData.originalEmissive = m.material.emissive?.clone();
    m.userData.originalIntensity = m.material.emissiveIntensity;
  });
}
export const catalog = [
  {
    id: 'central',
    name: '中央主塔',
    en: 'The Grand Spire',
    category: '城堡主体 / 层叠塔群',
    material: '深灰石砌 · 覆雪板岩',
    feature: '多层尖拱窗与环形扶壁',
    desc: '层叠的尖顶与附属小塔构成画面中心。石墙上的竖向扶壁将视线引向高处，积雪沿飞檐与屋脊勾勒出建筑的轮廓。',
  },
  {
    id: 'astronomy',
    name: '大阶梯塔',
    en: 'The Grand Staircase Tower',
    category: '西侧高塔 / 临湖圆塔',
    material: '风化石墙 · 尖锥瓦顶',
    feature: '高耸圆塔与放射状屋脊',
    desc: '隔着黑湖，最先看见的是大阶梯塔的尖顶。积雪沿着一圈石檐落下，下面是层层叠叠的拱窗。',
  },
  {
    id: 'bell',
    name: '天文与钟塔',
    en: 'The Astronomy Tower',
    category: '北侧高塔 / 开敞钟室',
    material: '灰石 · 铜钟 · 雪檐',
    feature: '尖拱钟室与四角小尖塔',
    desc: '狭长的方形塔身从建筑群中升起。上层开敞的尖拱钟室容纳一口铜钟，四周的小尖塔与陡屋顶形成向上的节奏。',
  },
  {
    id: 'hall',
    name: '大礼堂',
    en: 'The Great Hall',
    category: '西翼建筑 / 高窗礼堂',
    material: '石砌扶壁 · 板岩双坡顶',
    feature: '连续高窗与陡峭山墙',
    desc: '长形礼堂依偎在高塔下方，尖拱窗与外侧扶壁交替排列。冬日的石墙冷峻，而暮色中亮起的窗光让城堡有了生活的温度。',
  },
  {
    id: 'courtyard',
    name: '庭院与回廊',
    en: 'The Courtyard',
    category: '低层建筑 / 围合空间',
    material: '石拱廊 · 积雪露台',
    feature: '开放式尖拱与层层栏杆',
    desc: '塔楼之间留出一片安静的雪地。低矮的回廊连接两翼，在高塔密集的垂直线条之间，提供一段可以缓缓穿行的水平空间。',
  },
  {
    id: 'bridge',
    name: '山谷石桥',
    en: 'The Stone Bridge',
    category: '临湖石桥 / 山谷通道',
    material: '石砌桥墩 · 雪覆桥面',
    feature: '连续拱洞与细石栏杆',
    desc: '石桥横跨两片临湖高地之间的峡谷，将西侧礼堂与东侧庭院相连。桥下的岩壁一直落到黑湖水面，桥头两端都连接城堡露台。',
  },
  {
    id: 'east',
    name: '东翼尖塔',
    en: 'The Eastern Spires',
    category: '东侧建筑 / 尖顶群落',
    material: '暗色瓦顶 · 细石窗框',
    feature: '主尖顶与四角细长辅塔',
    desc: '从东翼的回廊望去，几座细长的尖塔簇拥着中央的圆塔。窄长窗洞、锐利屋脊与附属角塔，在雪山的浅色背景前形成清晰的剪影。',
  },
  {
    id: 'gate',
    name: '门楼',
    en: 'The Gatehouse',
    category: '前景建筑 / 入口塔楼',
    material: '粗砌石块 · 木门 · 雪帽',
    feature: '双塔门洞与铜色尖顶',
    desc: '前景的小型双塔门楼承接主城堡的尺度。穿过深色尖拱门洞，视线会自然落向庭院与中央主塔，为整个建筑群增加一层空间。',
  },
];
catalog.push(
  {
    id: 'raven',
    name: '拉文克劳塔',
    en: 'Ravenclaw Tower',
    category: '西北高塔 / 学院休息室',
    material: '灰石 · 蓝灰板岩',
    feature: '面向高空的圆形高窗',
    desc: '独立高塔位于西侧礼堂后方。拉文克劳的入口随塔身定位，沿高窗推进可以进入休息室。',
  },
  {
    id: 'library',
    name: '北翼与图书馆',
    en: 'The Northern Wings',
    category: '北侧建筑 / 连通廊道',
    material: '石墙 · 覆雪长屋顶',
    feature: '围合庭院的横向连廊',
    desc: '北侧教学长翼连接拉文克劳塔、大阶梯塔与中央塔。图书馆和侧翼继续通向钟塔、东翼、庭院与门楼。西侧廊楼接到石桥桥头，使两片高地上的建筑形成连续整体。',
  },
  {
    id: 'boathouse',
    name: '船屋与临湖阶梯',
    en: 'The Boathouse',
    category: '南侧湖岸 / 水上入口',
    material: '石砌台阶 · 木码头 · 划艇',
    feature: '沿悬崖折返的阶梯',
    desc: '从大礼堂露台沿折返石阶下行，抵达黑湖水边的船屋。木栈桥和小艇停靠在低于城堡约二十五米的水面。',
  },
  {
    id: 'quidditch',
    name: '魁地奇球场',
    en: 'The Quidditch Pitch',
    category: '东北场地 / 露天球场',
    material: '草坪 · 木看台 · 铜环',
    feature: '连续阶梯看台 · 棋盘布幔 · 六座高低球环',
    desc: '球场位于城堡东侧的独立平坦场地。十二座高耸的学院亭塔以连续阶梯看台相连，棋盘格布幔、木栏杆和观众围绕条纹草坪，两端各有三座金色球环。',
  },
  {
    id: 'hagrid',
    name: '海格小屋与菜园',
    en: 'Hagrid’s Hut',
    category: '西侧林缘 / 小屋与南瓜地',
    material: '粗石 · 木围栏 · 南瓜',
    feature: '禁林边缘的小屋与菜园',
    desc: '低矮的圆形石屋坐落在城堡西侧，背后紧接浓密的禁林。前方留出木门石阶、南瓜菜园与通向城堡的小路，分层屋顶和粗石烟囱构成轮廓。',
  },
  {
    id: 'owlery',
    name: '猫头鹰棚屋',
    en: 'The Owlery',
    category: '北侧山丘 / 独立塔楼',
    material: '风化石 · 深色瓦顶',
    feature: '山丘上的开放式圆塔',
    desc: '远离主城堡的棚屋立在后方独立山丘上，与禁林和球场共同构成城堡的北侧背景。',
  }
);
catalog.push(
  ...[
    [
      'hogsmeade',
      '霍格莫德村',
      'Hogsmeade',
      '沿弯曲主街展开的雪顶村庄。从黑湖西岸的山路一路向南，就能看到村口的灯串和烟囱。顺着石板路走，三把扫帚就在前面。',
    ],
    ['broomsticks', '三把扫帚', 'The Three Broomsticks', '霍格莫德热闹而温暖的酒吧，由罗斯默塔女士经营。'],
    ['honeydukes', '蜂蜜公爵', 'Honeydukes', '出售魔法糖果的糖果店，地下室有通往霍格沃茨的秘密通道。'],
    ['zonkos', '佐科笑话店', 'Zonko’s Joke Shop', '深受学生欢迎的魔法笑话商店。'],
    ['hogshead', '猪头酒吧', 'The Hog’s Head', '位于村中的另一间酒吧，安排在偏静的小巷。'],
    ['shack', '尖叫棚屋', 'The Shrieking Shack', '村庄边缘废弃的旧屋，封板窗和暗色立面与主街形成对比。'],
  ].map(([id, name, en, desc]) => ({
    id,
    name,
    en,
    desc,
    category: '霍格莫德 / 雪中村落',
    material: '石墙 · 木构 · 覆雪板岩',
    feature: '陡坡山墙 · 高烟囱 · 凸出橱窗',
  }))
);
export function createCastle(scene) {
  const roots = new Map();
  for (const info of catalog) {
    const g = new T.Group();
    g.name = info.id;
    g.userData.info = info;
    roots.set(info.id, g);
  }
  let g = roots.get('central');
  box(g, 12, 23, 12, 0, 11.5, 0);
  for (let h of [1, 8, 16, 23]) {
    box(g, 12.6, 0.45, 12.6, 0, h, 0, materials.trim);
    box(g, 12.7, 0.1, 12.7, 0, h + 0.28, 0, materials.snow);
  }
  for (let a = 0; a < 4; a++) {
    const face = new T.Group();
    face.rotation.y = (a * Math.PI) / 2;
    g.add(face);
    for (let x of [-4, 0, 4]) {
      windowArch(face, 2.2, 5.6, x, 17, 6.04);
      windowArch(face, 1.4, 4, x, 10, 6.04);
      windowArch(face, 1.7, 5, x, 2, 6.04);
    }
    for (let x of [-5.8, -2, 2, 5.8]) {
      box(face, 0.55, 24, 1.0, x, 12, 6.05);
      box(face, 0.7, 0.12, 1.2, x, 24.1, 6.05, materials.snow);
    }
    for (let x of [-4.8, -2.4, 0, 2.4, 4.8]) windowArch(face, 1.85, 2.2, x, 7.6, 6.65, 0, false);
  }
  cyl(g, 6.9, 6, 0, 26, 0, materials.stone, 12);
  ring(g, 7.2, 29, 0, 0);
  roof(g, 7.8, 24, 0, 29, 0, 24);
  for (const [x, z] of [
    [-6, -6],
    [6, -6],
    [-6, 6],
    [6, 6],
  ])
    roundTower(g, x, z, 1.6, 26, 10);
  for (let a = 0; a < 4; a++) {
    const dorm = new T.Group();
    dorm.rotation.y = (a * Math.PI) / 2;
    g.add(dorm);
    box(dorm, 2.6, 5, 2.5, 0, 33, 5.1);
    windowArch(dorm, 1.6, 3.6, 0, 30.6, 6.4);
    gable(dorm, 3.2, 3.2, 3, 0, 35.5, 5.2);
  }
  for (let a = 0; a < 8; a++) {
    const angle = a * Math.PI * 0.25;
    const face = new T.Group();
    face.rotation.y = angle;
    g.add(face);
    windowArch(face, 1.51, 3.85, 0, 24, 6.963, 0, a % 3 !== 1);
  }
  ring(g, 7.09, 23.61, 0, 0);
  ring(g, 7.28, 28.28, 0, 0);
  g = roots.get('astronomy');
  roundTower(g, -15, -7, 5.1, 34, 24);
  for (let a = 0; a < 16; a++) {
    const t = (a * Math.PI) / 8;
    box(g, 0.5, 2, 0.5, -15 + Math.sin(t) * 5.25, 32.2, -7 + Math.cos(t) * 5.25, materials.trim);
  }
  roundTower(g, -11, -15, 1.6, 24, 13);
  hall(g, -11, -8, 4, 17, 13);
  // Roof dormers and the corbelled crown follow the supplied tower elevation.
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < 12; i++) {
      const a = ((i + (row % 2) * 0.5) / 12) * Math.PI * 2,
        y = 37 + row * 5.4,
        r = 5.85 * (1 - (y - 34) / 24),
        dorm = new T.Group();
      dorm.position.set(-15 + Math.sin(a) * r, y, -7 + Math.cos(a) * r);
      dorm.rotation.y = a;
      g.add(dorm);
      box(dorm, 0.7, 1.25, 0.65, 0, 0.45, 0);
      windowArch(dorm, 0.43, 0.85, 0, 0.03, 0.34, 0, false);
      gable(dorm, 0.92, 0.9, 0.7, 0, 1.05, 0);
    }
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    for (let tier = 0; tier < 3; tier++) {
      const r = 5.1 + tier * 0.15,
        b = box(g, 0.32, 0.3, 0.5, -15 + Math.sin(a) * r, 32.6 + tier * 0.32, -7 + Math.cos(a) * r, materials.trim);
      b.rotation.y = a;
    }
  }
  ring(g, 5.62, 33.65, -15, -7);
  ring(g, 5.48, 30.8, -15, -7);
  g = roots.get('bell');
  const bx = 17,
    bz = -6;
  box(g, 7.5, 36, 8, bx, 18, bz);
  for (let y of [2, 19, 31, 36, 43]) {
    box(g, 8.2, 0.35, 8.7, bx, y, bz, materials.trim);
    box(g, 8.3, 0.09, 8.8, bx, y + 0.22, bz, materials.snow);
  }
  for (let side = 0; side < 4; side++) {
    const f = new T.Group();
    f.position.set(bx, 0, bz);
    f.rotation.y = (side * Math.PI) / 2;
    g.add(f);
    for (let x of [-3.5, 3.5]) box(f, 0.65, 43, 0.8, x, 21.5, 4);
    windowArch(f, 0.75, 5, 0, 25, 4.02, false);
    for (let x of [-2.4, 0, 2.4]) {
      windowArch(f, 1.85, 5.7, x, 36.8, 4.12, 0, null);
      box(f, 0.35, 7, 0.45, x + 1.15, 39.5, 4.2, materials.trim);
    }
    box(f, 8, 1, 1, 0, 43, 4);
  }
  const clockFace = new T.MeshStandardMaterial({
    color: 0xdac797,
    roughness: 0.65,
    emissive: 0xffb54f,
    emissiveIntensity: 0.31,
  });
  for (let side = 0; side < 4; side++) {
    const face = new T.Group();
    face.position.set(bx, 32.8, bz);
    face.rotation.y = (side * Math.PI) / 2;
    g.add(face);
    mesh(face, new T.CircleGeometry(1.95, 64), clockFace, 0, 0, 4.46);
    circularMoulding(face, 0, 0, 4.531, 1.925, 0.074, materials.gold);
    circularMoulding(face, 0, 0, 4.514, 1.377, 0.031, materials.gold);
    for (let i = 0; i < 60; i++) {
      const a = (i * Math.PI) / 30,
        tick = box(face, 0.032, 0.079, 0.014, Math.sin(a) * 1.81, Math.cos(a) * 1.81, 4.523, lead);
      tick.rotation.z = -a;
    }
    mesh(face, new T.TorusGeometry(2.03, 0.12, 8, 64), materials.trim, 0, 0, 4.49);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2,
        tick = box(face, 0.075, 0.23, 0.045, Math.sin(a) * 1.65, Math.cos(a) * 1.65, 4.51, materials.dark);
      tick.rotation.z = -a;
    }
    rod(face, new T.Vector3(0, 0, 4.55), new T.Vector3(-0.88, 0.52, 4.55), 0.07, materials.dark);
    rod(face, new T.Vector3(0, 0, 4.56), new T.Vector3(0.54, 1.29, 4.56), 0.045, materials.dark);
    mesh(face, new T.SphereGeometry(0.13, 8, 8), materials.gold, 0, 0, 4.56);
  }
  cyl(g, 1.2, 1.5, bx, 39, bz, materials.gold, 20, 0.5);
  gable(g, 8.75, 9.45, 16, bx, 43, bz);
  for (let x of [bx - 3.8, bx + 3.8]) for (let z of [bz - 4, bz + 4]) roundTower(g, x, z, 0.63, 44, 7);
  g = roots.get('hall');
  hall(g, -23, 4, 10, 26, 13, true);
  roundTower(g, -27, 9, 1.5, 16, 8);
  roundTower(g, -18, 13, 2.6, 18, 11);
  for (const side of [-1, 1])
    for (let z = -6; z < 16; z += 3.4) {
      const dorm = new T.Group();
      dorm.position.set(-23 + side * 3.2, 15.1, z);
      dorm.rotation.y = (side * Math.PI) / 2;
      g.add(dorm);
      box(dorm, 0.8, 1.35, 1, 0, 0.6, 0);
      windowArch(dorm, 0.5, 1.05, 0, 0.1, 0.52, 0, false);
      gable(dorm, 1.15, 1.3, 1, 0, 1.3, 0);
      roof(g, 0.23, 1.5, -23 + side * 5.4, 14.2, z, 6);
    }
  g = roots.get('east');
  hall(g, 25, 10, 8, 20, 16);
  roundTower(g, 25, 10, 4.1, 20, 24);
  for (let x of [21, 29]) for (let z of [3, 17]) roundTower(g, x, z, 0.95, 22, 12);
  g = roots.get('courtyard');
  box(g, 32, 0.8, 16, -1, 0.4, 16, materials.stone);
  box(g, 32, 0.12, 16, -1, 0.88, 16, materials.snow);
  for (let z of [9, 23]) {
    box(g, 33, 0.5, 2, -1, 6, z);
    box(g, 33, 0.1, 2.1, -1, 6.3, z, materials.snow);
    for (let x = -17; x < 16; x += 2.4) {
      box(g, 0.45, 6, 1.4, x, 3, z);
      const arch = archShape(1.9, 2);
      const points = arch.getPoints(18);
      for (let i = 0; i < points.length - 2; i++) {
        if (points[i].y > 0.1 && points[i + 1].y > 0.1)
          rod(
            g,
            new T.Vector3(x + 1.2 + points[i].x, 3.5 + points[i].y, z + 0.72),
            new T.Vector3(x + 1.2 + points[i + 1].x, 3.5 + points[i + 1].y, z + 0.72),
            0.11
          );
      }
      box(g, 0.3, 1.5, 0.3, x, 7.1, z, materials.trim);
      roof(g, 0.22, 1.1, x, 7.9, z, 6);
    }
  }
  hall(g, 10, 16, 5, 13, 7);
  for (const side of [-17, 15]) {
    box(g, 2, 0.35, 14, side, 6, 16, materials.trim);
    gable(g, 2.9, 15, 1.8, side, 6.2, 16);
    for (let z = 9; z <= 23; z += 2.8) {
      box(g, 0.65, 6, 0.65, side, 3, z);
      if (z < 22) windowArch(g, 2.1, 3.4, side, 1.8, z + 1.4, Math.PI / 2, null);
    }
  }
  g = roots.get('gate');
  box(g, 10, 8, 7, 0, 4, 26);
  box(g, 10.285, 0.33, 7.4, 0, 7.82, 26, edging);
  entrance(g, 0, 0.46, 29.53, 4.23, 6.943);
  gable(g, 10, 8, 5, 0, 8, 26);
  for (let x of [-5, 5]) roundTower(g, x, 27, 1.6, 12, 8);
  buildGrounds(roots);
  buildHogsmeade(roots, { mesh, box, cyl, rod, materials, windowArch, gable, oculus });
  buildClockCourt(roots, { mesh, box, cyl, rod, materials, windowArch, oculus, entrance });
  for (const [id, root] of roots) {
    optimize(root);
    if (placements[id]) root.position.set(...placements[id]);
    if (id === 'quidditch') addPitchFlags(root, mesh);
    if (id === 'courtyard') root.userData.animate = addArmillary(root);
    root.userData.info = catalog.find((c) => c.id === id);
    root.name = id;
    scene.add(root);
  }
  return roots;
}
function buildGrounds(roots) {
  let g = roots.get('bridge');
  viaduct(g);
  g = roots.get('raven');
  roundTower(g, grounds.ravenclaw[0], grounds.ravenclaw[2], 4.1, 35, 18);
  hall(g, -43, -30, 7, 14, 10);
  g = roots.get('library');
  for (const [ax, az, bx, bz] of [
    [-50, -12, -50, 16],
    [-50, 16, -40, 26],
    [-40, 26, -36, 26],
    [-32, 26, -14, 18],
    [20, 25, 28, 33],
    [44, 33, 52, 25],
    [52, -25, 52, 25],
  ]) {
    const length = Math.hypot(bx - ax, bz - az),
      wall = new T.Group();
    wall.position.set((ax + bx) / 2, 0, (az + bz) / 2);
    wall.rotation.y = Math.atan2(bx - ax, bz - az);
    g.add(wall);
    box(wall, 1.5, 3, length, 0, 1.5, 0);
    box(wall, 1.7, 0.14, length, 0, 3.1, 0, materials.snow);
    for (let z = -length / 2; z <= length / 2; z += 2.6) {
      box(wall, 1.5, 0.9, 1.2, 0, 3.5, z);
      box(wall, 1.6, 0.1, 1.3, 0, 4, z, materials.snow);
    }
  }
  hall(g, 21, -22, 8, 20, 14);
  hall(g, 42, -18, 9, 24, 12);
  const connecting = new T.Group();
  hall(connecting, 0, 0, 8, 62, 15);
  connecting.rotation.y = Math.PI / 2;
  connecting.position.set(-11, 0, -19);
  g.add(connecting);
  const rear = new T.Group();
  hall(rear, 0, 0, 7, 25, 9);
  rear.rotation.y = Math.PI / 2;
  rear.position.set(35, 0, -32);
  g.add(rear);
  // These wings overlap the receiving walls, so towers belong to a connected complex.
  hall(g, -38, -8, 7, 20, 10); // Ravenclaw tower to the Great Hall's northern end.
  hall(g, -23, -10, 7, 16, 14); // Staircase tower to the long northern teaching wing.
  hall(g, 19, 5, 6, 16, 11); // Central tower into the courtyard's northern arcade.
  hall(g, 42, -4, 8, 14, 12); // Close the gap between the library and eastern tower.
  hall(g, 48, 23, 6, 9, 9); // Eastern tower into the front courtyard range.
  hall(g, 36, 28, 6, 8, 6); // Gatehouse vestibule meets the front arcade.
  const westernGallery = new T.Group();
  hall(westernGallery, 0, 0, 4.8, 23, 6.5);
  westernGallery.rotation.y = Math.PI / 2;
  westernGallery.position.set(-18.5, 0, 19);
  g.add(westernGallery);
  // Masonry foundations meet the sloping ground underneath every connecting range.
  for (const [x, z, w, d] of [
    [-11, -19, 62, 8],
    [-38, -8, 7, 20],
    [-23, -10, 7, 16],
    [19, 5, 6, 16],
    [42, -4, 8, 14],
    [48, 23, 6, 9],
    [36, 28, 6, 8],
    [-18.5, 19, 23, 4.8],
    [21, -22, 8, 20],
    [42, -18, 9, 24],
    [35, -32, 25, 7],
  ]) {
    let bottom = -0.5;
    for (let xx = x - w / 2; xx <= x + w / 2; xx += 1)
      for (let zz = z - d / 2; zz <= z + d / 2; zz += 1) bottom = Math.min(bottom, terrainHeight(xx, zz) - 0.3);
    box(g, w, -bottom, d, x, bottom / 2, z);
  }
  // Set the bridge entrance into the gallery's end wall.
  windowArch(g, 2.8, 4.8, -6.95, 0.95, 19, Math.PI / 2, false);
  g = roots.get('boathouse');
  const [bx, by, bz] = grounds.boathouse;
  box(g, 17, 1, 19, bx, by - 0.5, bz);
  box(g, 17.2, 0.12, 19.2, bx, by + 0.06, bz, materials.snow);
  box(g, 0.8, 8, 9, bx - 5, by + 4, bz + 1);
  box(g, 0.8, 3.2, 4, bx - 5, by + 6.4, bz - 5.5);
  box(g, 0.8, 8, 13, bx + 5, by + 4, bz - 1);
  box(g, 10, 8, 0.8, bx, by + 4, bz - 7.5);
  gable(g, 12, 16, 7, bx, by + 8, bz - 1);
  box(g, 10.55, 0.712, 0.873, bx, by + 7.62, bz + 5.61);
  for (const sign of [-1, 1]) {
    box(g, 1.415, 7.54, 0.909, bx + sign * 4.49, by + 3.77, bz + 5.575);
    box(g, 0.976, 1.41, 0.81, bx + sign * 3.384, by + 6.752, bz + 5.642);
    for (let i = 0; i < 3; i++)
      windowArch(g, 1.45, 3.405, bx + sign * 5.441, by + 2.74, bz + 3.26 - i * 3.267, sign * Math.PI * 0.5, true);
    box(g, 0.612, 0.481, 13.53, bx + sign * 5.293, by + 0.52, bz - 1.01, materials.trim);
    box(g, 0.713, 0.087, 13.66, bx + sign * 5.314, by + 0.828, bz - 1.01, materials.snow);
    box(g, 0.623, 0.321, 13.971, bx + sign * 5.38, by + 7.73, bz - 1.01, edging);
  }
  windowArch(g, 7.45, 7.095, bx, by + 0.173, bz + 6.08, 0, null);
  entrance(g, bx, by + 0.35, bz - 7.035, 3.25, 6.26);
  for (const side of [-1, 1]) windowArch(g, 1.075, 2.419, bx + side * 3.48, by + 2.605, bz - 7.053);

  for (const sx of [-5, 5]) {
    box(g, 0.7, 9, 0.8, bx + sx, by + 4.5, bz + 5.5);
    roof(g, 0.65, 3.2, bx + sx, by + 9, bz + 5.5, 8);
  }

  for (const sx of [-6.5, 6.5]) {
    box(g, 2, 1, 14, bx + sx, by - 0.1, bz + 15, materials.wood);
    for (let k = 0; k < 7; k++) box(g, 2.1, 0.08, 0.15, bx + sx, by + 0.45, bz + 9 + k * 2, materials.trim);
    for (let k = 0; k < 3; k++) cyl(g, 0.17, 4, bx + sx, by - 1, bz + 9 + k * 6, materials.wood, 8);
  }
  for (const sx of [-6.5, 6.5])
    for (let k = 0; k < 40; k++) {
      const z = bz + 8.2 + k * 0.34;
      box(g, 1.94, 0.065, 0.3, bx + sx, by + 0.44 + Math.sin(k * 7) * 0.008, z, materials.wood);
      for (const side of [-0.72, 0.72]) cyl(g, 0.035, 0.014, bx + sx + side, by + 0.48, z, materials.trim, 6);
    }
  for (let i = 0; i < 3; i++) {
    const coil = mesh(
      g,
      new T.TorusGeometry(0.25 + i * 0.06, 0.025, 5, 24),
      materials.wood,
      bx - 6.4,
      by + 0.55,
      bz + 17
    );
    coil.rotation.x = Math.PI / 2;
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 23; i++) {
      const cap = mesh(g, new T.SphereGeometry(1, 7, 5), materials.snow, bx + side * 6.05, by + 8.06, bz - 8 + i * 0.7);
      cap.scale.set(0.16 + rand() * 0.13, 0.07 + rand() * 0.09, 0.3 + rand() * 0.2);
    }
  const hullMat = new T.MeshStandardMaterial({ color: 0x513b29, roughness: 0.85, side: T.DoubleSide });
  for (let i = 0; i < 3; i++) {
    const boat = new T.Group();
    boat.position.set(bx - 3 + i * 3, by - 0.6, bz + 12 + (i % 2) * 4);
    g.add(boat);
    const hull = new T.SphereGeometry(1, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    hull.scale(0.95, 0.65, 2.4);
    mesh(boat, hull, hullMat);
    for (const zz of [-1, 0, 1]) box(boat, 1.6, 0.13, 0.35, 0, -0.12, zz, materials.wood);
  }
  // Fully supported stairs. The landing rails only run along the outer
  // perimeter, so there is always a clear route from one flight to the next.
  const width = 2.43,
    half = width * 0.5,
    route = castleStairs;
  function rail(a, b) {
    rod(g, a, b, 0.078, materials.trim);
    const count = Math.ceil(a.distanceTo(b) / 2.12);
    for (let i = 0; i <= count; i++) {
      const p = a.clone().lerp(b, i / count);
      box(g, 0.14, 1.14, 0.14, p.x, p.y - 0.48, p.z);
      box(g, 0.197, 0.103, 0.197, p.x, p.y + 0.043, p.z, edging);
      box(g, 0.197, 0.028, 0.197, p.x, p.y + 0.111, p.z, materials.snow);
    }
  }
  for (let j = 1; j < route.length; j++) {
    const [ax, ay, az] = route[j - 1],
      [bx, by, bz] = route[j];
    if (ay === by) {
      const middle = (az + bz) * 0.5;
      const length = bz - az + width;
      if (j !== route.length - 1) {
        box(g, width, ay + 26, length, ax, (ay - 26) * 0.5, middle);
        box(g, width + 0.08, 0.29, length + 0.04, ax, ay - 0.12, middle, edging);
        box(g, width + 0.14, 0.081, length + 0.13, ax, ay + 0.062, middle, materials.snow);
      }
      const outward = j === 3 || j === 7 ? -1 : 1;
      const edge = ax + outward * (half - 0.046);
      rail(
        new T.Vector3(edge, ay + 0.927, az - (j === 1 ? -0.82 : half)),
        new T.Vector3(edge, ay + 0.927, bz + (j === 9 ? 0 : half))
      );
      if (j > 1 && j < 9) {
        for (const z of [az - half, bz + half])
          rail(new T.Vector3(edge, ay + 0.927, z), new T.Vector3(ax - outward * half, ay + 0.927, z));
      } else if (j === 1) {
        rail(new T.Vector3(ax - half, ay + 0.927, az + 0.82), new T.Vector3(ax - half, ay + 0.927, bz - half));
      }
      continue;
    }
    const direction = Math.sign(bx - ax),
      left = ax + direction * half,
      right = bx - direction * half;
    const n = Math.max(7, Math.ceil((ay - by) / 0.25)),
      dx = (right - left) / n;
    for (let i = 0; i < n; i++) {
      const x = left + (i + 0.5) * dx,
        y = T.MathUtils.lerp(ay, by, (i + 0.5) / n);
      box(g, Math.abs(dx) + 0.034, 1.47, width, x, y - 0.713, az);
      box(g, Math.abs(dx) + 0.062, 0.114, width + 0.063, x, y + 0.047, az, edging);
      box(g, Math.abs(dx) + 0.018, 0.038, width + 0.099, x, y + 0.12, az, materials.snow);
      // Offset courses make a retaining wall under each tread, down to rock.
      box(g, Math.abs(dx) + 0.016, 26 + y, width - 0.26, x, (y - 26) * 0.5 - 0.22, az);
    }
    for (const side of [-1, 1]) {
      const z = az + side * (half - 0.066);
      rail(new T.Vector3(left, ay + 0.927, z), new T.Vector3(right, by + 0.927, z));
    }
  }
  dressLanding(g, { box, cyl, rod, mesh, materials, windowArch });
  buildWinterPitch(roots.get('quidditch'), { mesh, box, cyl, rod, materials, gable, windowArch }, rand);
  g = roots.get('hagrid');
  const [hx, hy, hz] = grounds.hagrid;
  const hutStone = new T.MeshStandardMaterial({
    color: 0xbdb4a2,
    map: stoneTex,
    roughness: 1,
    bumpMap: stoneRelief,
    bumpScale: 0.13,
  });
  const hut = cyl(g, 3.8, 2.85, hx, hy + 1.425, hz, hutStone, 32);
  hut.scale.z = 0.86;
  for (let row = 0; row < 8; row++)
    for (let i = 0; i < 24; i++) {
      const a = ((i + (row % 2) * 0.5) / 24) * Math.PI * 2;
      const block = box(
        g,
        0.86,
        0.31,
        0.19,
        hx + Math.sin(a) * 3.77,
        hy + 0.2 + row * 0.35,
        hz + Math.cos(a) * 3.25,
        hutStone
      );
      block.rotation.y = a;
    }
  const roofCanvas = document.createElement('canvas');
  roofCanvas.width = roofCanvas.height = 512;
  const hc = roofCanvas.getContext('2d');
  hc.fillStyle = '#554c3d';
  hc.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 14000; i++) {
    const v = 50 + rand() * 65;
    hc.strokeStyle = `rgba(${v + 15},${v + 8},${v},.55)`;
    hc.beginPath();
    const x = rand() * 512,
      y = rand() * 512;
    hc.moveTo(x, y);
    hc.lineTo(x + rand() * 2, y + 8 + rand() * 42);
    hc.stroke();
  }
  const hutRoofTex = new T.CanvasTexture(roofCanvas);
  hutRoofTex.colorSpace = T.SRGBColorSpace;
  hutRoofTex.anisotropy = 8;
  const hutRoof = new T.MeshStandardMaterial({ map: hutRoofTex, bumpMap: hutRoofTex, bumpScale: 0.09, roughness: 1 });
  for (let row = 0; row < 8; row++) {
    const r = 4.25 - row * 0.48,
      level = hy + 2.8 + row * 0.43;
    const layer = cyl(g, r, 0.5, hx, level + 0.25, hz, hutRoof, 40, r - 0.55);
    layer.scale.z = 0.86;
    const rim = mesh(g, new T.TorusGeometry(r - 0.03, 0.035, 4, 60), materials.wood, hx, level, hz);
    rim.rotation.x = Math.PI / 2;
    rim.scale.y = 0.86;
  }
  cyl(g, 0.16, 0.48, hx, hy + 6.4, hz, materials.wood, 8, 0.05);
  // Wide stone chimney rises from the rear-left roof slope.
  box(g, 0.95, 6.1, 1, hx - 2.45, hy + 3.05, hz - 1.1, hutStone);
  box(g, 1.25, 0.23, 1.3, hx - 2.45, hy + 6.15, hz - 1.1, materials.trim);
  box(g, 1.31, 0.08, 1.33, hx - 2.45, hy + 6.286, hz - 1.1, materials.snow);
  box(g, 0.55, 0.04, 0.6, hx - 2.45, hy + 6.34, hz - 1.1, materials.dark);
  g.userData.chimneys = [new T.Vector3(hx - 2.45, hy + 6.38, hz - 1.1)];
  const doorShape = new T.Shape();
  doorShape.moveTo(-0.63, 0);
  doorShape.lineTo(-0.63, 1.52);
  doorShape.absarc(0, 1.52, 0.63, Math.PI, 0, true);
  doorShape.lineTo(0.63, 0);
  doorShape.closePath();
  mesh(g, new T.ShapeGeometry(doorShape, 20), materials.wood, hx, hy + 0.18, hz + 3.52);
  for (const dx of [-0.81, 0.81]) box(g, 0.28, 1.75, 0.38, hx + dx, hy + 1.03, hz + 3.5, hutStone);
  for (let i = 0; i < 11; i++) {
    const a = (i / 10) * Math.PI;
    const block = box(g, 0.25, 0.32, 0.4, hx + Math.cos(a) * 0.79, hy + 1.7 + Math.sin(a) * 0.79, hz + 3.5, hutStone);
    block.rotation.z = a - Math.PI / 2;
  }
  for (let i = -3; i <= 3; i++) box(g, 0.018, 1.75, 0.025, hx + i * 0.16, hy + 1.09, hz + 3.55, materials.dark);
  for (const y of [0.65, 1.5]) {
    box(g, 0.34, 0.06, 0.045, hx + 0.35, hy + y, hz + 3.6, materials.gold);
    cyl(g, 0.035, 0.1, hx + 0.51, hy + y, hz + 3.61, materials.gold, 6);
  }
  mesh(g, new T.TorusGeometry(0.1, 0.022, 6, 16), materials.gold, hx - 0.35, hy + 1.1, hz + 3.63);
  for (let i = 0; i < 3; i++) box(g, 2.15, 0.18, 0.65, hx, hy + 0.07 - i * 0.13, hz + 3.55 + i * 0.5, hutStone);
  for (const side of [-1, 1]) {
    const x = hx + side * 2.2,
      z = hz + 2.77;
    box(g, 0.85, 0.95, 0.12, x, hy + 1.55, z, materials.glass);
    for (const dx of [-0.5, 0.5]) box(g, 0.13, 1.22, 0.22, x + dx, hy + 1.55, z + 0.05, materials.wood);
    for (const dy of [-0.55, 0.55]) box(g, 1.12, 0.14, 0.24, x, hy + 1.55 + dy, z + 0.05, materials.wood);
    box(g, 0.06, 1, 0.15, x, hy + 1.55, z + 0.14, materials.wood);
    box(g, 1, 0.06, 0.15, x, hy + 1.55, z + 0.14, materials.wood);
    box(g, 1.3, 0.15, 0.42, x, hy + 0.93, z + 0.05, hutStone);
  }
  // A low porch hood and stacked firewood complete the entrance silhouette.
  gable(g, 2.05, 1.3, 0.85, hx, hy + 2.58, hz + 3.3);
  for (let row = 0; row < 3; row++)
    for (let i = 0; i < 4 - row; i++) {
      const log = cyl(g, 0.12, 1.15, hx + 2.8 + i * 0.22, hy + 0.15 + row * 0.23, hz + 3.2, materials.wood, 7);
      log.rotation.z = Math.PI / 2;
    }
  const gardenMat = new T.MeshStandardMaterial({ color: 0x342e24, roughness: 1 }),
    pumpkinMat = new T.MeshStandardMaterial({ color: 0xa25325, roughness: 0.85 });
  box(g, 13, 0.22, 10, hx - 10, hy - 0.1, hz + 2, gardenMat);
  for (let i = 0; i < 18; i++) {
    const x = hx - 15 + rand() * 10,
      z = hz - 2 + rand() * 8;
    const geo = new T.SphereGeometry(0.55 + rand() * 0.25, 30, 9),
      pos = geo.attributes.position;
    for (let j = 0; j < pos.count; j++) {
      const a = Math.atan2(pos.getZ(j), pos.getX(j)),
        r = 1 + 0.081 * Math.sin(a * 10);
      pos.setXYZ(j, pos.getX(j) * r, pos.getY(j) * 0.78, pos.getZ(j) * r);
    }
    geo.computeVertexNormals();
    mesh(g, geo, pumpkinMat, x, hy + 0.4, z);
    cyl(g, 0.07, 0.3, x, hy + 0.9, z, materials.wood, 5);
  }
  for (let x = hx - 17; x <= hx - 3; x += 2)
    for (const z of [hz - 3, hz + 7]) box(g, 0.13, 1.4, 0.13, x, hy + 0.7, z, materials.wood);
  for (const z of [hz - 3, hz + 7]) box(g, 14, 0.1, 0.1, hx - 10, hy + 1, z, materials.wood);
  dressHut(g, { box, cyl, rod, mesh, materials });
  g = roots.get('owlery');
  const [ox, oy, oz] = grounds.owlery;
  roundTower(g, ox, oz, 3.5, 17, 10, oy);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    windowArch(g, 1.2, 3, ox + Math.sin(a) * 3.55, oy + 11, oz + Math.cos(a) * 3.55, a, false);
  }
}

export function createLandscape(scene, compact = false) {
  const land = new T.Group();
  land.name = 'landscape';
  scene.add(land);
  // Sample the cliff rim at about one metre. The outer mountain belt can use
  // larger triangles, keeping the full landscape below the old vertex count.
  const subdivisions = 336;
  const groundGeo = new T.PlaneGeometry(2, 2, subdivisions, subdivisions);
  groundGeo.rotateX(-Math.PI / 2);
  const gp = groundGeo.attributes.position,
    cols = [];
  function axisDistance(v) {
    const t = Math.abs(v);
    const length =
      t < 0.43 ? (t / 0.43) * 72 : t < 0.7 ? 72 + ((t - 0.43) / 0.27) * 132 : 204 + ((t - 0.7) / 0.3) * 346;
    return Math.sign(v) * length;
  }
  for (let i = 0; i < gp.count; i++) {
    let x = axisDistance(gp.getX(i)),
      z = axisDistance(gp.getZ(i));
    let h = terrainHeight(x, z);
    const radius = Math.hypot(x, z);
    if (h < -1.8 && h > lake.level - 4 && radius < 125 && stairDistance(x, z) > 4.5) {
      const fissure = noise(x * 0.36 + h * 0.17, z * 0.3);
      x += (fissure - 0.5) * 1.48;
      z += (noise(x * 0.17 + h * 0.18, z * 0.27) - 0.5) * 1.58;
      h += (fissure - 0.5) * 1.1;
    }
    gp.setXYZ(i, x, h, z);
    const n = noise(x * 0.1, z * 0.1);
    cols.push(0.59 + n * 0.15, 0.63 + n * 0.15, 0.68 + n * 0.14);
  }
  groundGeo.computeVertexNormals();
  groundGeo.setAttribute('color', new T.Float32BufferAttribute(cols, 3));
  const groundMaterial = createWinterGround();
  const baseGround = tileSurface(groundGeo, subdivisions, subdivisions, 6, 6, groundMaterial, true);
  baseGround.name = 'Snowfields';
  land.add(baseGround);
  const cragFirs = addHighlands(land, groundMaterial, compact);
  const count = 2000 + cragFirs.length,
    closeCount = 650 + cragFirs.length;
  const dummy = new T.Object3D(),
    forest = [];
  // Overlapping, tapered groves have no rectangular sampling boundary.
  const normalPair = () => {
    const r = Math.sqrt(-2 * Math.log(1 - rand())),
      a = rand() * Math.PI * 2;
    return [Math.cos(a) * r, Math.sin(a) * r];
  };
  for (let i = 0; i < cragFirs.length; i++) {
    const [x, y, z, scale] = cragFirs[i];
    dummy.position.set(x, y, z);
    dummy.scale.set(scale, scale * 1.15, scale);
    dummy.rotation.set(0.06 * rand(), rand() * 6.28, 0.032 * Math.cos(i * 11));
    dummy.updateMatrix();
    forest.push(dummy.matrix.clone());
  }
  for (let i = cragFirs.length; i < count; i++) {
    let x, z, h;
    do {
      if (i < 650) {
        const [u, v] = normalPair(),
          grove = rand();
        const [cx, cz, sx, sz] =
          grove < 0.5 ? [-96, -76, 23, 19] : grove < 0.8 ? [-127, -96, 27, 24] : [-69, -99, 19, 28];
        x = cx + u * sx + v * 7;
        z = cz + v * sz;
      } else if (i < 1550) {
        const [u, v] = normalPair();
        x = -150 + u * 54 + v * 17;
        z = -134 + v * 51;
      } else {
        const a = rand() * Math.PI * 2,
          r = 110 + rand() * 185;
        x = Math.cos(a) * r;
        z = Math.sin(a) * r;
      }
      h = terrainHeight(x, z);
    } while (
      Math.hypot((x + 202) / 62, (z - 250) / 58) < 1 ||
      h < lake.level + 1 ||
      Math.hypot((x - grounds.quidditch[0]) / 40, (z - grounds.quidditch[2]) / 51) < 1 ||
      Math.hypot((x + 88) / 24, (z + 33) / 18) < 1 ||
      Math.hypot(x + 20, z + 91) < 10 ||
      (x > -63 && x < 65 && z > -45 && z < 42) ||
      (x > -87 && x < -42 && Math.abs(z + 29) < 2.7)
    );
    const core = Math.exp(-((x + 96) ** 2 / 2200 + (z + 80) ** 2 / 1500));
    const scale = i < 650 ? 0.7 + core * 1.4 + rand() * (0.7 + core * 0.5) : 0.65 + rand() * 1.45;
    dummy.position.set(x, h - 0.42, z);
    dummy.scale.set(scale * (0.88 + 0.24 * noise(x, z)), scale * (0.85 + 0.55 * noise(z, x)), scale);
    dummy.rotation.set(0.025 * Math.sin(i * 17), rand() * 6.28, 0.032 * Math.cos(i * 11));
    dummy.updateMatrix();
    forest.push(dummy.matrix.clone());
  }
  addSpruces(land, compact, forest, closeCount);
  const trailMaterial = new T.MeshStandardMaterial({ map: pathColor, vertexColors: true, roughness: 0.93 });
  for (const route of [
    [
      [-45, -27],
      [-64, -29],
      [-83, -29],
    ],
    [
      [43, -34],
      [75, -45],
      [grounds.quidditch[0] - 24, -42],
    ],
    [
      [18, -34],
      [2, -57],
      [-18, -84],
    ],
  ]) {
    const trail = mesh(land, makeTrail(route, terrainHeight, 1.2), trailMaterial);
    trail.castShadow = false;
  }
  land.userData.lake = createBlackLake(land);
  return land;
}
export function createBroom(scene) {
  const g = new T.Group();
  const cloak = new T.MeshStandardMaterial({ color: 0x3a2335, roughness: 0.85 });
  const skin = new T.MeshStandardMaterial({ color: 0xbba891, roughness: 0.9 });
  rod(g, new T.Vector3(-1.8, 0, 0), new T.Vector3(1.7, 0.2, 0), 0.06, materials.wood);
  cyl(g, 0.24, 0.8, -1.8, -0.04, 0, materials.wood, 7, 0.1).rotation.z = Math.PI / 2;
  mesh(g, new T.SphereGeometry(0.19, 10, 10), skin, 0.15, 1.15, 0);
  const body = mesh(g, new T.ConeGeometry(0.48, 1.1, 8), cloak, -0.1, 0.55, 0);
  body.rotation.z = -0.3;
  rod(g, new T.Vector3(0.15, 0.8, 0), new T.Vector3(0.8, 0.25, 0), 0.065, cloak);
  for (let z of [-0.17, 0.17]) {
    rod(g, new T.Vector3(0, 0.15, z), new T.Vector3(0.55, -0.25, z), 0.09, cloak);
    rod(g, new T.Vector3(0.55, -0.25, z), new T.Vector3(0.4, -0.8, z), 0.065, materials.dark);
  }
  scene.add(g);
  return g;
}
