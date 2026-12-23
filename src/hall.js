import { lancet } from './leaded-glass.js';
import { addRug } from './woven-textiles.js';
import * as T from 'three';
import { batchStatic } from './static-meshes.js';
import { wallColor, wallHeight, woodColor } from './winter-surfaces.js';
import { createHallRegister } from './hall-register.js';
import { createHallFestivities } from './hall-festivities.js';
import { tableCenters, moveWithCollision, canWalk } from './hall-navigation.js';

const TAU = Math.PI * 2;
let seed = 417;
function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
}
function pointedShape(w, h) {
  const s = new T.Shape();
  s.moveTo(-w / 2, 0);
  s.lineTo(-w / 2, h * 0.73);
  s.quadraticCurveTo(-w * 0.48, h * 0.88, 0, h);
  s.quadraticCurveTo(w * 0.48, h * 0.88, w / 2, h * 0.73);
  s.lineTo(w / 2, 0);
  s.closePath();
  return s;
}
function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d'),
    g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, '#fff7dc');
  g.addColorStop(0.13, '#ffcc77b0');
  g.addColorStop(0.4, '#ffac4225');
  g.addColorStop(1, '#ffad4300');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}

export function createGreatHall(renderer, canvas, onExit, interiors) {
  const scene = new T.Scene();
  scene.background = new T.Color('#101521');
  scene.fog = new T.FogExp2('#171719', 0.005);
  const camera = new T.PerspectiveCamera(64, innerWidth / innerHeight, 0.08, 160);
  const mat = {
    stone: new T.MeshStandardMaterial({
      map: wallColor,
      bumpMap: wallHeight,
      bumpScale: 0.13,
      roughness: 0.91,
      color: 0xc1ad94,
    }),
    floor: new T.MeshStandardMaterial({
      map: wallColor,
      bumpMap: wallHeight,
      bumpScale: 0.045,
      roughness: 0.74,
      color: 0xa9a094,
    }),
    wood: new T.MeshStandardMaterial({
      map: woodColor,
      bumpMap: woodColor,
      bumpScale: 0.025,
      roughness: 0.42,
      color: 0x906447,
    }),
    trim: new T.MeshStandardMaterial({ color: 0x827361, roughness: 0.78 }),
    gold: new T.MeshStandardMaterial({ color: 0xb6944f, metalness: 0.75, roughness: 0.28 }),
    pewter: new T.MeshStandardMaterial({ color: 0x8f928e, metalness: 0.8, roughness: 0.3 }),
    wax: new T.MeshStandardMaterial({ color: 0xe8c690, roughness: 0.8 }),
    flame: new T.MeshBasicMaterial({ color: new T.Color(2.5, 1.55, 0.55), toneMapped: false }),
    pumpkinGlow: new T.MeshBasicMaterial({ color: new T.Color(1.8, 0.75, 0.2), toneMapped: false }),
    pumpkin: new T.MeshStandardMaterial({ color: 0xac4718, roughness: 0.63 }),
    stem: new T.MeshStandardMaterial({ color: 0x51482b, roughness: 0.95 }),
    food: new T.MeshStandardMaterial({ color: 0x763b20, roughness: 0.52 }),
    fruit: new T.MeshStandardMaterial({ color: 0xbb3925, roughness: 0.31 }),
    bread: new T.MeshStandardMaterial({ color: 0xc58142, roughness: 0.75 }),
    olive: new T.MeshStandardMaterial({ color: 0x73934a, roughness: 0.58 }),
    patina: new T.MeshStandardMaterial({ color: 0x3e3432, roughness: 0.62, metalness: 0.4 }),
    red: new T.MeshStandardMaterial({ color: 0x672523, roughness: 0.97 }),
    green: new T.MeshStandardMaterial({ color: 0x234d40, roughness: 0.97 }),
    blue: new T.MeshStandardMaterial({ color: 0x243c65, roughness: 0.97 }),
    yellow: new T.MeshStandardMaterial({ color: 0x9b7732, roughness: 0.97 }),
  };
  seed = 417;
  const architecture = new T.Group();
  scene.add(architecture);
  const objects = [],
    candles = [],
    pumpkins = [],
    lightSources = [];
  function mesh(g, geo, material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  }
  function box(g, w, h, d, x, y, z, material = mat.stone) {
    const geo = new T.BoxGeometry(w, h, d);
    if (material.map) {
      const { uv, position, normal } = geo.attributes;
      const floor = material === mat.floor,
        wood = material === mat.wood;
      for (let i = 0; i < uv.count; i++) {
        const horizontal = Math.abs(normal.getY(i)) > 0.5;
        const end = Math.abs(normal.getX(i)) > 0.5;
        const px = position.getX(i) + x,
          py = position.getY(i) + y,
          pz = position.getZ(i) + z;
        let u = end ? pz : px,
          v = horizontal ? pz : py;
        if (wood) {
          // The sawn grain follows each long tabletop, bench and horizontal rail.
          const alongWidth = w >= d && w > h;
          const alongDepth = d > w && d > h;
          if (horizontal && alongWidth) {
            u = pz;
            v = px;
          }
          if (!horizontal && ((end && alongDepth) || (!end && alongWidth))) {
            u = py;
            v = end ? pz : px;
          }
        }
        uv.setXY(i, u / (floor ? 11 : wood ? 1.6 : 6.5), v / (floor ? 13 : wood ? 3.8 : 6.5));
      }
    }
    return mesh(g, geo, material, x, y, z);
  }
  function cylinder(g, r, h, x, y, z, material = mat.trim, top = r) {
    return mesh(g, new T.CylinderGeometry(top, r, h, 12), material, x, y, z);
  }
  function rod(g, a, b, r, material = mat.trim) {
    const delta = b.clone().sub(a),
      m = cylinder(g, r, delta.length(), 0, 0, 0, material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
  }
  function arch(g, w, h, x, y, z, rotate = 0, r = 0.16, material = mat.trim) {
    const group = new T.Group();
    group.position.set(x, y, z);
    group.rotation.y = rotate;
    g.add(group);
    const pts = pointedShape(w, h).getPoints(24);
    for (let i = 0; i < pts.length - 2; i++)
      rod(group, new T.Vector3(pts[i].x, pts[i].y, 0), new T.Vector3(pts[i + 1].x, pts[i + 1].y, 0), r, material);
  }
  function register(g, title, description) {
    g.userData = { title, description };
    objects.push(g);
    scene.add(g);
    return g;
  }
  const batch = (group) => batchStatic(group, mesh);

  box(architecture, 38, 0.5, 66, 0, -0.3, -13, mat.floor);
  for (let side of [-1, 1]) {
    box(architecture, 1.2, 28, 66, side * 18.6, 14, -13);
    box(architecture, 0.5, 3.4, 66, side * 17.85, 1.7, -13, mat.wood);
    box(architecture, 0.8, 0.28, 66, side * 17.65, 3.5, -13, mat.wood);
    for (let z = -40; z <= 16; z += 8) {
      box(architecture, 1.4, 25, 1.5, side * 16.9, 12.5, z);
      for (let y of [0.5, 6, 15, 24]) box(architecture, 2, 0.55, 2, side * 16.9, y, z, mat.trim);
      cylinder(architecture, 0.28, 23, side * 16.05, 11.5, z);
      arch(architecture, 6.5, 13, side * 17.75, 5, z + 4, (side * Math.PI) / 2, 0.22);
      box(architecture, 2.2, 0.7, 5, side * 16.7, 19, z + 4, mat.wood);
    }
  }
  box(architecture, 38, 5, 1, 0, 2.5, -45);
  box(architecture, 8, 29, 1, -15, 14.5, -45);
  box(architecture, 8, 29, 1, 15, 14.5, -45);
  box(architecture, 38, 7, 1, 0, 31.5, -45);
  box(architecture, 38, 28, 1, 0, 14, 20);
  box(architecture, 6, 9, 0.2, 0, 4.5, 19.45, mat.wood);
  arch(architecture, 6, 10, 0, 0, 19.25, 0, 0.3);
  for (let x of [-0.8, 0.8]) {
    mesh(architecture, new T.TorusGeometry(0.18, 0.055, 6, 18), mat.gold, x, 3.2, 19.1);
  }
  // The vaulted enchanted ceiling is a real roof, with stone ribs and stars overhead.
  const roofShape = new T.Shape();
  roofShape.moveTo(-19, 25);
  roofShape.quadraticCurveTo(-14, 34, 0, 37);
  roofShape.quadraticCurveTo(14, 34, 19, 25);
  const roofPoints = roofShape.getPoints(48),
    vertices = [],
    indices = [];
  for (const p of roofPoints) vertices.push(p.x, p.y, -46, p.x, p.y, 21);
  for (let i = 0; i < roofPoints.length - 1; i++)
    indices.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  const rg = new T.BufferGeometry();
  rg.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  rg.setIndex(indices);
  rg.computeVertexNormals();
  const roofMaterial = new T.MeshStandardMaterial({
    color: 0x102137,
    emissive: 0x142c45,
    emissiveIntensity: 0.3,
    roughness: 1,
    side: T.DoubleSide,
  });
  mesh(architecture, rg, roofMaterial);
  for (let z = -40; z <= 16; z += 8) {
    for (let i = 1; i < roofPoints.length; i++)
      rod(
        architecture,
        new T.Vector3(roofPoints[i - 1].x, roofPoints[i - 1].y - 0.1, z),
        new T.Vector3(roofPoints[i].x, roofPoints[i].y - 0.1, z),
        0.22
      );
  }
  const starPositions = [];
  for (let i = 0; i < 700; i++) starPositions.push((random() - 0.5) * 27, 32.5 + random() * 2, random() * 63 - 44);
  const sg = new T.BufferGeometry();
  sg.setAttribute('position', new T.Float32BufferAttribute(starPositions, 3));
  scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xadcae8, size: 0.045, transparent: true, opacity: 0.7 })));
  // Tall independently selectable stained glass, held by three layers of tracery.
  const windows = register(
    new T.Group(),
    '彩绘高窗',
    '冷蓝、青绿与金色玻璃组成尖拱高窗。细密的铅条嵌出一层层星芒，月光在玻璃上开出金色的花。'
  );
  const glass = [0, 1, 2].map((i) => lancet(3.75, 24 - i * 1.512, i));
  glass.push(lancet(3.2, 9, 3));
  function glassPane(g, w, h, x, y, z, rot, material) {
    const frame = new T.Group();
    frame.position.set(x, y, z);
    frame.rotation.y = rot;
    g.add(frame);
    const geo = new T.ShapeGeometry(pointedShape(w, h), 20),
      p = geo.attributes.position,
      uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h);
    mesh(frame, geo, material);
    arch(frame, w + 0.22, h + 0.2, 0, 0, 0.1, 0, 0.14);
    arch(frame, w - 0.05, h, 0, 0, 0.127, 0, 0.045, mat.gold);
    box(frame, w + 0.55, 0.28, 0.6, 0, 0.04, 0.13, mat.trim);
    box(frame, w + 0.25, 0.095, 0.62, 0, 0.21, 0.18, mat.patina);
    for (const side of [-1, 1]) {
      const px = side * w * 0.395;
      cylinder(frame, 0.065, h * 0.73, px, h * 0.365, 0.2, mat.patina);
      for (const t of [0.025, 0.4, 0.72]) cylinder(frame, 0.115, 0.18, px, h * t, 0.2, mat.gold);
    }
  }
  box(architecture, 22.6, 25, 0.35, 0, 16.2, -44.88, mat.stone);
  for (let i = -2; i <= 2; i++) {
    const x = 4.2 * i,
      h = 24 - Math.abs(x) * 0.36;
    glassPane(windows, 3.75, h, x, 4.5, -44.35, 0, glass[Math.abs(i)]);
    for (const y of [5, 13, 21]) box(windows, 4.1, 0.11, 0.235, x, y, -44.05, mat.patina);
  }
  for (let i = -2.5; i <= 2.5; i++) {
    const x = 4.2 * i,
      h = 22 - Math.abs(i) * 1.42;
    cylinder(architecture, 0.234, h, x, 3.4 + h / 2, -43.98);
    for (const y of [3.85, 4.5, 12.94, 20.99, h + 3.45]) {
      cylinder(architecture, 0.39, 0.3, x, y, -43.98, mat.trim, 0.34);
      cylinder(architecture, 0.32, 0.092, x, y + 0.18, -43.98, mat.gold);
    }
    cylinder(architecture, 0.27, 2.5, x, h + 4.85, -43.98, mat.trim, 0.025);
  }
  for (const side of [-1, 1])
    for (let z = -36; z < 18; z += 8) {
      glassPane(architecture, 3.2, 9, side * 17.85, 8, z, (-side * Math.PI) / 2, glass[3]);
      for (const dz of [-2.64, 2.64]) {
        const x = side * 17.42;
        cylinder(architecture, 0.17, 13, x, 11.53, z + dz);
        for (const y of [5.2, 7.87, 17.6]) cylinder(architecture, 0.35, 0.4, x, y, z + dz, mat.trim, 0.265);
      }
    }
  batch(windows);
  // Tiered staff dais at the far end.
  for (let i = 0; i < 3; i++) box(architecture, 32, 0.28, 8 - i * 1.1, 0, 0.14 + i * 0.28, -40 - i * 0.55, mat.floor);
  box(architecture, 26, 0.25, 2, 0, 2.25, -41.5, mat.wood);
  for (let x = -12; x <= 12; x += 3) {
    box(architecture, 0.2, 1.5, 1.3, x, 1.45, -41.5, mat.wood);
    box(architecture, 1.2, 2.4, 0.24, x, 2, -43, mat.wood);
  }
  // House banners and end-of-table runners have real cloth-shaped surfaces and trims.
  const houseColors = [mat.green, mat.red, mat.yellow, mat.blue];
  for (let i = 0; i < 4; i++) {
    const side = i < 2 ? -1 : 1,
      z = i % 2 === 0 ? -27 : -11,
      g = new T.Group();
    g.position.set(side * 16, 11, z);
    g.rotation.y = (-side * Math.PI) / 2;
    box(g, 2.15, 7.7, 0.08, 0, 0, 0, houseColors[i]);
    for (let x of [-1, 1]) box(g, 0.055, 7.5, 0.1, x, 0, 0.06, mat.gold);
    const crest = mesh(g, new T.CircleGeometry(0.7, 5), mat.gold, 0, 0.6, 0.06);
    crest.scale.y = 1.3;
    box(g, 2.9, 0.09, 0.15, 0, 4.05, 0, mat.gold);
    architecture.add(g);
  }
  function goblet(g, x, y, z) {
    cylinder(g, 0.15, 0.04, x, y, z, mat.gold);
    cylinder(g, 0.025, 0.25, x, y + 0.13, z, mat.gold);
    cylinder(g, 0.1, 0.22, x, y + 0.36, z, mat.gold, 0.16);
    cylinder(g, 0.135, 0.008, x, y + 0.476, z, mat.wood);
  }
  function plate(g, x, y, z) {
    cylinder(g, 0.3, 0.035, x, y, z, mat.pewter);
    const tor = mesh(g, new T.TorusGeometry(0.285, 0.021, 5, 20), mat.gold, x, y + 0.024, z);
    tor.rotation.x = Math.PI / 2;
  }
  tableCenters.forEach((x, ti) => {
    const g = register(
      new T.Group(),
      ['斯莱特林长桌', '格兰芬多长桌', '赫奇帕奇长桌', '拉文克劳长桌'][ti],
      '厚重的深色木桌延伸向礼堂尽头。金属高脚杯、餐盘、果盘与烤肉摆满桌面，两侧长凳留出可穿行的过道。'
    );
    box(g, 2.65, 0.2, 36, x, 1.65, -11.5, mat.wood);
    for (let z = -28.6; z < 6.25; z += 4.93) {
      for (let side of [-1, 1]) {
        const post = x + side * 1.05,
          leg = x + side * 1.95;
        box(g, 0.24, 1.6, 0.29, post, 0.75, z, mat.wood);
        box(g, 0.17, 0.85, 0.23, leg, 0.38, z, mat.wood);
        for (const y of [0.07, 1.44]) box(g, 0.34, 0.19, 0.4, post, y, z, mat.wood);
        box(g, 0.29, 0.12, 0.34, leg, 0.02, z, mat.wood);
        box(g, 0.26, 0.054, 0.32, post, 1.31, z, mat.gold);
        if (z < -28) box(g, 0.13, 0.16, 35.8, x + side * 1.14, 1.48, -11.5, mat.wood);
      }
      box(g, 2.25, 0.12, 0.18, x, 0.3, z, mat.wood);
    }
    for (let side of [-1, 1]) box(g, 0.57, 0.15, 36, x + side * 1.95, 0.84, -11.5, mat.wood);
    box(g, 0.85, 0.025, 36.1, x, 1.77, -11.5, houseColors[ti]);
    box(g, 0.85, 1.3, 0.05, x, 1.12, 6.58, houseColors[ti]);
    for (let sx of [-0.39, 0.39]) {
      box(g, 0.03, 0.035, 36, x + sx, 1.79, -11.5, mat.gold);
      box(g, 0.03, 1.3, 0.08, x + sx, 1.12, 6.6, mat.gold);
    }
    mesh(g, new T.CircleGeometry(0.24, 5), mat.gold, x, 1.05, 6.63);
    function fruit(rx, ry, rz, size, material, stretch = [1, 1, 1]) {
      const item = mesh(g, new T.SphereGeometry(size, 10, 7), material, x + rx, ry, rz);
      item.scale.set(...stretch);
      return item;
    }
    for (let seat = 0; seat < 17; seat++) {
      const z = -28.5 + seat * 2.1;
      for (const side of [-1, 1]) {
        plate(g, x + side * 0.9, 1.77, z);
        goblet(g, x + side * 0.72, 1.8, z - 0.56);
        box(g, 0.032, 0.027, 0.43, x + side * 1.25, 1.8, z, mat.pewter);
        box(g, 0.27, 0.028, 0.115, x + side * 0.92, 1.815, z + 0.37, houseColors[ti]);
      }
      const course = (seat + ti) % 4;
      plate(g, x, 1.81, z);
      if (course === 0) {
        fruit(0, 2.035, z, 0.335, mat.food, [0.88, 0.65, 1.23]);
        for (const side of [-1, 1]) {
          fruit(0.23 * side, 1.99, z + 0.04, 0.143, mat.food, [0.86, 0.79, 1.72]).rotation.y = side * 0.23;
          fruit(0.277 * side, 2.04, z + 0.32, 0.071, mat.bread, [0.73, 0.75, 1.5]);
        }
      } else if (course === 1) {
        for (let i = 0; i < 3; i++) {
          const bread = fruit(0.038 * Math.sin(i * 8), 1.96, z + (i - 1) * 0.18, 0.14, mat.bread, [1.75, 0.85, 0.86]);
          bread.rotation.y = 0.18;
        }
      } else if (course === 2) {
        cylinder(g, 0.19, 0.136, x, 1.934, z, mat.gold, 0.34);
        for (let i = 0; i < 12; i++) {
          const a = i * 2.51,
            off = i < 7 ? 0.245 : i < 11 ? 0.14 : 0;
          fruit(
            Math.sin(a) * off,
            2.01 + (i < 7 ? 0 : i < 11 ? 0.15 : 0.28),
            z + Math.cos(a) * off,
            0.109,
            [mat.fruit, mat.olive, mat.bread][i % 3]
          );
        }
      } else {
        cylinder(g, 0.152, 0.43, x, 2.07, z, mat.gold, 0.065);
        for (const [r, y] of [
          [0.16, 1.87],
          [0.105, 2.22],
          [0.22, 2.31],
        ])
          cylinder(g, r, 0.056, x, y, z, mat.gold);
        cylinder(g, 0.076, 0.42, x, 2.53, z, mat.wax);
        fruit(0, 2.827, z, 0.054, mat.flame, [0.76, 2, 0.76]);
      }
    }
    batch(g);
  });
  // Individually bobbing pumpkins, lobed bodies and luminous carved faces.
  function pumpkin(x, y, z, scale = 1) {
    const g = new T.Group();
    const body = new T.SphereGeometry(0.72, 36, 24),
      p = body.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const a = Math.atan2(p.getZ(i), p.getX(i)),
        r = 1 + 0.085 * Math.cos(a * 10);
      p.setXYZ(i, p.getX(i) * r, p.getY(i) * 0.82, p.getZ(i) * r);
    }
    body.computeVertexNormals();
    mesh(g, body, mat.pumpkin);
    cylinder(g, 0.1, 0.26, 0.02, 0.66, 0, mat.stem, 0.06);
    for (let side of [-1, 1]) {
      const eye = new T.Shape();
      eye.moveTo(side * 0.25 - 0.13, 0.1);
      eye.lineTo(side * 0.25, 0.31);
      eye.lineTo(side * 0.25 + 0.13, 0.09);
      eye.closePath();
      mesh(g, new T.ShapeGeometry(eye), mat.pumpkinGlow, 0, 0, 0.65);
    }
    const mouth = new T.Shape();
    mouth.moveTo(-0.45, -0.14);
    mouth.lineTo(-0.28, -0.2);
    mouth.lineTo(-0.15, -0.15);
    mouth.lineTo(0, -0.24);
    mouth.lineTo(0.15, -0.15);
    mouth.lineTo(0.28, -0.2);
    mouth.lineTo(0.45, -0.14);
    mouth.lineTo(0.28, -0.4);
    mouth.lineTo(0, -0.48);
    mouth.lineTo(-0.28, -0.4);
    mouth.closePath();
    mesh(g, new T.ShapeGeometry(mouth), mat.pumpkinGlow, 0, 0, 0.64);
    register(
      g,
      '悬浮南瓜灯',
      '南瓜灯被悬浮魔法托在半空。雕刻的笑脸透出暖光，灯身缓慢起伏，与漫天烛火一起构成万圣节礼堂的气氛。'
    );
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    pumpkins.push({ group: g, y, phase: random() * TAU });
  }
  for (let i = 0; i < 15; i++)
    pumpkin((random() - 0.5) * 29, 7 + random() * 14, random() * 48 - 37, 0.6 + random() * 1.05);
  // Hundreds of suspended candles share instanced geometry; only a few lights illuminate the hall.
  const count = 360,
    wax = new T.InstancedMesh(new T.CylinderGeometry(0.055, 0.072, 1, 8), mat.wax, count),
    flames = new T.InstancedMesh(new T.SphereGeometry(0.075, 8, 8), mat.flame, count),
    dummy = new T.Object3D();
  const candleGroup = register(
    new T.Group(),
    '悬浮烛群',
    '数百支蜡烛悬浮在宴席上方，火焰轻轻摇曳。你可以抬头看向烛群背后的魔法星空。'
  );
  candleGroup.add(wax, flames);
  const glowMat = new T.SpriteMaterial({
    map: glowTexture(),
    color: 0xffcf80,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    opacity: 0.5,
  });
  for (let i = 0; i < count; i++) {
    const x = (random() - 0.5) * 32,
      y = 8 + random() * 19,
      z = random() * 59 - 42,
      h = 0.55 + random() * 0.75;
    candles.push({ x, y, z, h, phase: random() * TAU });
    dummy.position.set(x, y, z);
    dummy.scale.set(1, h, 1);
    dummy.updateMatrix();
    wax.setMatrixAt(i, dummy.matrix);
    if (i % 3 === 0) {
      const sprite = new T.Sprite(glowMat);
      sprite.position.set(x, y + h * 0.5 + 0.1, z);
      sprite.scale.set(1.5, 1.5, 1.5);
      candleGroup.add(sprite);
    }
  }
  wax.castShadow = false;
  const ambient = new T.HemisphereLight(0x8394b6, 0x50301c, 0.85);
  scene.add(ambient);
  const moon = new T.DirectionalLight(0x93bdf3, 1.4);
  moon.position.set(0, 23, -42);
  moon.target.position.set(0, 0, 5);
  scene.add(moon, moon.target);
  for (let z of [-32, -13, 6]) {
    const light = new T.PointLight(0xffb770, 153, 40, 1.6);
    light.position.set(0, 9, z);
    scene.add(light);
    lightSources.push(light);
  }
  for (let side of [-1, 1])
    for (let z of [-32, -16, 0, 15]) {
      const g = new T.Group();
      cylinder(g, 0.5, 0.55, side * 15.8, 4.8, z, mat.gold, 0.72);
      rod(g, new T.Vector3(side * 17, 3.5, z), new T.Vector3(side * 15.8, 4.5, z), 0.1, mat.gold);
      for (let i = 0; i < 5; i++) {
        const f = mesh(
          g,
          new T.SphereGeometry(0.12, 8, 8),
          mat.flame,
          side * 15.8 + (random() - 0.5) * 0.6,
          5.25 + random() * 0.25,
          z + (random() - 0.5) * 0.5
        );
        f.scale.y = 3;
      }
      architecture.add(g);
      const light = new T.PointLight(0xffa34c, 86, 15, 1.5);
      light.position.set(side * 15.5, 5.5, z);
      scene.add(light);
      lightSources.push(light);
    }
  for (const side of [-1, 1])
    for (let z = -42; z < 19; z += 2) {
      box(architecture, 0.12, 2.8, 0.1, side * 17.55, 1.6, z, mat.trim);
    }
  batch(architecture);
  const aisle = addRug(scene, 'hall', 0, -8.5, 4.43, 53.1, { repeats: 12, height: -0.027 });
  const festivities = createHallFestivities(scene, register);
  const windowLight = new T.SpotLight(0xbdd4ff, 700, 100, 0.65, 0.65, 1.4);
  windowLight.position.set(0, 24, -43);
  windowLight.target.position.set(0, 0, -5);
  windowLight.castShadow = true;
  windowLight.shadow.mapSize.set(1536, 1536);
  windowLight.shadow.bias = -0.0003;
  scene.add(windowLight, windowLight.target);
  lightSources.forEach((light) => (light.userData.baseIntensity = light.intensity));
  const dustGeo = new T.BufferGeometry(),
    dustPos = [];
  for (let i = 0; i < 450; i++) dustPos.push((random() - 0.5) * 34, random() * 23 + 2, random() * 60 - 43);
  dustGeo.setAttribute('position', new T.Float32BufferAttribute(dustPos, 3));
  const dust = new T.Points(
    dustGeo,
    new T.PointsMaterial({ color: 0xdcb98a, size: 0.025, transparent: true, opacity: 0.4 })
  );
  scene.add(dust);
  interiors.prepare(scene, 'hall');
  const registerBook = createHallRegister(scene, camera);
  objects.push(registerBook.root);
  let theme = 'christmas';
  let active = false,
    yaw = 0,
    pitch = 0.1,
    dragging = null,
    keys = new Set(),
    elapsed = 0,
    arrival = -1;
  const blocked = () =>
    document.body.classList.contains('in-passage') || Boolean(document.querySelector('dialog[open]'));
  const raycaster = new T.Raycaster(),
    pointer = new T.Vector2();
  function orient() {
    camera.rotation.order = 'YXZ';
    camera.rotation.set(pitch, yaw, 0);
  }
  function reset() {
    arrival = -1;
    keys.clear();
    camera.position.set(0, 2.8, 16.8);
    yaw = 0;
    pitch = 0.105;
    orient();
    document.querySelector('#hall-object-info').hidden = true;
  }
  function activate() {
    setTheme(theme);
    active = true;
    keys.clear();
    reset();
    arrival = matchMedia('(prefers-reduced-motion: reduce)').matches ? -1 : 0;
    resize();
  }
  function deactivate() {
    registerBook.hide();
    active = false;
    keys.clear();
    dragging = null;
  }
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.fov = 63 + Math.max(0, 1 - camera.aspect) * 32;
    camera.updateProjectionMatrix();
  }
  canvas.addEventListener('pointerdown', (e) => {
    if (!active || blocked()) return;
    dragging = { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!active || !dragging || blocked()) return;
    const dx = e.clientX - dragging.x,
      dy = e.clientY - dragging.y;
    yaw -= dx * 0.003;
    pitch = T.MathUtils.clamp(pitch - dy * 0.003, -1.1, 1.2);
    dragging.x = e.clientX;
    dragging.y = e.clientY;
    dragging.moved ||= Math.hypot(e.clientX - dragging.ox, e.clientY - dragging.oy) > 5;
    orient();
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!active || !dragging || blocked()) return;
    if (!dragging.moved) pick(e);
    dragging = null;
  });
  canvas.addEventListener('pointercancel', () => {
    dragging = null;
    keys.clear();
  });
  function pick(e) {
    if (document.body.classList.contains('hidden-hud')) return;
    pointer.set((e.clientX / innerWidth) * 2 - 1, (-e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(
      objects.filter((g) => g.visible),
      true
    )[0];
    if (!hit) {
      document.querySelector('#hall-object-info').hidden = true;
      return;
    }
    let root = hit.object;
    while (root.parent !== scene) root = root.parent;
    if (root === registerBook.root) {
      document.querySelector('#hall-object-info').hidden = true;
      registerBook.open();
      return;
    }
    document.querySelector('#hall-object-title').textContent = root.userData.title;
    document.querySelector('#hall-object-description').textContent = root.userData.description;
    document.querySelector('#hall-object-info').hidden = false;
  }
  const movementKeys = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  window.addEventListener('keydown', (e) => {
    if (!active || blocked() || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (movementKeys.includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  window.addEventListener('blur', () => {
    keys.clear();
    dragging = null;
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) keys.clear();
  });
  document.querySelectorAll('[data-walk]').forEach((button) => {
    const key = button.dataset.walk;
    let pressStarted = 0;
    button.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      pressStarted = performance.now();
      keys.add(key);
      button.setPointerCapture(e.pointerId);
    });
    button.addEventListener('pointerup', () => {
      if (active && !blocked() && performance.now() - pressStarted < 200) {
        const forward = key === 'KeyW' ? 1 : key === 'KeyS' ? -1 : 0,
          side = key === 'KeyD' ? 1 : key === 'KeyA' ? -1 : 0;
        const next = moveWithCollision(
          camera.position,
          (-Math.sin(yaw) * forward + Math.cos(yaw) * side) * 0.9,
          (-Math.cos(yaw) * forward - Math.sin(yaw) * side) * 0.9,
          theme
        );
        camera.position.x = next.x;
        camera.position.z = next.z;
      }
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
      button.addEventListener(event, () => keys.delete(key));
    button.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        keys.add(key);
      }
    });
    button.addEventListener('keyup', () => keys.delete(key));
    button.addEventListener('blur', () => keys.delete(key));
  });
  document.querySelector('#hall-reset').onclick = reset;
  document.querySelector('#hall-exit').onclick = onExit;
  document.querySelector('#hall-info-close').onclick = () => {
    document.querySelector('#hall-object-info').hidden = true;
  };
  document.querySelector('#hall-look-up').onclick = () => {
    pitch = pitch > 0.5 ? 0.105 : 0.95;
    orient();
  };
  function update(dt, animate) {
    if (blocked()) keys.clear();
    if (arrival >= 0) {
      arrival = Math.min(arrival + dt / 0.65, 1);
      camera.position.z = 16.8 + 1.2 * (1 - arrival) ** 3;
      if (arrival === 1) arrival = -1;
    }
    if (animate) {
      elapsed += dt;
      festivities.update(elapsed);
    }

    const forward =
        (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0),
      strafe =
        (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0),
      norm = Math.hypot(forward, strafe) || 1;
    const dx = ((-Math.sin(yaw) * forward + Math.cos(yaw) * strafe) * dt * 4.5) / norm,
      dz = ((-Math.cos(yaw) * forward - Math.sin(yaw) * strafe) * dt * 4.5) / norm;
    if (!blocked()) {
      const next = moveWithCollision(camera.position, dx, dz, theme);
      camera.position.x = next.x;
      camera.position.z = next.z;
    }
    for (let i = 0; i < count; i++) {
      const c = candles[i],
        bob = Math.sin(elapsed * 0.65 + c.phase) * 0.055;
      dummy.position.set(c.x, c.y + c.h * 0.5 + 0.15 + bob, c.z);
      dummy.scale.set(
        0.72 + Math.sin(elapsed * 5 + c.phase) * 0.13,
        2.6 + Math.sin(elapsed * 7 + c.phase) * 0.45,
        0.72
      );
      dummy.updateMatrix();
      flames.setMatrixAt(i, dummy.matrix);
    }
    flames.instanceMatrix.needsUpdate = true;
    for (const p of pumpkins) {
      p.group.position.y = p.y + Math.sin(elapsed * 0.5 + p.phase) * 0.24;
      p.group.rotation.y = Math.sin(elapsed * 0.13 + p.phase) * 0.2;
    }
    lightSources.forEach((l, i) => (l.intensity = l.userData.baseIntensity * (1 + 0.025 * Math.sin(elapsed * 4 + i))));
    dust.rotation.y = Math.sin(elapsed * 0.015) * 0.006;
  }
  function render(dt, animate) {
    update(dt, animate);
    registerBook.update(blocked());
    renderer.toneMappingExposure = theme === 'christmas' ? 1.02 : 0.96;
    return interiors.draw(scene, camera, theme === 'christmas' ? 0.77 : 1);
  }
  function setTheme(value) {
    theme = value;
    aisle.material.color.set(theme === 'halloween' ? 0xf1ba8d : theme === 'classic' ? 0xc4b5c0 : 0xfff2e9);
    if (!canWalk(camera.position.x, camera.position.z, theme)) {
      const { x, z } = camera.position;
      for (let i = 1; i <= 175; i++) {
        const escape = [
          [0, 1],
          [0, -1],
          [-1, 0],
          [1, 0],
        ]
          .map(([a, b]) => [x + a * i * 0.1, z + b * i * 0.1])
          .find(([a, b]) => canWalk(a, b, theme));
        if (escape) {
          camera.position.x = escape[0];
          camera.position.z = escape[1];
          break;
        }
      }
    }
    festivities.setTheme(theme);
    pumpkins.forEach((p) => (p.group.visible = theme === 'halloween'));
    document.querySelector('#hall-object-info').hidden = true;
    windowLight.intensity = theme === 'christmas' ? 490 : 190;
    moon.color.set(theme === 'christmas' ? 0xffe5b1 : 0x93bdf3);
    moon.intensity = theme === 'christmas' ? 1.22 : 0.58;
    ambient.intensity = theme === 'christmas' ? 0.65 : 0.45;
    for (const pane of glass) {
      pane.color.set(theme === 'christmas' ? 0xdbdeff : 0xa5c2de);
      pane.emissive.set(theme === 'halloween' ? 0xd69bd0 : 0xd5ebff);
      pane.emissiveIntensity = theme === 'christmas' ? 1.75 : 1.22;
    }
    roofMaterial.color.set(theme === 'christmas' ? 0x555462 : 0x102137);
    document.querySelector('.hall-heading h2 span').textContent = {
      classic: '烛光下的学院宴会',
      christmas: '圣诞盛宴',
      halloween: '万圣夜的盛宴',
    }[theme];
    document
      .querySelectorAll('[data-hall-theme]')
      .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.hallTheme === theme)));
  }
  document.querySelectorAll('[data-hall-theme]').forEach((b) => (b.onclick = () => setTheme(b.dataset.hallTheme)));
  reset();
  setTheme('christmas');
  return {
    position: camera.position,
    get arrived() {
      return arrival < 0;
    },
    activate,
    deactivate,
    render,
    resize,
    reset,
    setTheme,
  };
}
