import * as T from 'three';
import { tileSurface } from './static-meshes.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { terrainHeight, terrainNoise as noise, stairDistance, grounds, lake, shoreline } from './layout.js';

const TAU = 2 * Math.PI,
  clamp = T.MathUtils.clamp;
const smooth = (a, b, x) => T.MathUtils.smoothstep(x, a, b);
function randomSequence(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
function triangulate(positions, colors, indices) {
  const geometry = new T.BufferGeometry();
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

// A continuous belt of peaks surrounds all six views. The northern high range
// has a saddle in front of the winter sun and two successively paler summits.
function highRange(compact, material) {
  const p = [],
    c = [],
    indices = [];
  const slices = compact ? 736 : 1456,
    radial = compact ? 56 : 87;
  const peak = (az, center, width) => Math.exp(((Math.cos(az - center) - 1) * 2) / (width * width));
  const ridge = (u, v) => 1 - Math.abs(noise(u, v) - 0.5) * 2;
  for (let i = 0; i < slices; i++) {
    const a = (i * TAU) / slices,
      dx = -Math.sin(a),
      dz = -Math.cos(a);
    const crest =
      82 +
      51 * peak(a, 0.37, 0.17) +
      73 * peak(a, -0.026, 0.097) -
      23 * peak(a, 0.7, 0.211) +
      10 * Math.sin(a * 6 + 2.1) +
      14 * Math.sin(a * 17 + 1.6) +
      6 * Math.sin(a * 30 + 0.7) +
      2 * Math.sin(a * 83);
    const fold = 1 + 0.072 * Math.sin(a * 5 + 1.2) + 0.05 * Math.sin(a * 17 + 3.9);
    const spine = 664 * fold + 14 * Math.sin(a * 11);
    for (let j = 0; j <= radial; j++) {
      const t = j / radial;
      const base = 388 + 542 * t;
      const r =
        base + 11.22 * Math.sin(a * 7 + t * 6.6) * Math.cos(a * 13 + t * 4.4) + 3.04 * Math.cos(a * 39 + t * 25.2);
      const x = r * dx,
        z = r * dz;
      const y0 = r / spine;
      const hill = Math.max(0, 1 - Math.abs(y0 - 1) * 2.32);
      const shoulder = Math.max(0, 1 - Math.abs(y0 - 1.248) * 3.1);
      const ice =
        36 * ridge(x * 0.008, z * 0.009) +
        22 * ridge(x * 0.017 + 5, z * 0.019 + 31) +
        11 * ridge(x * 0.041, z * 0.036) +
        6 * ridge(x * 0.086, z * 0.078) +
        3 * ridge(x * 0.17, z * 0.155) -
        40;
      const u = Math.sin(a * 1.5) * 22 + Math.cos(a) * 14;
      const channel = Math.pow(ridge(u + t * 4.7, t * 5 + dx * 11.3), 1.65);
      const cap =
        63 * peak(a, 0.494, 0.12) + 64 * peak(a, 0.004, 0.063) + 82 * peak(a, -0.23, 0.1) + 44 * peak(a, 0.93, 0.19);
      const hi = Math.max(hill * crest, shoulder * (112 + cap + 16 * Math.sin(13.4 * a) + 6 * Math.sin(36 * a)));
      const h =
        -30 +
        smooth(0, 0.32, t) * (39 + hi + ice * 0.85 + channel * 17) +
        2.9 * Math.sin(a * 115 + r * 0.017) +
        4.3 * ridge(x * 0.24, z * 0.191);
      const drift = ice * 0.11 + noise(x * 0.022, z * 0.011) * 8;
      p.push(x + drift, h, z + drift * 0.44);
      const tone = (0.49 + channel * 0.18 + smooth(25, 235, h) * 0.21) * (0.9 + noise(x * 0.048, z * 0.042) * 0.16);
      c.push(tone * 0.88, tone * 0.956, tone * 1.09);
      if (j) {
        const k = i * (radial + 1) + j,
          n = ((i + 1) % slices) * (radial + 1) + j;
        indices.push(k - 1, k, n - 1, n - 1, k, n);
      }
    }
  }
  const geometry = triangulate(p, c, indices);
  return tileSurface(geometry, slices, radial, 16, 2, material);
}

// Build irregular outcrops in world space. The long axis leans into the bank
// so stacked ledges grow out of the cliff instead of sitting on its surface.
function makeScree(compact, firPositions) {
  const p = [],
    c = [],
    idx = [],
    random = randomSequence(982171);
  const range = (lo, hi) => lo + (hi - lo) * random();
  const bases = [1, 2, compact ? 2 : 4, compact ? 5 : 9].map((level) => {
    const geo = new T.IcosahedronGeometry(1, level);
    geo.deleteAttribute('normal');
    geo.deleteAttribute('uv');
    return mergeVertices(geo);
  });
  function boulder(x, y, z, rx, ry, rz, angle, lean, level = 1) {
    const base = bases[level],
      op = base.attributes.position,
      offset = p.length / 3;
    const phase = random() * 42,
      cs = Math.cos(angle),
      sn = Math.sin(angle);
    const shoulder = range(0.43, 0.85),
      tilt = range(-0.22, 0.22);
    const tone = range(0.67, 1.02),
      sharp = range(0.7, 1.1);
    for (let k = 0; k < op.count; k++) {
      let u = op.getX(k),
        v = op.getY(k),
        w = op.getZ(k);
      const facet = noise(2.75 * u + v + phase, 3.52 * w + 0.73 * v + phase);
      const fault = noise(5.25 * u + phase + 0.42 * v, 1.94 * w + v * 0.85);
      const grain = noise(u * 8.59 + v * 3.9, w * 9.2 + phase);
      const rough = 1 + (facet - 0.5) * 0.38 + (fault - 0.5) * 0.28 + (grain - 0.5) * 0.17;
      const cross = Math.sign(u) * Math.pow(Math.abs(u), sharp) * rough;
      const depth = Math.sign(w) * Math.pow(Math.abs(w), sharp) * rough - v * lean;
      const height = Math.min(v, shoulder) + (facet - 0.5) * 0.18 + tilt * u + 0.19 * w;
      const wx = x + cs * rx * cross + sn * rz * depth;
      const wz = z - sn * rx * cross + cs * rz * depth;
      let wy = y + ry * height;
      if (Math.abs(wx) < 54 && wz > 14 && wy > -0.5) wy = -0.5 + (wy + 0.5) * 0.135;
      // Keep the span and its sightline open. At water level the bank
      // broadens into talus, except in the navigable channel.
      if (wz > 14 && wz < 56) {
        const channel = smooth(-9, -3.8, wx) * (1 - smooth(9, 20, wx));
        wy -= channel * Math.max(0, wy + 27.4);
      }
      p.push(wx, wy, wz);
      const brightness = tone * (0.86 + 0.12 * v + 0.22 * fault);
      c.push(brightness * 0.85, brightness * 0.93, brightness * 1.04);
    }
    for (let k = 0; k < base.index.count; k++) idx.push(base.index.getX(k) + offset);
  }
  // Cross-sections of both headlands; the bridge and the zigzag stair keep a
  // clear approach. Each rock comes from an intersection with the heightfield.
  const [boatX, , boatZ] = grounds.boathouse;
  function clear(x, z, pad = 0) {
    if (stairDistance(x, z) < 2.3 + pad) return false;
    if (Math.abs(x - boatX) < 8.7 + pad && z > boatZ - 9 - pad) return false;
    if (x > -8 - pad * 0.45 && x < 19 + pad * 0.45 && z < 23 + pad && z > 14 - pad) return false;
    if (Math.hypot(x + 22, z - 38) < 3 + pad * 0.48) return false;
    return true;
  }
  for (const [cx, rx, rz] of [
    [35, 31, 40],
    [-31, 32, 35],
  ]) {
    const at = (a, f) => [cx + rx * f * Math.sin(a), rz * f * Math.cos(a)];
    const find = (a, level) => {
      let lo = 0.78,
        hi = 1.32;
      if (terrainHeight(...at(a, hi)) > level) return null;
      for (let j = 0; j < 9; j++) {
        const mid = (lo + hi) * 0.5;
        if (terrainHeight(...at(a, mid)) > level) lo = mid;
        else hi = mid;
      }
      return at(a, (lo + hi) * 0.5);
    };
    for (let i = 0; i < 52; i++) {
      const a = ((i + 0.2 + range(-0.28, 0.28)) / 52) * Math.PI * 1.23 - 1.92;
      const rockTop = range(-7.5, -1.1),
        atMid = find(a, -11);
      if (!atMid) continue;
      const [x, z] = atMid;
      const r = range(3, 6.25);
      if (!clear(x, z, r)) continue;
      const height = range(9, 19);
      boulder(x, rockTop - height * 0.69, z, r, height, range(3, 6.9), a + 0.22, range(0.22, 0.77), 2);
    }
    const beds = [
      // count, centre height, outward offset, horizontal scale, vertical scale
      [61, -4.8, -0.55, 4.2, 4.8],
      [61, -11.7, 1.3, 4.1, 6.4],
      [55, -20.5, 3.9, 5.6, 5.4],
      [42, -26.7, 5.1, 4.3, 3.7],
      [68, -25.9, 7.9, 2.3, 1.7],
    ];
    for (const [n, h, d, rx, ry] of beds)
      for (let i = 0; i < n; i++) {
        const a = ((i + random()) / n) * 3.8 - 1.93;
        const point = find(a, Math.max(h, -24));
        if (!point) continue;
        const scale = range(0.62, 1.21),
          width = rx * scale;
        const out = d * range(0.5, 1.31) + range(-0.4, 0.7);
        const x = point[0] + Math.sin(a) * out,
          z = point[1] + Math.cos(a) * out;
        if (!clear(x, z, width * 0.9)) continue;
        const y = h + range(-0.6, 0.5) * ry;
        boulder(
          x,
          y,
          z,
          width,
          ry * scale,
          width * range(0.66, 1.22),
          a + range(-0.41, 0.52),
          range(0.06, 0.61),
          width > 3.8 ? 2 : 1
        );
        if (h < -18 && i % 2 === 0) {
          for (let j = 0; j < 5; j++) {
            const px = x + range(-1, 1) * width,
              pz = z + range(-1, 1) * width;
            if (!clear(px, pz, 0.56)) continue;
            const rock = range(0.38, 1.64);
            boulder(px, -25.27, pz, rock, rock * 1.3, rock * 1.24, a, 0.12, 0);
          }
        }
      }
    for (let i = 0; i < 127; i++) {
      const a = range(-1.75, 1.84),
        p = at(a, range(0.832, 0.986));
      const [x, z] = p,
        h = terrainHeight(x, z);
      if (!clear(x, z, 1.1) || h < -7 || h > 0 || (x > -52 && x < 53 && z < 27) || (x > 25 && x < 45 && z < 39))
        continue;
      boulder(x, h - 0.68, z, range(0.6, 2.45), range(1, 2.45), range(1.1, 2.3), a, 0.17, 1);
      if (random() < 0.44) firPositions.push([x, h - 0.37, z, range(0.22, 0.8)]);
    }
  }
  // Lower skerries soften the interface between the boat landing and lake.
  for (let i = 0; i < 78; i++) {
    const side = i % 2 ? 1 : -1;
    const x = boatX + side * range(8.9, 16.2),
      z = range(42, 58.4);
    const rock = range(0.48, 2.4);
    if (clear(x, z, 0) && stairDistance(x, z) > 3)
      boulder(x, -25.5, z, rock, rock * range(1, 1.8), rock * 1.15, random() * TAU, 0.1, 1);
  }
  // Broken bands of rock at the waterline. Unlike the near skerries these
  // occur in clusters at sheltered inlets, interspersed with gentle beaches.
  const runs = compact ? 48 : 91;
  for (let i = 0; i < runs; i++) {
    const a = -0.85 + ((i + random()) * 4.32) / runs;
    const n = range(2, 7),
      r = range(0.965, 1.01);
    for (let j = 0; j < n; j++) {
      const b = a + range(-0.034, 0.034),
        distance = shoreline(b) * (r + range(-0.025, 0.027));
      const x = Math.cos(b) * lake.rx * distance,
        z = lake.z + Math.sin(b) * lake.rz * distance;
      const size = range(0.72, 3.43),
        y = terrainHeight(x, z);
      if (y > -19.7 || Math.hypot(x - 60, z - 182) < 28) continue;
      boulder(x, -25.31, z, size * 1.16, size * range(0.54, 1.21), size * 1.33, b, 0.13, 0);
    }
  }
  // Broad, dipping beds tie the east buttress into the water. The broken
  // slope at their feet catches the small stones that have spalled off.
  for (const slab of [
    [34, -17.8, 39.2, 13.3, 13.6, 7.2, -0.09, 0.47],
    [45, -13.2, 40, 12.1, 11.1, 7.42, 0.27, 0.39],
    [50, -18.2, 44.71, 13.77, 9.87, 6.4, 0.22, 0.45],
    [42.4, -25.69, 46.4, 16.21, 6.83, 8.65, 0.17, 0.49],
    [25.91, -23.51, 45, 7.7, 7.75, 9.2, 0.28, 0.26],
    [27.2, -7.8, 36.65, 10.71, 7.39, 5.72, 0.07, 0.29],
    [60, -19.4, 33.52, 12.61, 13.9, 7.4, 0.67, 0.23],
  ])
    boulder(...slab, 3);
  for (let i = 0; i < (compact ? 59 : 128); i++) {
    const x = range(20, 65);
    const z = 52.3 - (x - 36) ** 2 * 0.014 + 2.9 * Math.sin(x * 0.675) + range(-3.5, 2.6);
    const size = range(0.3, 1.5);
    boulder(x, -25.19, z, size, size * range(0.57, 1.8), size * 1.28, 0.5, 0.19, 0);
  }
  return triangulate(p, c, idx);
}

export function addHighlands(group, material, compact) {
  const firPositions = [];
  const peaks = highRange(compact, material);
  peaks.name = 'Highland ridges';
  group.add(peaks);
  const scree = new T.Mesh(makeScree(compact, firPositions), material);
  scree.castShadow = scree.receiveShadow = true;
  scree.name = 'Snow shelves and fractured basalt';
  group.add(scree);
  return firPositions;
}
