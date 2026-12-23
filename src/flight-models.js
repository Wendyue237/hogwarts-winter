import * as T from 'three';
import { batchStatic } from './static-meshes.js';
import { woodColor, rockGrain } from './winter-surfaces.js';

const tau = Math.PI * 2;
const vector = (point) => new T.Vector3(...point);
const finish = (color, roughness = 0.74, extra = {}) => new T.MeshStandardMaterial({ color, roughness, ...extra });

function mesh(parent, geometry, material, x = 0, y = 0, z = 0) {
  const m = new T.Mesh(geometry, material);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

// Rings of a bent, tapered profile. Each station carries x, y, z and radius.
// Parallel-transported frames keep wood fibres and leather seams continuous.
function form(g, stations, material, segments = 18, around = 10, flat = 1) {
  const curve = new T.CatmullRomCurve3(stations.map(vector));
  const { normals, binormals } = curve.computeFrenetFrames(segments, false);
  const pos = [],
    uv = [],
    idx = [];
  for (let j = 0; j <= segments; j++) {
    const f = j / segments;
    const t = curve.getUtoTmapping(f) * (stations.length - 1);
    const k = Math.min(Math.floor(t), stations.length - 2);
    const radius = T.MathUtils.lerp(stations[k][3], stations[k + 1][3], t - k);
    const center = curve.getPointAt(f);
    for (let i = 0; i <= around; i++) {
      const a = (tau * i) / around;
      const q = center
        .clone()
        .addScaledVector(normals[j], Math.cos(a) * radius)
        .addScaledVector(binormals[j], Math.sin(a) * radius * flat);
      pos.push(...q.toArray());
      uv.push(f, i / around);
      if (!i || !j) continue;
      const b = j * (around + 1) + i;
      idx.push(b - around - 2, b, b - 1, b - around - 2, b - around - 1, b);
    }
  }
  const geom = new T.BufferGeometry();
  geom.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geom.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geom.setIndex(idx);
  geom.computeVertexNormals();
  return mesh(g, geom, material);
}

function patternedHide() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#39423f';
  ctx.fillRect(0, 0, 512, 512);
  for (let j = -1; j <= 16; j++)
    for (let i = -1; i <= 16; i++) {
      const x = (i + 0.5 * (j % 2)) * 32,
        y = j * 32;
      const light = ctx.createLinearGradient(x - 12, y - 16, x + 7, y + 21);
      light.addColorStop(0, '#273737');
      light.addColorStop(0.45, '#5f7973');
      light.addColorStop(0.84, '#879980');
      light.addColorStop(1, '#202f2f');
      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.moveTo(x - 16, y - 12);
      ctx.lineTo(x - 16, y + 7);
      ctx.quadraticCurveTo(x - 9, y + 14, x, y + 22);
      ctx.quadraticCurveTo(x + 7, y + 15, x + 16, y + 7);
      ctx.lineTo(x + 16, y - 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#183332';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function featherTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 512;
  const ink = c.getContext('2d');
  const gray = ink.createLinearGradient(0, 0, 128, 0);
  gray.addColorStop(0, '#6f706b');
  gray.addColorStop(0.31, '#ded9c9');
  gray.addColorStop(0.48, '#a7a69d');
  gray.addColorStop(0.51, '#e8dcbf');
  gray.addColorStop(0.54, '#bcb8ab');
  gray.addColorStop(1, '#e6e0d4');
  ink.fillStyle = gray;
  ink.fillRect(0, 0, 128, 512);
  for (const side of [-1, 1])
    for (let i = -110; i < 514; i += 2) {
      const d = side < 0 ? 0 : 128;
      const spot = Math.cos(i * 0.048 + side) * 0.56 + 0.39 * Math.sin(17 * i + side) + 0.19 * Math.sin(i * 0.067);
      ink.strokeStyle = spot > 0.57 ? '#544738ac' : i % 6 ? '#584f443c' : '#fff9df7c';
      ink.lineWidth = 1.6;
      ink.beginPath();
      ink.moveTo(64, i);
      ink.quadraticCurveTo(d * 0.6 + 25, i + 26, d, i + 61 + 12 * Math.sin(i * 0.011));
      ink.stroke();
    }
  ink.fillStyle = '#f4e7cc';
  ink.fillRect(63, 0, 2, 512);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function broom(g, brass, hide) {
  const ash = finish(0xad7648, 0.31, { map: woodColor, bumpMap: woodColor, bumpScale: 0.014 });
  const dark = finish(0x442a1e, 0.42, { map: woodColor });
  const inlay = finish(0x386a64, 0.24, { metalness: 0.28 });
  const nodes = [
    [0.25, -0.677, -0.66, 0.054],
    [0.206, -0.589, -1.12, 0.046],
    [0.145, -0.558, -1.88, 0.033],
    [0.113, -0.589, -2.27, 0.047],
    [0.105, -0.54, -2.51, 0.035],
    [0.096, -0.45, -2.622, 0.007],
  ];
  form(g, nodes, ash, 56, 18);
  const curve = new T.CatmullRomCurve3(nodes.map(vector));
  const axis = new T.Vector3(0, 0, 1);
  function ring(t, r, s, mat) {
    const band = mesh(g, new T.TorusGeometry(r, s, 6, 26), mat);
    band.position.copy(curve.getPoint(t));
    band.quaternion.setFromUnitVectors(axis, curve.getTangent(t));
  }
  for (let k = 0; k < 14; k++) ring(0.154 + k * 0.018, 0.0462 - k * 0.0006, 0.0095, hide);
  for (const t of [0.137, 0.153, 0.393, 0.413, 0.444, 0.523, 0.54, 0.625, 0.651, 0.678, 0.78, 0.821]) {
    ring(t, t < 0.36 ? 0.052 : t < 0.56 ? 0.039 : t < 0.75 ? 0.046 : 0.04, t < 0.42 ? 0.0061 : 0.0039, brass);
  }
  for (const s of [-1, 1]) {
    const coords = [
      [0.21, -0.546, -1.17, 0.003],
      [0.146, -0.526, -1.88, 0.003],
      [0.113, -0.544, -2.268, 0.0025],
      [0.104, -0.512, -2.51, 0.0002],
    ];
    for (const pt of coords) pt[0] += s * 0.014;
    form(g, coords, brass, 32, 5);
  }
  form(
    g,
    [
      [0.105, -0.54, -2.51, 0.036],
      [0.096, -0.45, -2.622, 0.009],
      [0.096, -0.438, -2.633, 0.0005],
    ],
    brass,
    13,
    9
  );
  for (const [t, r, mat] of [
    [0.578, 0.0043, dark],
    [0.603, 0.004, inlay],
    [0.733, 0.0039, inlay],
  ])
    ring(t, t < 0.6 ? 0.047 : 0.046, r, mat);
}

function owlWing(wing, side, feather) {
  for (let layer = 0; layer < 3; layer++)
    for (let j = 0; j < 18 - layer * 2; j++) {
      const x = j * 0.101,
        span = 1 - layer * 0.242 + 0.033 * Math.sin(j * 2.185 + layer);
      const length = (1.53 - 0.082 * x + 0.1 * Math.sin(j * 5.33)) * span;
      const geo = new T.PlaneGeometry(1, 1, 4, 22),
        p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const t = p.getY(i) + 0.5,
          u = p.getX(i) * 2;
        const edge = 0.14 * (Math.pow(Math.max(0, Math.sin(t * Math.PI)), 0.47) + 0.18 * (1 - t));
        const xx = x + 0.017 * layer + edge * u + (x * 0.41 + 0.29 + 0.079 * Math.sin(j * 2.42)) * t;
        p.setXYZ(
          i,
          xx * side,
          0.072 * layer + 0.037 * x + 0.121 * t - 0.286 * t * t + 0.042 * (1 - u * u),
          0.19 - 0.39 * x - length * t
        );
      }
      geo.computeVertexNormals();
      mesh(wing, geo, feather);
    }
}

function webbedWing(wing, s, membrane, skin) {
  // A shallow belly between each pair of fingers gives the membrane volume
  // when it is seen edge-on during the downstroke.
  const tips = [
    [-0.051, -0.237, -1.53],
    [0.63, -0.145, -1.81],
    [1.43, -0.031, -1.75],
    [2.25, 0.111, -1.31],
    [2.77, 0.142, -0.57],
    [2.68, 0.128, 0.53],
  ];
  const endpoint = (point, t) =>
    new T.Vector3(point[0] * t * s, point[1] * t + 0.131 * Math.sin(Math.PI * t), point[2] * t);
  for (let i = 1; i < tips.length; i++) {
    const geo = new T.PlaneGeometry(1, 1, 9, 14);
    const p = geo.attributes.position,
      uv = geo.attributes.uv;
    for (let j = 0; j < p.count; j++) {
      const u = uv.getX(j),
        v = uv.getY(j),
        arc = Math.sin(u * Math.PI);
      const t = v * (1 - 0.146 * arc);
      const q = endpoint(tips[i - 1], t).lerp(endpoint(tips[i], t), u);
      q.y -= 0.081 * arc * t;
      p.setXYZ(j, ...q.toArray());
    }
    geo.computeVertexNormals();
    mesh(wing, geo, membrane);
  }
  for (const [i, tip] of tips.entries()) {
    const list = [0, 0.35, 0.69, 1].map((t) => [
      ...endpoint(tip, t).toArray(),
      (0.059 - 0.051 * t) * (i === 2 ? 1.4 : 0.87),
    ]);
    form(wing, list, skin, 13, 7);
  }
}

function mount(g, dragon, skin, hide, brass, spine) {
  const r = dragon ? 1.06 : 0.81;
  const mane = finish(0x1f1d24, 0.75, { bumpMap: rockGrain, bumpScale: 0.094 });
  const horn = finish(dragon ? 0xc0a577 : 0x4a3d39, 0.45, { bumpMap: rockGrain, bumpScale: 0.022 });
  form(
    g,
    [
      [0, -1.26, -0.64, 0.43 * r],
      [0, -1.02, -1.52, 0.427 * r],
      [0, -0.816, -1.96, 0.29 * r],
      [0, -0.697, -2.52, 0.22 * r],
      [0, -0.637, -2.79, 0.253 * r],
      [0, -0.809, -3.2, 0.18 * r],
      [0, -0.881, -3.4, 0.007],
    ],
    skin,
    36,
    22,
    1.08
  );
  for (const s of [-1, 1]) {
    if (dragon) {
      for (let i = 0; i < 3; i++) {
        const x = 0.213 - i * 0.039,
          z = -2.82 + i * 0.145;
        form(
          g,
          [
            [x * s, -0.58, z, 0.099],
            [(x + 0.082) * s, -0.424, z + 0.13, 0.069],
            [(x + 0.154) * s, -0.309 + i * 0.039, z + 0.29, 0.037],
            [(x + 0.18) * s, -0.23 + i * 0.049, z + 0.337, 0.002],
          ],
          horn,
          15,
          9
        );
      }
    } else {
      form(
        g,
        [
          [s * 0.114, -0.53, -2.86, 0.085],
          [s * 0.141, -0.405, -2.89, 0.069],
          [s * 0.194, -0.286, -2.976, 0.001],
        ],
        skin,
        15,
        8,
        0.67
      );
      form(
        g,
        [
          [s * 0.126, -0.498, -2.799, 0.041],
          [s * 0.145, -0.418, -2.822, 0.043],
          [s * 0.188, -0.309, -2.952, 0.001],
        ],
        horn,
        12,
        7,
        0.65
      );
    }
    form(
      g,
      [
        [s * 0.52, -0.924, -0.16, 0.024],
        [s * 0.412, -0.743, -1.36, 0.023],
        [s * 0.234, -0.588, -2.67, 0.018],
      ],
      hide,
      22,
      7
    );
    const buckle = mesh(g, new T.TorusGeometry(0.076, 0.012, 6, 24), brass, s * 0.224, -0.589, -2.697);
    buckle.rotation.y = s * 0.871;
  }
  for (const [z, rr, mat] of [
    [-2.197, 0.265, hide],
    [-2.24, 0.263, brass],
    [-2.15, 0.291, brass],
  ]) {
    const collar = mesh(g, new T.TorusGeometry(rr * r, mat === hide ? 0.043 : 0.014, 8, 36), mat, 0, -0.763, z);
    collar.rotation.x = 0.185;
  }
  if (dragon) {
    for (let j = 0; j < 9; j++) {
      const t = j / 8,
        y = -0.394 - 0.258 * t,
        z = -2.63 + 1.27 * t,
        h = 0.163 + 0.104 * t;
      form(
        g,
        [
          [0, y - 0.127, z, 0.093],
          [0, y - 0.031, z + 0.028, 0.064],
          [0, y + h * 0.44, z + 0.073, 0.042],
          [0, y + h * 0.61, z + 0.177, 0.002],
        ],
        spine,
        12,
        7,
        0.69
      );
    }
  } else {
    for (let j = 0; j < 62; j++) {
      const t = (j % 31) / 30,
        s = j % 2 ? 1 : -1;
      const y = -0.488 - 0.319 * t,
        z = -2.839 + 1.656 * t,
        phase = j * 8.473;
      const length = 0.32 + 0.093 * Math.sin(phase);
      form(
        g,
        [
          [s * 0.034, y - 0.11, z, 0.035],
          [s * 0.046, y + 0.04, z + 0.116, 0.031],
          [s * (0.066 + 0.079 * Math.cos(phase)), y + 0.057 + 0.041 * Math.sin(phase), z + 0.269, 0.012],
          [s * 0.121, y - 0.081, z + length, 0.002],
        ],
        mane,
        9,
        5
      );
    }
  }
}

export function buildFlightModels(rig) {
  const brass = finish(0xd19b55, 0.27, { metalness: 0.62 });
  const armor = patternedHide();
  const hide = finish(0x4a281f, 0.53, { bumpMap: rockGrain, bumpScale: 0.033 });
  const horse = finish(0x252d39, 0.54, { bumpMap: rockGrain, bumpScale: 0.049 });
  const dragon = finish(0xc7d4c4, 0.53, { map: armor, bumpMap: armor, bumpScale: 0.09, metalness: 0.18 });
  const feather = finish(0xfff5db, 0.92, { map: featherTexture(), side: T.DoubleSide });
  const membrane = (color) =>
    finish(color, 0.65, { map: rockGrain, bumpMap: rockGrain, bumpScale: 0.073, side: T.DoubleSide });
  const models = new Map(),
    wings = [];
  for (const id of ['broom', 'thestral', 'dragon', 'owl']) {
    const g = new T.Group();
    rig.add(g);
    models.set(id, g);
    if (id === 'broom') {
      broom(g, brass, hide);
      batchStatic(g, mesh);
      continue;
    }
    const reptile = id === 'dragon',
      skin = reptile ? dragon : horse;
    const membraneMat = membrane(reptile ? 0xbb6149 : 0x49404b);
    if (id !== 'owl') mount(g, reptile, skin, hide, brass, finish(0xb07449, 0.48));
    batchStatic(g, mesh);
    g.position.y = id === 'owl' ? -0.014 : -0.127;
    for (const side of [-1, 1]) {
      const wing = new T.Group();
      wing.position.set(side * 0.325, -0.877, -0.99);
      g.add(wing);
      wings.push({ wing, side, id });
      if (id === 'owl') owlWing(wing, side, feather);
      else webbedWing(wing, side, membraneMat, skin);
      batchStatic(wing, mesh);
    }
  }
  return { models, wings };
}
