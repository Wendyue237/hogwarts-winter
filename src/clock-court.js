import * as T from 'three';
import { pave, courtAxis } from './winter-paths.js';
import { woodColor } from './winter-surfaces.js';
const tau = Math.PI * 2;
const centre = [30.5, -9.5];

// Four woven astronomical devices, individual stitches and a cut swallowtail.
function pennant(color, stars) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 1024;
  const c = canvas.getContext('2d');
  c.fillStyle = color;
  c.fillRect(0, 0, 384, 1024);
  for (let j = 0; j < 1024; j += 3) {
    c.fillStyle = j % 2 ? '#ffcf9111' : '#180f1842';
    c.fillRect(0, j, 384, 1);
  }
  c.lineJoin = 'round';
  c.strokeStyle = '#cb994c';
  for (const inset of [16, 29, 39]) {
    c.lineWidth = inset === 29 ? 8 : 2;
    c.beginPath();
    c.moveTo(inset, 0);
    c.lineTo(inset, 997 - inset);
    c.lineTo(192, 862 - inset);
    c.lineTo(384 - inset, 997 - inset);
    c.lineTo(384 - inset, 0);
    c.stroke();
  }
  function star(x, y, r, n) {
    c.beginPath();
    for (let i = 0; i <= 2 * n; i++) {
      const a = (i * Math.PI) / n,
        l = (i % 2 ? 0.25 : 1) * r;
      c.lineTo(x + Math.sin(a) * l, y + Math.cos(a) * l);
    }
    c.fillStyle = '#efc576';
    c.fill();
  }
  for (const y of [129, 698]) {
    star(192, y, 44, 4);
    for (const x of [109, 275]) star(x, y, 15, 4);
  }
  c.translate(192, 409);
  c.lineWidth = 4;
  for (const r of [132, 123, 88]) {
    c.beginPath();
    c.arc(0, 0, r, 0, tau);
    c.stroke();
  }
  for (let j = 0; j < 48; j++) {
    c.rotate(tau / 48);
    c.fillStyle = '#ddb25c';
    c.fillRect(-1.5, 97, 3, j % 4 ? 9 : 19);
  }
  star(0, 0, 83, stars);
  for (let j = 0; j < 4; j++) {
    c.rotate(tau / 4);
    c.beginPath();
    c.ellipse(0, -60, 62, 114, 0, 0, tau);
    c.lineWidth = 2;
    c.stroke();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshStandardMaterial({
    map,
    roughness: 0.91,
    side: T.DoubleSide,
    emissive: 0x734a29,
    emissiveMap: map,
    emissiveIntensity: 0.44,
  });
}

export function buildClockCourt(roots, kit) {
  const { mesh, box, cyl, rod, materials: m, windowArch, oculus, entrance } = kit;
  const bell = roots.get('bell');
  const court = new T.Group();
  court.position.set(-36, 0, -3);
  roots.get('courtyard').add(court);
  const bronze = new T.MeshStandardMaterial({ color: 0xa57939, roughness: 0.46, metalness: 0.51 });
  const black = new T.MeshStandardMaterial({ color: 0x373235, metalness: 0.58, roughness: 0.47 });
  const marble = new T.MeshStandardMaterial({
    map: m.stone.map,
    bumpMap: m.stone.bumpMap,
    bumpScale: 0.071,
    color: 0x555765,
    roughness: 0.55,
  });
  const benchWood = new T.MeshStandardMaterial({ map: woodColor, color: 0x8e6543, roughness: 0.85 });
  // The lower gate is in the clock tower's own local frame.
  entrance(bell, 17, 0.76, -1.42, 4.23, 8.7);
  for (const s of [-1, 1]) {
    for (const y of [9.75, 20.2]) windowArch(bell, 1.17, 5.15, 17 + 2.2 * s, y, -1.86, 0, true);
    box(bell, 0.41, 18, 0.67, 17 + 3.15 * s, 9, -1.71, m.trim);
    box(bell, 0.97, 5.5, 0.95, 17 + 3.17 * s, 2.7, -1.42, m.stone);
    for (const h of [2.85, 5.55, 8.91, 15.16]) {
      box(bell, 0.96, 0.19, 1.1, 17 + 3.17 * s, h, -1.35, m.trim);
      box(bell, 1.01, 0.087, 1.14, 17 + 3.17 * s, h + 0.126, -1.35, m.snow);
    }
  }
  oculus(bell, 17, 12.4, -1.63, 1.22);
  for (let j = 0; j < 3; j++) {
    box(court, 7.65 + j * 0.37, 0.242, 0.53, 28, 0.47 - 0.169 * j, -25.47 + 0.49 * j, m.trim);
    box(court, 7.64 + j * 0.37, 0.06, 0.16, 28, 0.604 - 0.169 * j, -25.25 + 0.49 * j, m.snow);
  }
  box(court, 15, 0.45, 38, 30.3, -0.192, -8.2, m.trim);
  box(court, 15.1, 0.143, 38, 30.3, 0.084, -8.2, m.snow);
  pave(court, mesh, courtAxis, -24.9, 11.2, 0.185, 3.48);
  for (let x = 24; x <= 38; x += 0.82)
    for (let i = 0; i < 4; i++) box(court, 0.813, 0.213, 0.485, x, 0.237 + i * 0.21, 9.32 + i * 0.465, m.trim);
  for (const side of [-1, 1]) {
    for (const z of [5.3, -2.8, -13.5, -22.5]) {
      const x = side < 0 ? 26.05 : 35.37;
      box(court, 0.82, 0.21, 0.82, x, 0.202, z, m.trim);
      box(court, 0.68, 0.53, 0.68, x, 0.483, z, m.stone);
      box(court, 0.84, 0.19, 0.84, x, 0.797, z, m.trim);
      box(court, 0.89, 0.095, 0.9, x, 0.914, z, m.snow);
    }
    for (const z of [1, -17.7]) {
      const g = new T.Group();
      g.position.set(side > 0 ? 35.72 : 25.8, 0.16, z);
      g.rotation.y = (-side * Math.PI) / 2;
      court.add(g);
      for (const x of [-1.31, 1.31]) {
        box(g, 0.22, 0.53, 0.69, x, 0.27, 0, black);
        box(g, 0.14, 1.09, 0.14, x, 0.68, -0.31, black);
        for (const y of [0.51, 0.96]) mesh(g, new T.TorusGeometry(0.19, 0.037, 5, 24), bronze, x, y, 0.03, Math.PI / 2);
      }
      for (let j = 0; j < 4; j++) {
        box(g, 3.15, 0.094, 0.144, 0, 0.558, j * 0.155 - 0.219, benchWood);
        box(g, 3.13, 0.102, 0.096, 0, 0.766 + 0.133 * j, -0.306, benchWood);
      }
      box(g, 3.09, 0.062, 0.31, 0, 0.635, -0.064, m.snow);
      box(g, 3.15, 0.062, 0.133, 0, 1.256, -0.302, m.snow);
    }
  }
  // A stepped octagonal plinth with inset brass measures around its base.
  const [cx, cz] = centre;
  for (const [bottom, top, y, h, mat] of [
    [2.42, 2.42, 0.24, 0.18, m.trim],
    [2.27, 2.18, 0.39, 0.18, m.stone],
    [2.16, 2.16, 0.506, 0.058, m.snow],
    [1.51, 1.38, 0.59, 0.22, marble],
    [1.41, 1.41, 0.74, 0.095, bronze],
    [1.37, 0.92, 1, 0.46, marble],
    [0.93, 0.94, 1.26, 0.126, bronze],
    [0.94, 1.19, 1.4, 0.16, m.trim],
    [1.25, 1.25, 1.53, 0.113, marble],
    [1.27, 1.27, 1.601, 0.065, m.snow],
    [0.77, 0.49, 1.78, 0.36, bronze],
  ])
    cyl(court, bottom, h, cx, y, cz, mat, 12, top);
  for (let j = 0; j < 48; j++) {
    const a = (j * tau) / 48;
    const tick = box(
      court,
      0.041,
      0.08,
      j % 4 === 0 ? 0.38 : 0.17,
      cx + 1.76 * Math.sin(a),
      0.528,
      cz + 1.76 * Math.cos(a),
      bronze
    );
    tick.rotation.y = a;
  }
  const banners = ['#712732', '#204d48', '#2a3b66', '#815126'].map((color, i) => pennant(color, 5 + i));
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const g = new T.Group(),
        z = 6.06 - i * 9.9,
        x = side < 0 ? 24.73 : 36.73;
      g.position.set(x, 8.87 + (i % 2) * 1.3, z);
      g.rotation.y = side > 0 ? Math.PI : 0;
      court.add(g);
      const geo = new T.PlaneGeometry(1.72, 4.53, 20, 27);
      const p = geo.attributes.position;
      for (let k = 0; k < p.count; k++) {
        const u = p.getX(k),
          v = 2.265 - p.getY(k),
          f = v / 4.53;
        p.setXYZ(
          k,
          u,
          -v + Math.max(0, 1 - Math.abs(u) * 1.2) * Math.pow(f, 4) * 0.77,
          0.084 * Math.sin(u * 13 + f * 2) + f * f * (0.18 + 0.11 * Math.cos(u * 4))
        );
      }
      geo.computeVertexNormals();
      mesh(g, geo, banners[(i + (side > 0 ? 2 : 0)) % 4]);
      rod(g, new T.Vector3(-2.07, 0, 0), new T.Vector3(1.05, 0, 0), 0.057, bronze);
      rod(g, new T.Vector3(-1.96, -1.23, 0), new T.Vector3(-0.8, 0, 0), 0.064, black);
      mesh(g, new T.SphereGeometry(0.115, 12, 8), bronze, 1.035, 0, 0);
      for (const x of [-0.75, -0.35, 0, 0.35, 0.75])
        mesh(g, new T.TorusGeometry(0.089, 0.022, 5, 12), bronze, x, 0, 0, Math.PI / 2);
    }
  }
}

export function addArmillary(root) {
  const group = new T.Group();
  group.name = 'Clock court • armillary';
  group.position.set(centre[0] - 36, 3.43, centre[1] - 3);
  const gold = new T.MeshStandardMaterial({
    color: 0xdfb05a,
    metalness: 0.72,
    roughness: 0.34,
    emissive: 0xb06828,
    emissiveIntensity: 0.32,
  });
  const brass = new T.MeshStandardMaterial({ color: 0x997347, metalness: 0.57, roughness: 0.46 });
  const core = new T.MeshBasicMaterial({ color: new T.Color(6.4, 2.32, 0.54) });
  function part(parent, geo, material, x = 0, y = 0, z = 0) {
    const mesh = new T.Mesh(geo, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    mesh.receiveShadow = true;
    mesh.userData.originalEmissive = material.emissive?.clone();
    mesh.userData.originalIntensity = material.emissiveIntensity;
    return mesh;
  }
  const rings = [];
  for (let j = 0; j < 5; j++) {
    const radius = 1.69 - 0.167 * j;
    const hoop = part(group, new T.TorusGeometry(radius, j === 0 ? 0.076 : 0.037, 8, 120), j === 0 ? brass : gold);
    hoop.rotation.set(0.25 + j * 0.555, 0.37 * j, 0.91 * j);
    if (j === 0) hoop.rotation.set(0, 0, 0.34);
    if (j === 1 || j === 3) {
      part(hoop, new T.TorusGeometry(radius - 0.092, 0.017, 6, 90), gold);
      const moon = part(hoop, new T.SphereGeometry(0.139, 20, 16), j === 1 ? gold : core, 0, radius);
      moon.scale.setScalar(0.87);
      part(hoop, new T.SphereGeometry(0.084, 14, 8), core, 0, -radius);
    }
    rings.push(hoop);
  }
  part(rings[0], new T.CylinderGeometry(0.042, 0.042, 3.95, 8), gold);
  for (const side of [-1, 1]) part(rings[0], new T.SphereGeometry(0.107, 10, 8), gold, 0, side * 1.91);
  const sun = part(group, new T.SphereGeometry(0.369, 40, 28), core);
  part(group, new T.TorusGeometry(0.54, 0.018, 8, 64), gold);
  root.add(group);
  return (t) => {
    for (let i = 1; i < rings.length; i++) rings[i].rotation.y = 0.37 * i + t * 0.17 * (i % 2 ? 1 : -1);
    sun.scale.setScalar(0.98 + 0.035 * Math.sin(t * 1.67));
  };
}
