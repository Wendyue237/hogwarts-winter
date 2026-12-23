import * as T from 'three';
import { castleStairs, grounds, stairTurns } from './layout.js';

const TAU = Math.PI * 2;
const flame = new T.MeshBasicMaterial({ color: new T.Color(6.1, 2.75, 0.58), toneMapped: false });
const blackened = new T.MeshStandardMaterial({ color: 0x32291f, metalness: 0.48, roughness: 0.51 });

function pendant(parent, kit, x, y, z, size, drop) {
  const { cyl, materials: m } = kit;
  const h = size * 0.608;
  cyl(parent, 0.026 * size, drop, x, y + h + drop / 2, z, blackened, 6);
  cyl(parent, 0.25 * size, 0.61 * size, x, y, z, flame, 6, 0.28 * size);
  cyl(parent, 0.392 * size, 0.287 * size, x, y + 0.459 * size, z, blackened, 6, 0.051 * size);
  cyl(parent, 0.242 * size, 0.17 * size, x, y - 0.394 * size, z, blackened, 6, 0.33 * size);
  for (let j = 0; j < 6; j++) {
    const a = (j * TAU) / 6;
    cyl(
      parent,
      0.023 * size,
      0.702 * size,
      x + Math.sin(a) * 0.261 * size,
      y,
      z + Math.cos(a) * 0.261 * size,
      blackened,
      5
    );
  }
  for (const h of [-0.32, 0.32]) cyl(parent, 0.315 * size, 0.051 * size, x, y + h * size, z, m.gold, 6);
}

// One brass-lettered sign atlas for the three turns. The arrow faces the
// next flight, even where the ascent reverses from left to right.
function hallSigns() {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 576;
  const c = canvas.getContext('2d');
  for (const [i, { direction }] of stairTurns.entries()) {
    c.save();
    c.translate(0, 192 * i);
    const ground = c.createLinearGradient(0, 0, 0, 192);
    ground.addColorStop(0, '#43332b');
    ground.addColorStop(0.32, ['#273d45', '#223c34', '#51262c'][i]);
    ground.addColorStop(1, '#160f16');
    c.fillStyle = ground;
    c.fillRect(0, 0, 768, 192);
    c.fillStyle = '#09041233';
    for (let y = 1; y < 192; y += 4) c.fillRect(0, y, 768, 1.3);
    c.strokeStyle = '#deac5e';
    for (const inset of [9, 18]) {
      c.lineWidth = inset === 9 ? 5 : 2;
      c.strokeRect(inset, inset, 768 - 2 * inset, 192 - 2 * inset);
    }
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#ffd591';
    c.font = 'bold 71px "Baskerville", "Georgia", "Times New Roman", serif';
    c.fillText('Great Hall', 384, 100, 433);
    c.translate(384, 96);
    c.scale(direction, 1);
    c.strokeStyle = c.fillStyle;
    c.lineCap = 'round';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(188, 0);
    c.lineTo(324, 0);
    c.stroke();
    c.beginPath();
    for (const [x, y] of [
      [325, 0],
      [267, -36],
      [287, 0],
      [267, 36],
    ])
      c.lineTo(x, y);
    c.fill();
    c.lineWidth = 3;
    c.beginPath();
    c.arc(-262, 0, 41, 0, TAU);
    c.stroke();
    c.beginPath();
    for (let n = 0; n < 16; n++) {
      const t = (n * TAU) / 16;
      const r = n % 2 ? 11 : n % 4 ? 33 : 56;
      c.lineTo(-262 + Math.cos(t) * r, Math.sin(t) * r);
    }
    c.fill();
    c.restore();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    emissiveMap: map,
    emissive: 0xffcf94,
    emissiveIntensity: 0.41,
    roughness: 0.66,
  });
}

function markStairTurns(g, kit) {
  const { box, cyl, mesh, materials: m } = kit;
  const signs = hallSigns();
  for (const [i, { x, y, z, direction, lamp }] of stairTurns.entries()) {
    const [lx, ly, lz] = lamp;
    const px = lx - 0.05 * direction;
    const signX = x + 0.076 * direction;
    const signY = y + 1.76;
    cyl(g, 0.066, 2.66, px, y + 1.33, z, blackened, 8, 0.045);
    for (const dy of [1.03, 2.48, 2.66]) cyl(g, 0.081, 0.062, px, y + dy, z, m.gold, 8);
    cyl(g, 0.082, 0.227, px, y + 2.79, z, blackened, 8, 0.008);
    box(g, 1.715, 0.071, 0.082, x - 0.075 * direction, y + 2.5, z, blackened);
    box(g, 1.66, 0.038, 0.079, x - 0.065 * direction, y + 2.551, z, m.snow);
    box(g, 0.063, 0.056, 0.54, px, y + 2.5, z + 0.234, blackened);
    pendant(g, kit, lx, ly, lz, 0.55, y + 2.5 - ly - 0.55 * 0.608);
    for (const dx of [-0.467, 0.467]) {
      cyl(g, 0.014, 0.565, signX + dx, signY + 0.451, z, blackened, 6);
      cyl(g, 0.038, 0.046, signX + dx, signY + 0.196, z, m.gold, 8);
    }
    box(g, 1.315, 0.373, 0.098, signX, signY, z, m.wood);
    box(g, 1.278, 0.039, 0.115, signX - 0.011, signY + 0.195, z, m.snow);
    for (const s of [-1, 1]) {
      box(g, 1.331, 0.026, 0.116, signX, signY + 0.167 * s, z, m.gold);
      box(g, 0.026, 0.339, 0.116, signX + 0.642 * s, signY, z, m.gold);
    }
    const face = new T.PlaneGeometry(1.265, 0.316);
    const uv = face.attributes.uv;
    for (let j = 0; j < uv.count; j++) uv.setY(j, (2 - i + uv.getY(j)) / 3);
    mesh(g, face, signs, signX, signY, z + 0.051);
  }
}

// The stair carries four retaining walls. The stepped arches follow the slope
// below the coping, with enough clearance for a visitor rounding each landing.
export function dressLanding(g, kit) {
  const { box, cyl, rod, mesh, materials: m, windowArch } = kit;
  markStairTurns(g, kit);
  const [bx, by, bz] = grounds.boathouse;
  for (const z of [bz - 4.1, bz + 0.18, bz + 4.25]) {
    box(g, 10, 0.286, 0.343, bx, by + 7.26, z, m.wood);
    for (const sx of [-1, 1]) {
      box(g, 0.286, 7.24, 0.288, bx + sx * 4.34, by + 3.56, z, m.wood);
      rod(g, new T.Vector3(bx + sx * 4.36, by + 5.2, z), new T.Vector3(bx + sx * 2.18, by + 7.25, z), 0.138, m.wood);
    }
    pendant(g, kit, bx, by + 5.65, z, 1.12, 0.957);
  }
  for (const sign of [-1, 1]) {
    const x = bx + sign * 4.53;
    box(g, 0.54, 0.087, 1.07, x, by + 5.359, bz + 6.21, m.wood);
    rod(g, new T.Vector3(x, by + 4.59, bz + 5.93), new T.Vector3(x, by + 5.31, bz + 6.53), 0.054, blackened);
    pendant(g, kit, x, by + 4.31, bz + 6.68, 0.87, 0.535);
    for (let k = 0; k < 6; k++) {
      const postX = bx + sign * 6.53,
        postZ = bz + 8.86 + k * 2.279;
      cyl(g, 0.108, 1.31, postX + sign * 0.86, by + 0.604, postZ, m.wood, 9);
      cyl(g, 0.119, 0.069, postX + sign * 0.86, by + 1.15, postZ, m.gold, 9);
      cyl(g, 0.141, 0.079, postX + sign * 0.86, by + 1.293, postZ, m.snow, 9, 0.107);
    }
    for (let i = 0; i < 4; i++) {
      const x = bx + sign * (3.39 - (i % 2) * 0.775),
        z = bz + 3.94 - Math.floor(i / 2) * 0.869;
      const h = 0.916 + ((i + 1) % 3) * 0.169;
      cyl(g, 0.307, h * 0.51, x, by + 0.16 + h * 0.25, z, m.wood, 14, 0.391);
      cyl(g, 0.394, h * 0.52, x, by + 0.16 + h * 0.753, z, m.wood, 14, 0.306);
      for (const t of [0.18, 0.54, 0.87])
        cyl(g, 0.39 - 0.12 * Math.abs(t - 0.5), 0.055, x, by + 0.16 + h * t, z, blackened, 14);
    }
  }
  const twine = new T.MeshStandardMaterial({ color: 0xae855f, roughness: 0.93 });
  for (const sign of [-1, 1]) {
    const x = bx + sign * 7.39;
    for (let k = 0; k < 5; k++) {
      const z = bz + 8.86 + k * 2.279;
      const cord = new T.CatmullRomCurve3([
        new T.Vector3(x, by + 1.11, z),
        new T.Vector3(x, by + 0.81, z + 1.14),
        new T.Vector3(x, by + 1.11, z + 2.28),
      ]);
      mesh(g, new T.TubeGeometry(cord, 10, 0.037, 5), twine);
    }
  }
  for (let j = 2; j < castleStairs.length - 1; j += 2) {
    const [ax, ay, az] = castleStairs[j - 1],
      [ex, ey] = castleStairs[j];
    const span = Math.abs(ex - ax),
      count = Math.floor(span / 3.25);
    if (count < 3) continue;
    const front = az + 1.124;
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count,
        x = ax + (ex - ax) * t,
        wallTop = ay + (ey - ay) * t;
      const hh = 3.45 + (1 - t) * 2.16;
      const bottom = wallTop - hh - 1.63;
      windowArch(g, 2.054, hh, x, bottom, front, 0, false);
      const pier = x + ((Math.sign(ex - ax) * span) / count) * 0.468;
      box(g, 0.283, hh + 1.49, 0.37, pier, bottom + hh * 0.5, front, m.stone);
      box(g, 0.469, 0.224, 0.49, pier, bottom + hh * 0.61, front, m.trim);
      box(g, 0.489, 0.098, 0.51, pier, bottom + hh * 0.61 + 0.156, front, m.snow);
      if (i % 2 === 0) {
        for (const xx of [-0.213, 0.213])
          box(g, 0.048, hh * 0.72, 0.039, x + xx, bottom + hh * 0.374, front + 0.14, blackened);
        pendant(g, kit, x, bottom + hh * 0.65, front + 0.38, 0.59, hh * 0.35 - 0.36);
      }
    }
  }
}

export function dressHut(g, kit) {
  const { mesh, box, rod, cyl, materials: m } = kit;
  const [x, y, z] = grounds.hagrid;
  // Patchy powder breaks at the overlapping thatch courses.
  for (let j = 0; j < 9; j++) {
    const radius = 4.27 - j * 0.48;
    const geo = new T.CylinderGeometry(Math.max(0.033, radius - 0.49), radius, 0.456, 64, 2, true);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i));
      const f = 0.5 - p.getY(i) / 0.456;
      const d = (0.5 + 0.5 * Math.sin(a * 11 + j * 0.5)) * (0.5 + 0.5 * Math.sin(a * 5 + 1.3));
      const width = 1 - 0.046 * f * d;
      p.setXYZ(
        i,
        p.getX(i) * width,
        p.getY(i) + 0.031 * Math.cos(a * 3 + j * 0.7) + 0.023 * Math.sin(a * 17) - f * d * 0.126 + 0.045,
        p.getZ(i) * width * 0.86
      );
    }
    geo.computeVertexNormals();
    mesh(g, geo, m.snow, x, y + 3.082 + j * 0.429, z);
  }
  for (const sign of [-1, 1]) {
    const px = x + sign * 2.2;
    for (const dx of [-0.185, 0.184]) box(g, 0.033, 0.97, 0.06, px + dx, y + 1.54, z + 2.861, blackened);
    box(g, 0.89, 0.034, 0.059, px, y + 1.59, z + 2.866, blackened);
    box(g, 1.24, 0.065, 0.379, px, y + 1.053, z + 2.94, m.snow);
    box(g, 1.23, 0.162, 0.28, px, y + 0.94, z + 2.94, m.wood);
    box(g, 0.103, 0.148, 0.81, x + sign * 0.99, y + 2.25, z + 3.64, m.wood);
    pendant(g, kit, x + sign * 0.99, y + 1.69, z + 3.98, 0.442, 0.271);
  }
  for (let i = 0; i < 4; i++) {
    box(g, 1.87, 0.082, 0.735, x + 0.073 * Math.sin(i * 7), y + 0.052, z + 5.35 + i * 0.78, m.trim);
  }
  for (const side of [-1, 1]) {
    const px = x - 10 + 7 * side;
    for (let i = 0; i < 5; i++) {
      box(g, 0.128, 1.36, 0.119, px, y + 0.672, z - 2 + i * 2.16, m.wood);
      cyl(g, 0.109, 0.097, px, y + 1.381, z - 2 + i * 2.16, m.snow, 8);
    }
    for (const h of [0.54, 1.05]) box(g, 0.129, 0.088, 10, px, y + h, z + 2, m.wood);
    for (const py of [0.53, 1.03]) box(g, 14, 0.08, 0.094, x - 10, y + py, z + 2 + 5 * side, m.wood);
    box(g, 14, 0.057, 0.127, x - 10, y + 1.099, z + 2 + 5 * side, m.snow);
  }
  const twig = new T.MeshStandardMaterial({ color: 0x513621, roughness: 1 });
  for (let i = 0; i < 30; i++) {
    const px = x - 16.2 + (i % 10) * 1.356,
      pz = z - 2.17 + Math.floor(i / 10) * 3.28;
    const stem = new T.Vector3(px, y + 0.63, pz);
    rod(g, new T.Vector3(px, y, pz), stem, 0.022, twig);
    for (const side of [-1, 1])
      rod(g, stem, new T.Vector3(px + side * 0.143, y + 0.691 + 0.11 * Math.sin(i), pz + 0.094), 0.012, twig);
  }
  for (let i = 0; i < 6; i++) {
    const log = cyl(g, 0.116, 1.13, x + 2.62 + i * 0.146, y + 0.27 + i * 0.069, z + 3.66, m.wood, 8);
    log.rotation.x = Math.PI / 2;
  }
}
