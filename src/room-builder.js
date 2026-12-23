import { wallColor, wallHeight, woodColor } from './winter-surfaces.js';
import { addRug } from './woven-textiles.js';
import * as T from 'three';
import { buildEncounter } from './encounter-builder.js';
import { encounterIds } from './encounter-layout.js';
import { createLakeDepths } from './black-lake.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchStatic } from './static-meshes.js';

const TAU = Math.PI * 2;
export function buildCommonRoom(id) {
  if (encounterIds.includes(id)) return buildEncounter(id);
  let seed = 193 + id.length;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const scene = new T.Scene();
  const objects = [],
    obstacles = [],
    animations = [],
    architecture = new T.Group();
  scene.add(architecture);
  const circular = id === 'ravenclaw';
  const bounds = circular
    ? { minX: -12, maxX: 12, minZ: -12, maxZ: 12, radius: 11.8 }
    : id === 'hufflepuff'
      ? { minX: -12, maxX: 12, minZ: -10.5, maxZ: 10.5 }
      : { minX: -10, maxX: 10, minZ: -13.3, maxZ: 11.2 };
  const start = { x: 0, y: 2.15, z: circular ? 8.5 : 9.2, yaw: 0, pitch: 0.065 };
  function cloth(colorA, colorB) {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = colorA;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = colorB + '37';
    for (let i = 0; i < 512; i += 3) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();
    }
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 8;
    return t;
  }
  const stoneTexture = wallColor,
    woodTexture = woodColor;
  const colors = { gryffindor: 0x8b2925, slytherin: 0x163d31, hufflepuff: 0xc59a38, ravenclaw: 0x315684 };
  const clothTexture = cloth('#' + colors[id].toString(16).padStart(6, '0'), '#deb980');
  const mat = {
    stone: new T.MeshStandardMaterial({
      map: stoneTexture,
      color: id === 'slytherin' ? 0x718e88 : 0xf2d6b1,
      bumpMap: wallHeight,
      bumpScale: 0.124,
      roughness: 0.9,
    }),
    wood: new T.MeshStandardMaterial({
      map: woodTexture,
      color: id === 'hufflepuff' ? 0xe9b574 : 0xa47654,
      bumpMap: woodTexture,
      bumpScale: 0.048,
      roughness: 0.74,
    }),
    trim: new T.MeshStandardMaterial({
      color: id === 'hufflepuff' ? 0x9d7049 : id === 'ravenclaw' ? 0x867356 : 0x514739,
      roughness: 0.7,
    }),
    cloth: new T.MeshPhysicalMaterial({
      map: clothTexture,
      roughness: 0.8,
      sheen: 1,
      sheenColor: colors[id],
      sheenRoughness: 0.65,
    }),
    pillow: new T.MeshPhysicalMaterial({ color: 0xb99555, roughness: 0.95, sheen: 0.7, sheenColor: 0xdcc396 }),
    gold: new T.MeshStandardMaterial({
      color: id === 'ravenclaw' ? 0xa07b4b : 0xb19559,
      metalness: 0.75,
      roughness: 0.32,
    }),
    silver: new T.MeshStandardMaterial({ color: 0x9aa9a5, metalness: 0.8, roughness: 0.24 }),
    dark: new T.MeshStandardMaterial({ color: 0x100e0b, roughness: 0.9 }),
    ivory: new T.MeshStandardMaterial({ color: 0xd8cbb0, roughness: 0.85 }),
    leaf: new T.MeshStandardMaterial({ color: 0x3f7431, side: T.DoubleSide, roughness: 0.8 }),
    leafLight: new T.MeshStandardMaterial({ color: 0x799442, side: T.DoubleSide, roughness: 0.8 }),
    pot: new T.MeshStandardMaterial({ color: 0x795735, roughness: 0.8 }),
    fire: new T.MeshBasicMaterial({ color: new T.Color(4.2, 1.8, 0.39), toneMapped: false }),
    fireEdge: new T.MeshBasicMaterial({ color: new T.Color(2.5, 0.48, 0.046), toneMapped: false }),
  };
  const books = [0x5b2625, 0x273e38, 0x9f7947, 0x2b3d59, 0x5c4335, 0x554458].map(
    (color) => new T.MeshStandardMaterial({ color, roughness: 0.8 })
  );
  function mesh(g, geometry, material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geometry, material);
    m.position.set(x, y, z);
    m.castShadow = material !== mat.fire && !material.transparent;
    m.receiveShadow = true;
    g.add(m);
    return m;
  }
  function box(g, w, h, d, x, y, z, material = mat.wood, round = 0) {
    const geo = round
      ? new RoundedBoxGeometry(w, h, d, 2, Math.min(round, w / 3, h / 3, d / 3))
      : new T.BoxGeometry(w, h, d);
    if (!round && material.map) {
      const uv = geo.attributes.uv,
        p = geo.attributes.position,
        n = geo.attributes.normal;
      for (let i = 0; i < uv.count; i++)
        uv.setXY(
          i,
          (Math.abs(n.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i)) / 4,
          (Math.abs(n.getY(i)) > 0.5 ? p.getZ(i) : p.getY(i)) / 4
        );
    }
    return mesh(g, geo, material, x, y, z);
  }
  function cylinder(g, r, h, x, y, z, material = mat.wood, top = r) {
    return mesh(g, new T.CylinderGeometry(top, r, h, 24), material, x, y, z);
  }
  function ball(g, r, x, y, z, material, scale = [1, 1, 1]) {
    const m = mesh(g, new T.SphereGeometry(r, 16, 12), material, x, y, z);
    m.scale.set(...scale);
    return m;
  }
  function rod(g, a, b, r = 0.08, material = mat.trim) {
    const delta = b.clone().sub(a),
      m = cylinder(g, r, delta.length(), 0, 0, 0, material);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize());
    return m;
  }
  function tube(g, points, radius = 0.1, material = mat.trim) {
    return mesh(
      g,
      new T.TubeGeometry(new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p))), 36, radius, 7, false),
      material
    );
  }
  function ring(g, radius, x, y, z, material = mat.gold, rotation = 0) {
    const m = mesh(g, new T.TorusGeometry(radius, 0.055, 8, 72), material, x, y, z);
    m.rotation.x = rotation;
    return m;
  }
  function arch(g, w, h, x, y, z, rot = 0, thickness = 0.16) {
    const a = new T.Group();
    a.position.set(x, y, z);
    a.rotation.y = rot;
    g.add(a);
    tube(
      a,
      [
        [-w / 2, 0, 0],
        [-w / 2, h * 0.67, 0],
        [-w * 0.4, h * 0.83, 0],
        [0, h, 0],
        [w * 0.4, h * 0.83, 0],
        [w / 2, h * 0.67, 0],
        [w / 2, 0, 0],
      ],
      thickness
    );
    return a;
  }
  function register(title, description, g = new T.Group()) {
    g.userData = { title, description };
    objects.push(g);
    scene.add(g);
    return g;
  }
  function obstacle(x, z, w, d, rotation = 0) {
    const a = Math.abs(Math.cos(rotation)),
      b = Math.abs(Math.sin(rotation));
    const hw = (w * a + d * b) / 2 + 0.28,
      hd = (w * b + d * a) / 2 + 0.28;
    obstacles.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd });
  }
  const batch = (group) => batchStatic(group, mesh);
  function glow(x, y, z, color, power = 24, distance = 16) {
    const light = new T.PointLight(color, power, distance, 2);
    light.position.set(x, y, z);
    scene.add(light);
    return light;
  }
  function windowLight(position, target, color, power, angle = 0.9) {
    const light = new T.SpotLight(color, power, 60, angle, 0.65, 2);
    light.position.set(...position);
    light.target.position.set(...target);
    light.castShadow = true;
    light.shadow.mapSize.set(1024, 1024);
    light.shadow.bias = -0.0004;
    light.shadow.normalBias = 0.035;
    light.shadow.radius = 3;
    light.shadow.camera.near = 0.3;
    scene.add(light, light.target);
    return light;
  }
  const shade = new T.MeshStandardMaterial({ color: 0xfbeac6, emissive: 0xffb34c, emissiveIntensity: 0.67 });
  function lamp(g, x, y, z, tint = shade) {
    cylinder(g, 0.28, 0.09, x, y, z, mat.gold);
    cylinder(g, 0.035, 0.8, x, y + 0.4, z, mat.gold);
    cylinder(g, 0.36, 0.44, x, y + 0.98, z, tint, 0.2);
    ball(g, 0.09, x, y + 1.05, z, mat.fire);
    g.updateWorldMatrix(true, false);
    const lp = g.localToWorld(new T.Vector3(x, y + 0.95, z));
    glow(lp.x, lp.y, lp.z, 0xffc88a, 8, 7);
  }
  function floorLamp(x, y, z) {
    lamp(architecture, x, y, z);
    cylinder(architecture, 0.058, y, x, y * 0.5, z, mat.gold);
    cylinder(architecture, 0.32, 0.083, x, 0.052, z, mat.gold, 0.25);
    cylinder(architecture, 0.135, 0.31, x, 0.24, z, mat.gold, 0.058);
    for (const height of [0.42, y - 0.131]) ball(architecture, 0.084, x, height, z, mat.gold, [1, 1.21, 1]);
  }
  function chandelier(x, y, z, radius = 2) {
    const length = { gryffindor: 15.1, slytherin: 18.5, hufflepuff: 10, ravenclaw: 12.55 }[id] - y;
    cylinder(architecture, 0.055, length, x, y + length * 0.5, z, mat.gold);
    ring(architecture, radius, x, y, z, mat.gold, Math.PI / 2);
    for (let a = 0; a < TAU; a += TAU / 10) {
      const px = x + Math.sin(a) * radius,
        pz = z + Math.cos(a) * radius;
      cylinder(architecture, 0.045, 0.55, px, y + 0.27, pz, mat.ivory);
      ball(architecture, 0.065, px, y + 0.62, pz, mat.fire, [1, 2.7, 1]);
      rod(architecture, new T.Vector3(x, y + 1.1, z), new T.Vector3(px, y, pz), 0.035, mat.gold);
    }
    glow(
      x,
      y - 0.3,
      z,
      0xffd39a,
      id === 'gryffindor' ? 90 : id === 'hufflepuff' ? 55 : id === 'slytherin' ? 65 : 48,
      26
    );
  }
  function candlestick(g, x, y, z, scale = 1) {
    const holder = new T.Group();
    holder.position.set(x, y, z);
    holder.scale.setScalar(scale);
    g.add(holder);
    for (const [r, h, at, end] of [
      [0.16, 0.06, 0.03, 0.17],
      [0.13, 0.15, 0.115, 0.045],
      [0.04, 0.32, 0.31, 0.061],
      [0.071, 0.09, 0.5, 0.16],
      [0.166, 0.045, 0.56, 0.157],
    ]) {
      cylinder(holder, r, h, 0, at, 0, mat.gold, end);
    }
    cylinder(holder, 0.076, 0.46, 0, 0.81, 0, mat.ivory);
    ball(holder, 0.054, 0, 1.114, 0, mat.fire, [0.79, 2.22, 0.79]);
  }
  function sconce(x, y, z, angle = 0) {
    const g = new T.Group();
    architecture.add(g);
    g.position.set(x, y, z);
    g.rotation.y = angle;
    const mount = cylinder(g, 0.25, 0.118, 0, -0.08, 0, mat.gold);
    mount.rotation.x = Math.PI / 2;
    tube(
      g,
      [
        [0, -0.08, 0],
        [0, -0.25, 0.31],
        [0, -0.2, 0.59],
        [0, 0.06, 0.62],
      ],
      0.052,
      mat.gold
    );
    for (const k of [-1, 0, 1]) {
      const h = k === 0 ? 0.18 : 0;
      rod(g, new T.Vector3(0, 0, 0.62), new T.Vector3(k * 0.25, h + 0.18, 0.62), 0.042, mat.gold);
      candlestick(g, k * 0.25, h + 0.18, 0.62, k === 0 ? 0.86 : 0.62);
    }
    glow(x + Math.sin(angle) * 0.94, y + 1.14, z + Math.cos(angle) * 0.94, 0xffb16a, 11, 9);
  }
  function bookshelf(x, z, w = 5, h = 8, rotation = 0) {
    const g = register('藏书架', '旧书沿木架层层排列。厚薄不同的书脊、烫金纹线与深色木纹，都可以走近观察。');
    g.position.set(x, 0, z);
    g.rotation.y = rotation;
    box(g, w, h, 0.45, 0, h / 2, -0.4);
    for (const sx of [-w / 2, w / 2]) box(g, 0.18, h + 0.3, 0.95, sx, h / 2, 0);
    for (let y = 0.3; y < h; y += 1.15) {
      box(g, w, 0.14, 1, 0, y, 0);
      for (let xx = -w / 2 + 0.3; xx < w / 2 - 0.2; ) {
        const width = 0.12 + random() * 0.16,
          height = 0.62 + random() * 0.34;
        const material = books[Math.floor(random() * books.length)];
        box(g, width, height, 0.48, xx, y + 0.08 + height / 2, 0, material);
        for (const band of [0.13, height - 0.13]) box(g, width * 0.9, 0.026, 0.02, xx, y + 0.08 + band, 0.25, mat.gold);
        xx += width + 0.03;
      }
    }
    obstacle(x, z, w + 0.3, 1, rotation);
    batch(g);
  }
  function sofa(x, z, width = 4.3, rotation = 0) {
    const g = register(
      id === 'gryffindor'
        ? '猩红绒面沙发'
        : id === 'slytherin'
          ? '墨绿皮革沙发'
          : id === 'hufflepuff'
            ? '蜂蜜黄软椅'
            : '蓝色阅读沙发',
      '靠背上的铜钉被磨得发亮。谁把金色靠垫放在了自己常坐的地方？'
    );
    g.position.set(x, 0, z);
    g.rotation.y = rotation;
    box(g, width, 0.45, 1.65, 0, 0.55, 0, mat.cloth, 0.18);
    box(g, width, 1.5, 0.4, 0, 1.25, -0.72, mat.cloth, 0.19);
    for (const side of [-1, 1]) {
      box(g, 0.5, 0.9, 1.9, (side * width) / 2, 1.06, 0, mat.cloth, 0.24);
      ball(g, 0.26, (side * width) / 2, 1.35, 0.75, mat.cloth);
      for (const zz of [-0.6, 0.6]) cylinder(g, 0.08, 0.3, side * (width / 2 - 0.3), 0.15, zz);
    }
    // Rolled arms, turned feet, skirt piping, brass tacks and welted cushions.
    box(g, width + 0.05, 0.19, 1.74, 0, 0.341, -0.01, mat.wood, 0.055);
    box(g, width - 0.4, 0.035, 0.042, 0, 0.498, 0.83, mat.pillow);
    for (const side of [-1, 1]) {
      const xx = (side * width) / 2;
      const rolled = cylinder(g, 0.242, 1.67, xx, 1.413, -0.012, mat.cloth);
      rolled.rotation.x = Math.PI / 2;
      for (const zz of [-0.58, 0.61]) {
        ball(g, 0.144, side * (width / 2 - 0.3), 0.174, zz, mat.wood, [1, 1.11, 1]);
        cylinder(g, 0.12, 0.042, side * (width / 2 - 0.3), 0.037, zz, mat.gold);
      }
      for (let k = 0; k < 9; k++) ball(g, 0.025, xx - 0.163 * side, 0.704 + 0.076 * k, 0.951, mat.gold);
      for (let k = 0; k < 11; k++)
        ball(g, 0.029, xx + Math.cos((TAU * k) / 11) * 0.18, 1.368 + Math.sin((TAU * k) / 11) * 0.16, 0.961, mat.gold);
    }
    const seats = Math.max(1, Math.round(width / 1.35));
    for (let i = 0; i < seats; i++) {
      const xx = -width / 2 + 0.3 + ((i + 0.5) * (width - 0.6)) / seats;
      box(g, (width - 0.65) / seats, 0.26, 1.3, xx, 0.87, 0.1, mat.cloth, 0.12);
      const pillow = box(g, 0.65, 0.63, 0.17, xx, 1.3, -0.43, i % 2 ? mat.cloth : mat.pillow, 0.13);
      pillow.rotation.z = (i % 2 ? -1 : 1) * 0.16;
    }
    for (let xx = -width / 2 + 0.5; xx < width / 2 - 0.2; xx += 0.55)
      for (const y of [1.28, 1.72]) ball(g, 0.04, xx, y, -0.49, mat.gold);
    obstacle(x, z, width + 0.5, 2, rotation);
    batch(g);
  }
  function coffeeTable(x, z, width = 3.3, depth = 1.9) {
    const g = register('茶桌与旧书', '一杯茶还搁在摞起的旧书旁边。烛泪悄悄攒在铜托上，像是有人读了整晚。');
    box(g, width, 0.2, depth, x, 1, z, mat.wood, 0.06);
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) box(g, 0.14, 0.9, 0.14, x + sx * (width / 2 - 0.2), 0.45, z + sz * (depth / 2 - 0.2));
    for (let i = 0; i < 3; i++) {
      box(g, 0.7, 0.08, 0.9, x - 0.65, 1.15 + i * 0.11, z, books[i]);
      box(g, 0.65, 0.065, 0.85, x - 0.65, 1.15 + i * 0.11, z, mat.ivory);
    }
    cylinder(g, 0.16, 0.24, x + 0.7, 1.24, z, mat.ivory);
    ring(g, 0.09, x + 0.89, 1.25, z, mat.gold);
    cylinder(g, 0.23, 0.025, x + 0.7, 1.12, z, mat.gold);
    for (const side of [-1, 1]) {
      box(g, width - 0.4, 0.18, 0.085, x, 0.84, z + side * (depth / 2 - 0.19), mat.wood);
      box(g, width - 0.39, 0.022, 0.09, x, 0.91, z + side * (depth / 2 - 0.19), mat.gold);
      for (const s of [-1, 1]) {
        const xx = x + side * (width / 2 - 0.2),
          zz = z + s * (depth / 2 - 0.2);
        ball(g, 0.128, xx, 0.15, zz, mat.wood);
        ball(g, 0.134, xx, 0.69, zz, mat.wood);
        cylinder(g, 0.118, 0.039, xx, 0.24, zz, mat.gold);
      }
    }
    candlestick(g, x - width * 0.37, 1.1, z - depth * 0.21, 1.02);
    candlestick(g, x - width * 0.31, 1.1, z - depth * 0.04, 0.69);
    glow(x - width * 0.36, 2.21, z - depth * 0.19, 0xffbc72, 4, 5.8);
    obstacle(x, z, width, depth);
    batch(g);
  }
  function tapestry(x, y, z, w, h, rotation = 0) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 768;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#' + colors[id].toString(16).padStart(6, '0');
    ctx.fillRect(0, 0, 512, 768);
    ctx.strokeStyle = '#c3a15d';
    ctx.lineWidth = 8;
    ctx.strokeRect(25, 25, 462, 718);
    ctx.lineWidth = 2;
    ctx.strokeRect(43, 43, 426, 682);
    for (let i = 0; i < 80; i++) {
      const px = random() * 460 + 26,
        py = random() * 710 + 30;
      ctx.strokeStyle = '#cfad673a';
      ctx.beginPath();
      ctx.ellipse(px, py, 12, 24, random() * 3, 0, TAU);
      ctx.stroke();
    }
    ctx.strokeStyle = '#d6b86f';
    ctx.fillStyle = '#15171888';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(120, 220);
    ctx.lineTo(392, 220);
    ctx.lineTo(368, 420);
    ctx.quadraticCurveTo(320, 520, 256, 565);
    ctx.quadraticCurveTo(170, 510, 144, 420);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (let j = 0; j < 32; j++) {
      const angle = (j * TAU) / 32,
        px = 256 + 189 * Math.cos(angle),
        py = 371 + 267 * Math.sin(angle);
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = '#cab06c';
      ctx.beginPath();
      ctx.arc(px, py, j % 4 === 0 ? 9 : 4, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(px - 10, py);
      ctx.lineTo(px + 10, py);
      ctx.moveTo(px, py - 13);
      ctx.lineTo(px, py + 13);
      ctx.stroke();
    }
    ctx.fillStyle = '#dbbc74';
    ctx.font = 'bold 148px Georgia';
    ctx.textAlign = 'center';
    ctx.fillText(id[0].toUpperCase(), 256, 420);
    const texture = new T.CanvasTexture(c);
    texture.colorSpace = T.SRGBColorSpace;
    const m = mesh(
      architecture,
      new T.PlaneGeometry(w, h, 8, 16),
      new T.MeshStandardMaterial({ map: texture, roughness: 1, side: T.DoubleSide }),
      x,
      y,
      z
    );
    m.rotation.y = rotation;
    const p = m.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 7) * 0.084);
    m.geometry.computeVertexNormals();
    const pole = new T.Group();
    pole.position.set(x, y + h / 2 + 0.07, z);
    pole.rotation.y = rotation;
    architecture.add(pole);
    rod(pole, new T.Vector3(-w * 0.57, 0, 0.08), new T.Vector3(w * 0.57, 0, 0.08), 0.055, mat.gold);
    for (const side of [-1, 1]) ball(pole, 0.11, w * 0.57 * side, 0, 0.08, mat.gold);
  }
  function rug(x, z, w, d, round = false) {
    addRug(scene, id, x, z, w, d, { round });
  }
  function fireplace(x, z, w = 5.7, rotation = 0) {
    const g = register('壁炉', '火焰在石砌炉膛里轻轻跃动。靠近炉边可以看到木柴、炉架与厚重的石制壁炉台。');
    g.position.set(x, 0, z);
    g.rotation.y = rotation;
    box(g, w, 0.3, 1.8, 0, 0.15, 0.15, mat.stone);
    for (const sx of [-1, 1]) box(g, 0.7, 4, 1.1, sx * (w / 2 - 0.35), 2, 0, mat.stone);
    box(g, w, 0.8, 1, 0, 4, 0, mat.stone);
    box(g, w + 0.6, 0.32, 1.5, 0, 4.55, 0.1, mat.trim);
    box(g, w - 1.4, 3.5, 0.08, 0, 1.8, -0.51, mat.dark);
    arch(g, w - 1.2, 3.3, 0, 0.35, 0.58, 0, 0.12);
    for (const side of [-1, 1])
      rod(g, new T.Vector3(side * 1.2, 0.43, -0.1), new T.Vector3(-side * 1.1, 0.55, 0.7), 0.17, mat.wood);
    for (let xx = -1.3; xx <= 1.3; xx += 0.32)
      rod(g, new T.Vector3(xx, 0.25, 1), new T.Vector3(xx, 1.1, 1), 0.035, mat.dark);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) candlestick(g, side * (w * 0.45 - i * 0.285), 4.71, 0.42, 1.26 - 0.26 * i);
      for (const y of [0.49, 3.5]) {
        box(g, 0.95, 0.22, 1.39, side * (w * 0.5 - 0.36), y, 0, mat.trim);
      }
      cylinder(g, 0.139, 3.26, side * (w * 0.5 - 0.36), 2, 0.56, mat.trim);
    }
    box(g, w - 0.53, 0.051, 0.04, 0, 4.28, 0.564, mat.gold);
    const fireGroup = new T.Group();
    g.add(fireGroup);
    const flames = [];
    for (let i = 0; i < 20; i++) {
      const x = (random() - 0.5) * 2.4,
        h = 0.6 + random() * 1.1;
      const geo = new T.ConeGeometry(0.19, 0.42, 9, 5),
        p = geo.attributes.position;
      for (let j = 0; j < p.count; j++) {
        const u = p.getY(j) / 0.42 + 0.5;
        p.setX(j, p.getX(j) + Math.sin(u * 5 + i) * u * 0.16);
      }
      const flame = mesh(fireGroup, geo, i % 3 ? mat.fire : mat.fireEdge, x, 0.7 + h * 0.33, 0.2 + random() * 0.5);
      flame.scale.set(1, h * 3, 1);
      flames.push({ flame, h, x, phase: random() * TAU });
    }
    const origin = new T.Vector3(0, 1.5, 1.3)
      .applyAxisAngle(new T.Vector3(0, 1, 0), rotation)
      .add(new T.Vector3(x, 0, z));
    const light = glow(origin.x, origin.y, origin.z, 0xffaf62, 130, 24);
    light.castShadow = true;
    light.shadow.mapSize.set(512, 512);
    light.shadow.bias = -0.002;
    light.shadow.normalBias = 0.045;
    light.shadow.radius = 3;
    animations.push((t) => {
      flames.forEach((f) => {
        f.flame.scale.y = f.h * (2.6 + Math.sin(t * 6 + f.phase) * 0.6);
        f.flame.position.x = f.x + Math.sin(t * 2.1 + f.phase) * 0.045;
      });
      light.intensity = 130 + Math.sin(t * 5) * 5;
    });
    obstacle(x, z, w + 0.3, 2, rotation);
  }
  function plant(x, z, size = 1, y = 0, hanging = false) {
    const g = register('盆栽与绿叶', '陶盆里的嫩叶追着微光生长。靠近一点，就能看见叶尖在微微晃动。');
    g.position.set(x, y, z);
    architecture.add(g);
    cylinder(g, 0.42 * size, 0.62 * size, 0, 0.31 * size, 0, mat.pot, 0.55 * size);
    cylinder(g, 0.48 * size, 0.03, 0, 0.63 * size, 0, mat.dark);
    if (hanging) {
      for (let a = 0; a < TAU; a += TAU / 3)
        rod(
          g,
          new T.Vector3(Math.sin(a) * size * 0.46, 0.6 * size, Math.cos(a) * size * 0.46),
          new T.Vector3(0, 2.7 * size, 0),
          0.018,
          mat.gold
        );
    }
    const leaves = new T.Group();
    g.add(leaves);
    for (let i = 0; i < 18; i++) {
      const a = random() * TAU,
        r = (0.25 + random() * 0.6) * size,
        h = (0.6 + random()) * size;
      rod(
        leaves,
        new T.Vector3(0, 0.5 * size, 0),
        new T.Vector3(Math.sin(a) * r, h, Math.cos(a) * r),
        0.015 * size,
        mat.leaf
      );
      const l = ball(
        leaves,
        0.27 * size,
        Math.sin(a) * r,
        h,
        Math.cos(a) * r,
        i % 3 ? mat.leaf : mat.leafLight,
        [0.55, 1.7, 0.13]
      );
      l.rotation.set(0.3, a, Math.sin(a) * 0.65);
    }
    if (!hanging && y === 0) obstacle(x, z, size * 0.9, size * 0.9);
    // Leaves use a separate animated group; it is not included in the static architecture batch.
    architecture.remove(g);
    scene.add(g);
    batch(leaves);
    animations.push((t) => {
      leaves.rotation.z = Math.sin(t * 0.7 + x) * 0.025;
      leaves.rotation.x = Math.sin(t * 0.5 + z) * 0.025;
    });
  }
  function vine(x, z, height = 8) {
    const points = [];
    for (let y = 0; y <= height; y += 0.4) points.push([x + Math.sin(y * 1.6) * 0.35, y, z + Math.cos(y * 1.6) * 0.25]);
    tube(architecture, points, 0.038, mat.leaf);
    for (let i = 0; i < 50; i++) {
      const y = random() * height,
        a = random() * TAU;
      const l = ball(
        architecture,
        0.19,
        x + Math.sin(y * 1.6) * 0.35 + Math.sin(a) * 0.35,
        y,
        z + Math.cos(y * 1.6) * 0.25 + Math.cos(a) * 0.3,
        i % 3 ? mat.leaf : mat.leafLight,
        [0.6, 1.4, 0.14]
      );
      l.rotation.set(0.6, a, random());
    }
  }
  function desk(x, z, rotation = 0) {
    const g = register('窗边书桌', '望向窗外的阅读位置。桌上摆着展开的书、笔和黄铜台灯，桌旁可以绕行。');
    g.position.set(x, 0, z);
    g.rotation.y = rotation;
    box(g, 2.9, 0.16, 1.5, 0, 1.5, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.1, 1.4, 0.1, sx * 1.28, 0.7, sz * 0.55);
    for (const side of [-1, 1]) {
      const page = box(g, 0.55, 0.05, 0.7, side * 0.27, 1.62, 0.12, mat.ivory);
      page.rotation.z = side * 0.07;
    }
    lamp(g, 0.9, 1.58, -0.35);
    box(g, 0.95, 0.14, 0.9, 0, 0.75, 1.2);
    box(g, 0.95, 1.35, 0.12, 0, 1.28, 1.6);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, 0.08, 0.72, 0.08, sx * 0.39, 0.36, 1.2 + sz * 0.36);
    // Lamp illumination must use the transformed world position.
    obstacle(x, z + Math.cos(rotation) * 0.45, 3.1, 2.8, rotation);
    batch(g);
  }
  function windowFrame(g, x, z, w, h, rotation = 0, lattice = true) {
    const f = arch(g, w, h, x, 1.1, z, rotation, 0.2);
    box(f, w + 0.4, 0.25, 0.5, 0, 0, 0, mat.trim);
    const m = id === 'slytherin' ? mat.silver : mat.gold;
    box(f, w + 0.19, 0.071, 0.53, 0, 0.169, 0, m);
    const middle = h * 0.622,
      cap = h * 0.786;
    for (const side of [-1, 1]) {
      const x = side * w * 0.48;
      cylinder(f, 0.085, middle, x, middle / 2, 0.146, m);
      for (const y of [0.31, middle - 0.05, h * 0.31]) cylinder(f, 0.136, 0.092, x, y, 0.146, m);
      tube(
        f,
        [
          [x, middle, 0.13],
          [x * 0.82, h * 0.745, 0.13],
          [x * 0.5, cap, 0.13],
          [x * 0.175, h * 0.74, 0.13],
          [0, middle, 0.13],
        ],
        0.067,
        m
      );
      tube(
        f,
        [
          [x * 0.96, middle, 0.05],
          [x * 0.79, h * 0.722, 0.05],
          [x * 0.5, cap - 0.17, 0.05],
          [x * 0.21, h * 0.71, 0.05],
          [0, middle, 0.05],
        ],
        0.059
      );
      box(f, 0.105, h * 0.763, 0.128, side * w * 0.32, h * 0.3815, 0.047, mat.trim);
      cylinder(f, 0.079, 0.118, side * w * 0.32, h * 0.752, 0.034, m);
    }
    cylinder(f, 0.085, middle, 0, middle / 2, 0.13, mat.trim);
    const r = w * 0.106,
      cy = h * 0.829;
    ring(f, r, 0, cy, 0.09, m);
    for (let i = 0; i < 8; i++) {
      const a = (i * TAU) / 8;
      const petal = mesh(
        f,
        new T.TorusGeometry(r * 0.282, 0.022, 5, 18),
        m,
        Math.cos(a) * r * 0.65,
        cy + Math.sin(a) * r * 0.65,
        0.09
      );
      petal.scale.x = 1.39;
      petal.rotation.z = a;
    }
    ball(f, 0.068, 0, cy, 0.1, mat.fire);
    if (lattice) {
      const step = w / 6,
        rows = id === 'ravenclaw' ? 6 : 5,
        rise = middle / rows;
      for (let row = 0; row < rows; row++)
        for (let i = 0; i < 6; i++) {
          const x = (i - 3) * step,
            y = row * rise;
          for (const dy of [0, rise])
            rod(f, new T.Vector3(x, y + dy, 0.03), new T.Vector3(x + step, y + rise - dy, 0.03), 0.012, mat.trim);
        }
    }
    return f;
  }
  function rectShell(w, d, height, rearOpen = false) {
    box(architecture, w, 0.35, d, 0, -0.2, -1, id === 'slytherin' ? mat.stone : mat.wood);
    for (const side of [-1, 1]) {
      box(architecture, 0.6, height, d, (side * w) / 2, height / 2, -1, mat.stone);
      box(architecture, 0.35, 2.4, d, side * (w / 2 - 0.36), 1.2, -1);
      box(architecture, 0.5, 0.2, d, side * (w / 2 - 0.5), 2.5, -1);
    }
    box(architecture, w, height, 0.5, 0, height / 2, d / 2 - 1, mat.stone);
    if (!rearOpen) box(architecture, w, height, 0.5, 0, height / 2, -d / 2 - 1, mat.stone);
  }

  if (id === 'gryffindor') {
    scene.background = new T.Color('#17131a');
    scene.add(new T.HemisphereLight(0x9caac0, 0x39261c, 0.52));
    rectShell(22, 26, 11);
    // A timber pitched ceiling and repeated carved beams.
    for (let z = -13; z <= 12; z += 4.2) {
      tube(
        architecture,
        [
          [-11, 10.7, z],
          [-5.5, 14, z],
          [0, 15, z],
          [5.5, 14, z],
          [11, 10.7, z],
        ],
        0.23,
        mat.wood
      );
      box(architecture, 22, 0.26, 0.26, 0, 10.8, z);
    }
    for (const side of [-1, 1]) {
      const roof = box(architecture, 12.2, 0.25, 26, side * 5.4, 12.9, -1, mat.wood);
      roof.rotation.z = -side * 0.33;
    }
    const gable = new T.Shape();
    gable.moveTo(-11, 10.8);
    gable.lineTo(0, 15);
    gable.lineTo(11, 10.8);
    gable.closePath();
    mesh(architecture, new T.ShapeGeometry(gable), mat.wood, 0, 0, -13.9);
    sconce(0.12, 4.46, -13.45);
    sconce(-10.49, 4.16, -4, Math.PI / 2);
    sconce(10.46, 3.98, 0.08, -Math.PI / 2);
    fireplace(5.6, -12.5, 6.6);
    tapestry(5.6, 8.1, -12.1, 4.8, 5.8);
    bookshelf(-5.2, -12.5, 7.8, 10);
    bookshelf(10.1, -4.4, 5.5, 8.8, -Math.PI / 2);
    const windows = register(
      '塔楼夜窗',
      '格兰芬多休息室位于塔楼。高窗外的星光与远处灯火，为炉火旁的猩红色空间留下一点冷蓝。'
    );
    for (const z of [-7, -1, 5]) {
      const f = windowFrame(windows, -10.55, z, 3.8, 7.5, Math.PI / 2);
      const starWindow = new T.Shape();
      starWindow.moveTo(-1.85, 0);
      starWindow.lineTo(-1.85, 5.025);
      starWindow.quadraticCurveTo(-1.65, 6.67, 0, 7.42);
      starWindow.quadraticCurveTo(1.65, 6.67, 1.85, 5.025);
      starWindow.lineTo(1.85, 0);
      starWindow.closePath();
      mesh(f, new T.ShapeGeometry(starWindow), new T.MeshBasicMaterial({ color: 0x1a345e }), 0, 0, -0.09);
      for (let i = 0; i < 16; i++) ball(f, 0.017, (random() - 0.5) * 3.3, random() * 5.5 + 0.3, -0.07, mat.fire);
    }
    batch(windows);
    rug(1, -2.8, 13, 12);
    sofa(-2.8, -6.3, 5.4);
    sofa(5.2, -0.7, 4.5, -Math.PI / 2);
    sofa(-5.1, 0.3, 4.5, Math.PI / 2);
    coffeeTable(0.3, -2.4, 3.8, 2.5);
    desk(-5.7, 6, -Math.PI / 2);
    const hat = register('尖顶旧帽', '帽尖歪向壁炉，宽帽檐几乎碰到了茶杯。不知道是谁把它落在这里。');
    cylinder(hat, 0.5, 0.06, 0.45, 1.19, -2.5, mat.dark);
    tube(
      hat,
      [
        [0.45, 1.23, -2.5],
        [0.45, 1.55, -2.5],
        [0.3, 1.9, -2.5],
        [0.65, 2.13, -2.5],
      ],
      0.17,
      mat.dark
    );
    windowLight([-10.1, 6, -5], [0, 0.2, 0], 0x90acd9, 130, 0.85);
    chandelier(0, 9.3, -1, 1.8);
    floorLamp(8.7, 1.2, 4);
    glow(-7, 5, -4, 0x89a9f4, 22, 16);
    glow(0, 5, 4, 0xffc884, 14, 16);
  }
  if (id === 'slytherin') {
    scene.background = new T.Color('#071b21');
    scene.fog = new T.FogExp2('#0e2525', 0.004);
    mat.stone.roughness = 0.7;
    mat.cloth.roughness = 0.58;
    mat.cloth.sheen = 0.3;
    scene.add(new T.HemisphereLight(0x99cbbd, 0x1c2924, 0.67));
    rectShell(22, 30, 15, true);
    for (let z = -16; z <= 13; z += 4.8) {
      arch(architecture, 21, 17, 0, 0, z, 0, 0.32);
      for (const side of [-1, 1]) {
        cylinder(architecture, 0.4, 10.8, side * 10.1, 5.4, z, mat.stone);
        box(architecture, 1.15, 0.4, 1.15, side * 10.1, 6.5, z, mat.trim);
      }
    }
    const vault = new T.CylinderGeometry(12.2, 12.2, 30, 40, 1, true, 0, Math.PI);
    vault.rotateZ(Math.PI / 2);
    vault.rotateY(Math.PI / 2);
    const vm = new T.MeshStandardMaterial({ map: stoneTexture, color: 0x243732, roughness: 0.7, side: T.DoubleSide });
    mesh(architecture, vault, vm, 0, 6, -1);
    animations.push(createLakeDepths(scene));
    box(architecture, 22, 1.4, 1, 0, 0.7, -15.7, mat.stone);
    box(architecture, 22, 3.5, 1, 0, 17.5, -15.7, mat.stone);
    const windows = register(
      '黑湖观景窗',
      '斯莱特林休息室在黑湖水面之下。熄灯以后，窗外的水波仍在天花板上游动。等一会儿，还会有鱼群穿过水草。'
    );
    for (const x of [-7, 0, 7]) {
      const height = x === 0 ? 14.43 : 12.42;
      windowFrame(windows, x, -15.3, 6, height, 0, false);
      const cap = new T.Shape();
      cap.moveTo(-3.31, height * 0.66);
      cap.lineTo(-3.31, 16.45);
      cap.lineTo(3.31, 16.45);
      cap.lineTo(3.31, height * 0.66);
      cap.lineTo(3, height * 0.66);
      cap.quadraticCurveTo(2.71, height * 0.879, 0, height);
      cap.quadraticCurveTo(-2.71, height * 0.879, -3, height * 0.66);
      cap.closePath();
      mesh(architecture, new T.ShapeGeometry(cap), mat.stone, x, 1.1, -15.38);
      box(architecture, 0.8, 17, 1, x - 3.5, 8.5, -15.8, mat.stone);
      const pane = mesh(
        windows,
        new T.PlaneGeometry(5.7, 11.5),
        new T.MeshBasicMaterial({ color: 0x45aa93, transparent: true, opacity: 0.1, side: T.DoubleSide }),
        x,
        7,
        -15.4
      );
    }
    box(architecture, 0.8, 17, 1, 10.5, 8.5, -15.8, mat.stone);
    for (const side of [-1, 1]) {
      sconce(side * 3.5, 4.2, -15.17);
      sconce(side * 9.65, 4.8, -1.57, (-side * Math.PI) / 2);
      for (const x of [side * 3.5, side * 10.3]) {
        cylinder(architecture, 0.26, 12, x, 6, -15.1, mat.trim);
        for (const y of [0.58, 1.32, 4.1, 9.7, 11.98]) {
          cylinder(architecture, 0.414, 0.25, x, y, -15.1, mat.stone);
          cylinder(architecture, 0.399, 0.062, x, y + 0.147, -15.1, mat.silver);
        }
      }
    }
    batch(windows);
    const caustic = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { time: { value: 0 } },
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 v;uniform float time;
      vec2 hash(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
      void main(){
        vec2 p=v*vec2(12.,16.);vec2 cell=floor(p),f=fract(p);float nearest=8.,second=8.;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 o=vec2(float(x),float(y));vec2 h=hash(cell+o);
          vec2 point=.5+.35*sin(time*.23+6.2831*h);float d=length(o+point-f);
          if(d<nearest){second=nearest;nearest=d;}else{second=min(second,d);}
        }
        float edge=1.-smoothstep(.018,.09,second-nearest);
        float fade=smoothstep(.2,.92,v.y)*(1.-smoothstep(.34,.5,abs(v.x-.5)));
        gl_FragColor=vec4(.14,.3,.24,edge*.165*fade);
      }`,
    });
    const ca = mesh(scene, new T.PlaneGeometry(21, 24), caustic, 0, 0.012, -3);
    ca.rotation.x = -Math.PI / 2;
    animations.push((t) => (caustic.uniforms.time.value = t));
    sofa(0, -10, 6);
    sofa(-6.5, -3.8, 5, Math.PI / 2);
    sofa(6.4, -2.5, 5, -Math.PI / 2);
    coffeeTable(0, -5.8, 4, 2);
    rug(0, -5, 9, 9, true);
    fireplace(-9.3, -9, 4.4, Math.PI / 2);
    bookshelf(9.6, 6, 5, 7, -Math.PI / 2);
    desk(-6.8, 6, Math.PI / 2);
    for (const x of [-5, 5]) {
      lamp(architecture, x, 0.8, -8.2);
      glow(x, 5, -12, 0x78d5d5, 94, 20);
      cylinder(architecture, 0.374, 0.082, x, 0.757, -8.2, mat.wood);
      cylinder(architecture, 0.04, 0.74, x, 0.37, -8.2, mat.gold);
      cylinder(architecture, 0.27, 0.072, x, 0.046, -8.2, mat.gold);
    }
    windowLight([0, 12, -15], [0, 0, 2], 0x94e4da, 1150, 0.75);
    glow(2, 5, 6, 0x69c4b2, 104, 30);
    windowLight([-12, 25, -37], [0, -2, -27], 0x76a392, 650, 0.8);
    chandelier(0, 11, 1, 1.3);
    tapestry(10.25, 7, 1, 2.8, 5.2, -Math.PI / 2);
  }
  if (id === 'hufflepuff') {
    scene.background = new T.Color('#746548');
    scene.add(new T.HemisphereLight(0xebe3c6, 0x353321, 0.6));
    rectShell(26, 24, 10);
    box(architecture, 26, 0.5, 24, 0, 10.2, -1, mat.wood);
    for (const z of [-10, -4, 3, 9]) {
      tube(
        architecture,
        [
          [-12.5, 0, z],
          [-11.8, 5, z],
          [-7, 8.2, z],
          [0, 9.6, z],
          [7, 8.2, z],
          [11.8, 5, z],
          [12.5, 0, z],
        ],
        0.25,
        mat.wood
      );
    }
    const doors = register(
      '圆门与木桶',
      '原著中的赫奇帕奇入口藏在厨房附近的木桶后。休息室以圆门、黄色、木材和丰富植物营造温暖的半地下空间。'
    );
    for (const x of [-8.6, 0, 8.6]) {
      const disk = mesh(doors, new T.CircleGeometry(2.2, 64), mat.wood, x, 2.35, -12.65);
      ring(doors, 2.23, x, 2.35, -12.5, mat.trim);
      ring(doors, 1.96, x, 2.35, -12.48, mat.gold);
      ball(doors, 0.12, x + 1.3, 2.3, -12.35, mat.gold);
      for (let a = 0; a < TAU; a += TAU / 12)
        ball(doors, 0.05, x + Math.cos(a) * 1.82, 2.35 + Math.sin(a) * 1.82, -12.4, mat.gold);
    }
    for (let i = 0; i < 5; i++) {
      const x = -10 + (i % 3) * 1.25,
        z = 9.6,
        y = 0.65 + Math.floor(i / 3) * 1.2;
      cylinder(doors, 0.58, 1.15, x, y, z, mat.wood);
      for (const yy of [y - 0.4, y + 0.4]) cylinder(doors, 0.59, 0.06, x, yy, z, mat.gold);
    }
    for (const side of [-1, 1]) {
      const xx = side * 4.28;
      sconce(xx, 4.4, -12.35);
      bookshelf(xx, -12.07, 3.26, 3.97);
      plant(xx + side * 0.72, -11.88, 0.68, 4.15);
      for (const x of [xx + side * 1.84, xx - side * 1.84]) {
        cylinder(architecture, 0.169, 6.42, x, 3.21, -12.28, mat.wood);
        cylinder(architecture, 0.24, 0.18, x, 4.6, -12.28, mat.gold);
      }
      vine(xx + side * 1.86, -11.89, 6.46);
    }
    const rose = new T.Group();
    architecture.add(rose);
    rose.position.set(0, 6.98, -12.41);
    mesh(rose, new T.CircleGeometry(1.475, 56), new T.MeshBasicMaterial({ color: new T.Color(2.06, 1.26, 0.375) }));
    ring(rose, 1.539, 0, 0, 0, mat.wood);
    ring(rose, 1.41, 0, 0, 0.095);
    ring(rose, 0.372, 0, 0, 0.095);
    for (let i = 0; i < 12; i++) {
      const t = (TAU * i) / 12;
      const petal = mesh(
        rose,
        new T.TorusGeometry(0.248, 0.036, 8, 24),
        mat.wood,
        Math.cos(t) * 0.89,
        Math.sin(t) * 0.89,
        0.044
      );
      petal.rotation.z = t;
      petal.scale.x = 2;
    }
    glow(0, 7, -11.8, 0xffcb72, 28, 12);
    box(architecture, 24, 0.14, 0.35, 0, 4.93, -12.44);
    for (const x of [-8.6, 0, 8.6]) {
      for (let i = -4; i <= 4; i++) {
        const y = 2 * Math.sqrt(4.62 - 0.454 * 0.454 * i * i);
        box(doors, 0.03, y, 0.042, x + i * 0.454, 2.35, -12.6, mat.trim);
      }
      const frame = mesh(doors, new T.TorusGeometry(2.22, 0.179, 8, 56), mat.wood, x, 2.35, -12.56);
      for (const y of [1.54, 3.17]) box(doors, 1.1, 0.105, 0.13, x - 1.27, y, -12.485, mat.gold);
    }
    batch(doors);
    // A shallow wooden gallery follows the sides, borrowing the reference's curved balustrades.
    for (const side of [-1, 1]) {
      box(architecture, 3.3, 0.35, 23, side * 11, 5.9, -1);
      box(architecture, 0.13, 0.13, 23, side * 9.45, 7.05, -1);
      for (let z = -11; z <= 10; z += 0.45) cylinder(architecture, 0.037, 1.05, side * 9.45, 6.5, z);
    }
    for (const side of [-1, 1])
      for (const z of [-8, -0.5, 7]) {
        const f = new T.Group();
        f.position.set(side * 12.6, 3.3, z);
        f.rotation.y = (-side * Math.PI) / 2;
        architecture.add(f);
        const pane = mesh(f, new T.CircleGeometry(1.3, 48), new T.MeshBasicMaterial({ color: 0xcbd697 }));
        ring(f, 1.35, 0, 0, 0.08, mat.trim);
        box(f, 0.1, 2.6, 0.1, 0, 0, 0.1, mat.wood);
        box(f, 2.6, 0.1, 0.1, 0, 0, 0.1, mat.wood);
        glow(side * 10.8, 3.7, z, 0xe0e7a5, 20, 10);
      }
    rug(0, -3, 10, 10, true);
    sofa(-5.5, -4, 3.8, Math.PI / 2);
    sofa(4.8, -4, 3.8, -Math.PI / 2);
    sofa(0, -8.2, 4.8);
    coffeeTable(0, -3.8, 3.3, 2.5);
    desk(6, 5, -0.35);
    bookshelf(-11.4, 4, 4.8, 4.4, Math.PI / 2);
    for (const x of [-11.4, -8.4, 8.4, 11.4]) for (const z of [-10, -1, 8]) plant(x, z, 0.9 + random() * 0.5);
    for (const x of [-7.5, -3.6, 3.6, 7.5]) plant(x, -10, 0.9, 5.8, true);
    for (const x of [-9.4, 9.4]) for (const z of [-10, -4, 3, 9]) vine(x, z, 8.8);
    for (const z of [-9, 0, 8]) {
      vine(-12, z, 9);
      vine(12, z, 9);
    }
    windowLight([-11.8, 4.2, -0.5], [2, 0, -3], 0xffe0a0, 190, 0.85);
    windowLight([11.8, 4.2, -8], [-2, 0, -5], 0xe4ecc3, 100, 0.8);
    chandelier(0, 7.8, 0, 2.3);
    floorLamp(-3, 1.1, 5.4);
    tapestry(-12.55, 4, -4, 2.2, 3.3, Math.PI / 2);
  }
  if (id === 'ravenclaw') {
    scene.background = new T.Color('#a8cadf');
    scene.add(new T.HemisphereLight(0xc7ddf3, 0x323644, 0.85));
    const daylight = new T.DirectionalLight(0xfff4db, 2.1);
    daylight.position.set(-25, 27, -20);
    daylight.castShadow = true;
    daylight.shadow.mapSize.set(2048, 2048);
    Object.assign(daylight.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 90 });
    daylight.shadow.normalBias = 0.035;
    daylight.shadow.bias = -0.0003;
    daylight.shadow.radius = 3;
    scene.add(daylight);
    cylinder(architecture, 12.7, 0.3, 0, -0.18, 0, mat.wood);
    ring(architecture, 12.6, 0, 11.7, 0, mat.trim, Math.PI / 2);
    const drapeMaterial = mat.cloth.clone();
    drapeMaterial.side = T.DoubleSide;
    const windows = register(
      '临空拱窗',
      '拉文克劳休息室位于塔顶。在这里读书，抬头就能看到云从雪峰间经过。窗框上的青铜花饰映着天光。'
    );
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU,
        x = Math.sin(a) * 12.15,
        z = Math.cos(a) * 12.15,
        rot = a + Math.PI;
      const panel = new T.Group();
      panel.position.set(x, 0, z);
      panel.rotation.y = rot;
      architecture.add(panel);
      if (i < 3 || i > 13) {
        box(panel, 4.9, 11.5, 0.6, 0, 5.75, 0, mat.stone);
      } else {
        box(panel, 4.9, 1, 0.6, 0, 0.5, 0, mat.stone);
        box(panel, 4.9, 1.8, 0.6, 0, 10.65, 0, mat.stone);
        windowFrame(windows, x, z, 4.25, 9.09, rot);
      }
      if (i >= 3 && i <= 13) {
        for (const top of [1.04, 9.69]) box(panel, 4.92, 0.105, 0.75, 0, top, 0.13, mat.gold);
        cylinder(panel, 0.164, 8.59, -2.31, 5.38, 0.383, mat.trim);
        for (const y of [1.19, 1.39, 7.2, 9.4]) cylinder(panel, 0.243, 0.148, -2.31, y, 0.383, mat.gold);
        if (i % 2 === 1) {
          const hanging = new T.PlaneGeometry(1.44, 8.5, 24, 32),
            p = hanging.attributes.position;
          for (let j = 0; j < p.count; j++) {
            const u = p.getX(j),
              v = p.getY(j);
            const fullness = 0.51 + (0.49 * Math.abs(v + 1.4)) / 5.7;
            p.setXYZ(j, u * fullness, v - 0.1 * Math.cos(u * 8), 0.154 * Math.sin(u * 17));
          }
          hanging.computeVertexNormals();
          const drape = drapeMaterial;
          mesh(panel, hanging, drape, -2.21, 5.47, 0.621);
          cylinder(panel, 0.431, 0.134, -2.21, 4.07, 0.59, mat.gold);
          ball(panel, 0.086, -1.966, 3.81, 0.865, mat.gold, [0.78, 2, 0.78]);
        }
      }
      box(panel, 0.35, 11.5, 0.6, -2.35, 5.75, 0.1, mat.trim);
    }
    batch(windows);
    const upperWallMaterial = mat.stone.clone();
    upperWallMaterial.side = T.DoubleSide;
    mesh(architecture, new T.CylinderGeometry(12.4, 12.4, 1.4, 64, 1, true), upperWallMaterial, 0, 12, 0);
    const ceiling = cylinder(
      architecture,
      12.7,
      0.3,
      0,
      12.6,
      0,
      new T.MeshStandardMaterial({ color: 0x1a365b, emissive: 0x102746, emissiveIntensity: 0.3 })
    );
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * TAU;
      tube(
        architecture,
        [
          [Math.sin(a) * 12, 10.9, Math.cos(a) * 12],
          [Math.sin(a) * 6.5, 12.2, Math.cos(a) * 6.5],
          [0, 12.4, 0],
        ],
        0.1,
        mat.gold
      );
    }
    for (let i = 0; i < 130; i++) {
      const a = random() * TAU,
        r = Math.sqrt(random()) * 11;
      ball(architecture, 0.025, Math.sin(a) * r, 12.35, Math.cos(a) * r, mat.ivory);
    }
    rug(0, -1, 11, 11, true);
    bookshelf(6.2, 8.2, 6, 9.5, -0.62);
    bookshelf(-6.2, 8.2, 6, 9.5, 0.62);
    for (const x of [-6.5, 0, 6.5]) desk(x, -7.6, x * -0.065);
    sofa(-6.5, -0.5, 4.2, Math.PI / 2);
    sofa(6.5, 1, 4.2, -Math.PI / 2);
    coffeeTable(0, -0.1, 3.4, 2.2);
    const instrument = register(
      '黄铜浑天仪',
      '层层圆环以不同角度围绕星球旋转。这件可绕行观察的天文仪器，与穹顶上的星图共同构成高塔书房的中心。'
    );
    cylinder(instrument, 0.65, 0.18, 0, 0.09, -4.9, mat.gold);
    cylinder(instrument, 0.08, 1.8, 0, 1, -4.9, mat.gold);
    const orbit = new T.Group();
    orbit.position.set(0, 2.3, -4.9);
    instrument.add(orbit);
    ball(orbit, 0.24, 0, 0, 0, mat.gold);
    for (let i = 0; i < 4; i++) {
      const r = ring(orbit, 0.7 + i * 0.18, 0, 0, 0, mat.gold);
      r.rotation.set(i * 0.63, i * 0.84, i * 0.22);
    }
    animations.push((t) => (orbit.rotation.y = t * 0.08));
    obstacle(0, -4.9, 1.7, 1.7);
    for (const side of [-1, 1]) {
      const geo = new T.PlaneGeometry(2.4, 9, 20, 25),
        p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 8) * 0.18);
      const curtain = mesh(
        scene,
        geo,
        new T.MeshPhysicalMaterial({ color: 0x547faf, side: T.DoubleSide, roughness: 0.9, sheen: 0.7 }),
        side * 10.4,
        6,
        3.7
      );
      curtain.rotation.y = side * 0.45;
      animations.push((t) => {
        curtain.rotation.z = Math.sin(t * 0.4 + side) * 0.012;
      });
    }
    glow(0.57, 3.35, -3.92, 0xffce79, 16, 9);
    for (const x of [-3.3, 3.3]) glow(x, 6.95, -9.38, 0xa2cfff, 36, 19);
    plant(-9, -3.8, 0.85);
    plant(8.6, -5, 0.8);
    chandelier(0, 9, 1, 1.5);
  }
  for (const l of scene.children)
    if (l.isLight && l.castShadow) {
      l.shadow.autoUpdate = false;
      l.shadow.needsUpdate = true;
    }
  batch(architecture);
  const dust = [],
    dustGeo = new T.BufferGeometry();
  for (let i = 0; i < 180; i++) dust.push((random() - 0.5) * 19, random() * 9 + 1, (random() - 0.5) * 23);
  dustGeo.setAttribute('position', new T.Float32BufferAttribute(dust, 3));
  const motes = new T.Points(
    dustGeo,
    new T.PointsMaterial({
      color: id === 'slytherin' ? 0x7cb3a6 : 0xdbcbad,
      size: 0.021,
      transparent: true,
      opacity: 0.35,
    })
  );
  scene.add(motes);
  return {
    scene,
    objects,
    bounds,
    obstacles,
    start,
    exposure: id === 'ravenclaw' ? 0.98 : id === 'slytherin' ? 1.12 : 1.06,
    update(t) {
      animations.forEach((update) => update(t));
      motes.rotation.y = Math.sin(t * 0.03) * 0.01;
    },
  };
}
