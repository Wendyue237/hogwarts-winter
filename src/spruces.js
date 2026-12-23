import * as T from 'three';
import { terrainHeight, lake, shoreline } from './layout.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createWinterFir } from './winter-surfaces.js';

const TAU = 2 * Math.PI;
function rng(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}

// A single spruce is shared across the street and the cloister. The tips of
// the drooping boughs split into sprays, with fresh snow only on top surfaces.
function spruce(compact, mid = false) {
  const rand = rng(72890),
    positions = [],
    colors = [];
  const shades = [
    0x0f2421, 0x1c352e, 0x253c35, 0x1c3029, 0x2a493a, 0x31433a, 0xc8dae5, 0xb3c6d3, 0xe6eced, 0x432d25,
  ].map((x) => new T.Color(x));
  function face(a, b, c, color) {
    positions.push(...a, ...b, ...c);
    const { r, g, b: blue } = shades[color];
    const t = 0.82 + rand() * 0.37;
    for (let j = 0; j < 3; j++) colors.push(r * t, g * t, blue * t);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8;
    face(
      [Math.sin(a) * 0.164, 0, Math.cos(a) * 0.164],
      [Math.sin(a + TAU / 8) * 0.164, 0, Math.cos(a + TAU / 8) * 0.164],
      [0, 5.9, 0],
      9
    );
  }
  const levels = mid ? 12 : compact ? 14 : 19;
  for (let k = 0; k < levels; k++) {
    const p = k / (levels - 1),
      y = 0.81 + p * 5.1;
    const size = (1.43 * Math.pow(1 - p, 0.78) + 0.102) * (0.87 + rand() * 0.21);
    const count = Math.round((compact ? 7 : 9) - p * 3);
    for (let i = 0; i < count; i++) {
      const angle = (TAU * i) / count + k * 2.39 + rand() * 0.25,
        cs = Math.cos(angle),
        sn = Math.sin(angle);
      const length = size * (0.83 + 0.51 * rand()),
        dip = length * (0.09 + rand() * 0.26);
      const lift = rand() * 0.17;
      const at = (v, w, h) => [cs * v - sn * w, y + lift + h - (dip * v) / length, sn * v + cs * w];
      const end = at(length, 0, 0),
        base = at(0, 0, 0.157);
      for (const side of [-1, 1]) {
        const green = Math.floor(rand() * 6);
        const off = at(length * 0.58, length * side * 0.23, -0.097);
        face(base, off, end, green);
        const needles = mid ? 3 : compact ? 4 : 6;
        for (let j = 0; j < needles; j++) {
          const f = 0.19 + (j / needles) * 0.76,
            d = f * length,
            breadth = (1 - f * 0.78) * length * 0.39;
          const anchor = at(d, 0, 0.049 + rand() * 0.07);
          const tip = at(d + breadth * 0.95, side * breadth, -0.139 * length);
          const rim = at(d + breadth * 1.24, side * breadth * 0.5, -0.053 * length);
          const edge = at(d + breadth * 0.46, side * breadth, -0.14 * length);
          face(anchor, tip, rim, green);
          face(anchor, edge, tip, Math.floor(rand() * 5));
          if (rand() > 0.52) {
            const l = breadth * (0.71 + rand() * 0.63),
              baseH = 0.04 + rand() * 0.075;
            const q = (a, b, h) => at(d + l * a, side * breadth * b, baseH + h - 0.086 * a * length);
            const cap = q(0.46, 0.42, 0.071),
              mid = q(0.43, 0.61, -0.017);
            const a = q(0.85, 0.81, 0.001),
              b = q(0.21, 0.72, -0.027);
            const c = q(0.07, 0.03, 0.024),
              e = q(0.77, 0.32, 0.03);
            face(c, b, cap, 7);
            face(b, mid, cap, 6);
            face(mid, a, cap, 6);
            face(cap, a, e, 8);
            face(e, c, cap, 6);
            face(e, a, tip, 7);
          }
          for (let j = 0; j < (mid ? 0 : compact ? 2 : 4); j++) {
            const t = rand();
            const twig = at(
              d + breadth * (0.4 + t),
              side * breadth * (0.91 + 0.17 * rand()),
              -(0.099 + 0.165 * rand()) * length
            );
            face(
              anchor,
              twig,
              at(d + breadth * (0.58 + t), side * breadth * 0.73, -length * 0.11),
              Math.floor(rand() * 5)
            );
            const k = rand();
            const wisps = at(
              d + breadth * (1.04 + k * 0.43),
              side * breadth * (0.77 + rand() * 0.62),
              -length * 0.113 - rand() * 0.16
            );
            face(tip, wisps, at(d + breadth * 0.76, side * breadth * 0.55, -0.062 * length), green);
          }
        }
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

// Needles and their snow share the same instance transforms. Baking their
// colors together means a distant grove needs only one material and one draw.
function winterFir(detailed, distant = false) {
  const [leaves, snow] = createWinterFir(detailed, distant);
  const tint = new T.Color(0xcadbe3),
    values = new Float32Array(snow.attributes.position.count * 3);
  for (let i = 0; i < values.length; i += 3) tint.toArray(values, i);
  snow.setAttribute('color', new T.BufferAttribute(values, 3));
  return mergeGeometries([leaves, snow]);
}

// Keep each batch local so the regular camera and the lake's mirror camera
// can cull it independently. The visible forest has no rectangular edge.
function grove(land, material, transforms, levels, shadow = false) {
  const cluster = new T.LOD();
  const center = cluster.position,
    point = new T.Vector3();
  for (const mat of transforms) center.add(point.setFromMatrixPosition(mat));
  center.divideScalar(transforms.length);
  const local = new T.Matrix4().makeTranslation(-center.x, -center.y, -center.z);
  const m = new T.Matrix4();
  for (const [geometry, distance] of levels) {
    const layer = new T.InstancedMesh(geometry, material, transforms.length);
    layer.castShadow = shadow;
    layer.receiveShadow = true;
    transforms.forEach((mat, i) => layer.setMatrixAt(i, m.multiplyMatrices(local, mat)));
    layer.computeBoundingSphere();
    cluster.addLevel(layer, distance, 0.12);
  }
  land.add(cluster);
  return cluster;
}
export function addSpruces(land, compact, forest, closeCount) {
  const random = rng(63245);
  const material = new T.MeshStandardMaterial({ roughness: 0.93, vertexColors: true, side: T.DoubleSide });
  const tree = spruce(compact),
    mid = spruce(true, true);
  const full = winterFir(true),
    sparse = winterFir(false),
    distant = winterFir(false, true);
  const dummy = new T.Object3D();
  function transform([x, y, z, s, turn], i) {
    dummy.position.set(x, y, z);
    dummy.scale.set(s, s * 1.07, s);
    dummy.rotation.y = turn ?? i * 1.783;
    dummy.updateMatrix();
    return dummy.matrix.clone();
  }
  function plant(locations) {
    return grove(
      land,
      material,
      locations.map(transform),
      [
        [tree, 0],
        [mid, compact ? 52 : 85],
        [full, 157],
        [distant, 300],
      ],
      true
    );
  }
  const rows = [
    [-213.3, 260.3, 0.827],
    [-212.4, 269.4, 1.14],
    [-216, 273.5, 0.66],
    [-196.25, 268.3, 1.26],
    [-193.41, 268.9, 0.83],
    [-199.36, 255.3, 1.46],
    [-195.9, 253.5, 0.67],
    [-198.8, 245.1, 0.79],
    [-210.94, 237.4, 0.88],
    [-211.7, 223.1, 1.04],
    [-201.2, 230, 0.93],
    [-198.4, 220, 1.38],
    [-204.3, 211, 1.22],
    [-208.2, 210, 0.85],
    [-211.6, 212, 1.82],
    [-212.4, 278, 0.74],
    [-194.9, 277, 1.63],
  ];
  plant(rows.map(([x, z, s]) => [x, -4.08, z, s])).name = 'Village square trees';
  plant([
    [25.8, 0.16, -6.6, 0.652],
    [35.41, 0.161, -7.6, 0.775],
    [33.3, 0.154, -24.5, 1.08],
    [24.24, 0.155, 3.6, 0.767],
    [36.27, 0.155, 3.43, 0.69],
  ]);
  plant([
    [-51, -0.63, 20, 0.86],
    [-52.6, -0.77, 17, 1.05],
    [-47.61, -0.53, 23, 0.77],
    [-11.38, -0.51, 25, 0.53],
    [21.6, -0.52, 29, 0.71],
    [20.12, -0.49, 27, 0.52],
    [48.5, -0.52, 28.3, 0.82],
    [50.7, -0.56, 24.4, 1.08],
    [-48, -24.3, 50, 0.56],
    [-29.9, -24.3, 48, 0.74],
  ]);
  plant([
    [-86.62, -1.2, -40, 0.88],
    [-76.1, -1.27, -34.48, 0.73],
    [-78.2, -1.1, -39.3, 1.31],
    [-96.6, -1.14, -40.71, 1.07],
    [-91.84, -1.08, -40.46, 0.74],
    [-99, -1.12, -39.23, 0.91],
  ]);
  const fringe = [];
  for (let i = 0; i < (compact ? 265 : 425); i++) {
    const a = random() * TAU,
      rad = 39 + random() * 33;
    const x = -203 + Math.cos(a) * rad * 1.19,
      z = 249 + Math.sin(a) * rad * 1.37;
    if ((x > -201 && x < -174 && z < 226) || Math.hypot(x + 238, z - 215) < 10 || Math.hypot(x + 237, z - 262) < 9)
      continue;
    const y = terrainHeight(x, z);
    fringe.push([x, y - 1.25, z, 0.74 + random() * 1.57, random() * TAU]);
  }
  const slopes = [];
  for (let i = 0; i < (compact ? 460 : 980); i++) {
    const x = -104 + random() * 332,
      z = -317 + random() * 260;
    const y = terrainHeight(x, z);
    if (
      y < -18 ||
      Math.hypot((x - 126) / 39, (z + 43) / 51) < 1 ||
      Math.hypot(x + 20, z + 91) < 11 ||
      Math.hypot(x + 88, z + 33) < 28 ||
      (Math.abs(x - 0.37 * z + 4) < 4 && z > -100)
    )
      continue;
    const size = 0.63 + random() * 1.39;
    slopes.push([x, y - 1.155, z, size, random() * TAU]);
  }
  const shorelinePines = [];
  for (let i = 0; i < (compact ? 43 : 75); i++) {
    const a = -0.98 + 4.64 * random(),
      r = 1.056 + random() * 0.273;
    for (let j = 0; j < (compact ? 9 : 15); j++) {
      const t = a + (random() - 0.5) * 0.154,
        distance = shoreline(t) * (r + (random() - 0.5) * 0.189);
      const x = Math.cos(t) * lake.rx * distance,
        z = lake.z + Math.sin(t) * lake.rz * distance;
      const y = terrainHeight(x, z);
      if (
        y < -22 ||
        Math.hypot(x + 202, z - 250) < 61 ||
        Math.hypot(x - 60, z - 182) < 35 ||
        (x < -169 && x > -192 && z > 68 && z < 211) ||
        z < 48
      )
        continue;
      shorelinePines.push([x, y - 1.26, z, 0.49 + random() * 1.31, random() * TAU]);
    }
  }
  for (const set of [fringe, slopes, shorelinePines]) {
    for (let i = 0; i < set.length; i++) forest.push(transform(set[i], i));
  }
  // Uneven copses trace the treeline. Only the trunks and outer silhouette
  // are resolved from the distant shore.
  for (let i = 0; i < (compact ? 64 : 107); i++) {
    const a = -1.36 + 2.71 * random(),
      radius = 218 + random() * 168;
    for (let j = 0; j < (compact ? 10 : 18); j++) {
      const bearing = a + (random() - 0.5) * 0.161,
        d = radius + (random() - 0.5) * 52;
      const x = -Math.sin(bearing) * d,
        z = -Math.cos(bearing) * d;
      const y = terrainHeight(x, z);
      if (y < 2 || y > 88) continue;
      forest.push(transform([x, y - 1.48, z, 0.69 + random() * 1.49, random() * TAU], j));
    }
  }
  const tiles = new Map();
  forest.forEach((transform, i) => {
    const close = i < closeCount;
    const edge = close ? 36 : 103;
    const cell =
      Math.floor(transform.elements[12] / edge) + ',' + Math.floor(transform.elements[14] / edge) + ',' + close;
    if (!tiles.has(cell)) tiles.set(cell, { transforms: [], close });
    tiles.get(cell).transforms.push(transform);
  });
  for (const { transforms, close } of tiles.values()) {
    const levels = close
      ? [
          [mid, 0],
          [full, compact ? 43 : 69],
          [sparse, 153],
          [distant, 303],
        ]
      : [
          [full, 0],
          [sparse, compact ? 62 : 105],
          [distant, compact ? 238 : 385],
        ];
    grove(land, material, transforms, levels, close);
  }
}
