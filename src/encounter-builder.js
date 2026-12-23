import { wallColor, wallHeight, woodColor } from './winter-surfaces.js';
import { addRug } from './woven-textiles.js';
import * as T from 'three';
import { batchStatic } from './static-meshes.js';
import { createProfessor } from './professors.js';
import { encounterNavigation, labTables, professorSpots } from './encounter-layout.js';

export function buildEncounter(id) {
  const potions = id === 'potions';
  const scene = new T.Scene(),
    architecture = new T.Group(),
    objects = [],
    animations = [];
  scene.add(architecture);
  scene.background = new T.Color(potions ? 0x192328 : 0x172131);
  scene.fog = new T.Fog(0x192328, 32, 80);
  let seed = 819;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const mat = (color, roughness = 0.8, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });
  const stone = new T.MeshStandardMaterial({
    map: wallColor,
    bumpMap: wallHeight,
    bumpScale: 0.144,
    roughness: 0.89,
    color: potions ? 0x99a1a5 : 0xe2d6c6,
  });
  const trim = mat(0x8b7e69),
    wood = mat(0x35271f),
    woodEdge = mat(0x584532),
    gold = mat(0xad8950, 0.32, 0.72),
    iron = mat(0x252c31, 0.37, 0.65),
    snow = mat(0xd0dce0, 0.95),
    glass = mat(0x416f80, 0.24, 0.25);
  const flame = new T.MeshBasicMaterial({ color: new T.Color(3.91, 1.58, 0.42) });
  for (const m of [wood, woodEdge]) {
    m.map = woodColor;
    m.bumpMap = woodColor;
    m.bumpScale = 0.051;
    m.color.multiplyScalar(2.4);
  }
  if (!potions) addRug(scene, 'office', 0, 1, 6.57, 10.35);
  const cube = new T.BoxGeometry(1, 1, 1),
    sphere = new T.SphereGeometry(1, 16, 12);
  function mesh(g, geo, m, x = 0, y = 0, z = 0) {
    const o = new T.Mesh(geo, m);
    o.position.set(x, y, z);
    o.castShadow = o.receiveShadow = true;
    g.add(o);
    return o;
  }
  function box(g, w, h, d, x, y, z, m = wood) {
    let geo = cube;
    if (m === stone) {
      geo = new T.BoxGeometry(w, h, d);
      const p = geo.attributes.position,
        n = geo.attributes.normal,
        uv = geo.attributes.uv;
      for (let i = 0; i < p.count; i++)
        uv.setXY(
          i,
          (Math.abs(n.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i)) / 4,
          (Math.abs(n.getY(i)) > 0.5 ? p.getZ(i) : p.getY(i)) / 4
        );
      return mesh(g, geo, m, x, y, z);
    }
    const o = mesh(g, geo, m, x, y, z);
    o.scale.set(w, h, d);
    return o;
  }
  function ball(g, x, y, z, s, m) {
    const o = mesh(g, sphere, m, x, y, z);
    o.scale.set(...s);
    return o;
  }
  function cylinder(g, r, h, x, y, z, m = gold, top = r) {
    return mesh(g, new T.CylinderGeometry(top, r, h, 24), m, x, y, z);
  }
  function rod(g, a, b, r, m = gold) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a)),
      o = cylinder(g, r, v.length(), ...a, m);
    o.position.addScaledVector(v, 0.5);
    o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
    return o;
  }
  function tube(g, pts, r, m = trim) {
    return mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 40, r, 8, false), m);
  }
  function ring(g, r, x, y, z, m = gold, rotation = 0) {
    const o = mesh(g, new T.TorusGeometry(r, 0.035, 8, 64), m, x, y, z);
    o.rotation.x = rotation;
    return o;
  }
  const batch = (group) => batchStatic(group, mesh);
  function register(title, description) {
    const g = new T.Group();
    g.userData = { title, description };
    scene.add(g);
    objects.push(g);
    return g;
  }
  function light(x, y, z, color, power, distance = 25) {
    const l = new T.PointLight(color, power, distance, 2);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  function spot(position, target, color, power) {
    const l = new T.SpotLight(color, power, 45, 0.95, 0.7, 2);
    l.position.set(...position);
    l.target.position.set(...target);
    l.castShadow = true;
    l.shadow.mapSize.set(1024, 1024);
    l.shadow.normalBias = 0.035;
    scene.add(l, l.target);
  }
  function arch(g, x, z, w, h, rot = 0) {
    const a = new T.Group();
    a.position.set(x, 0, z);
    a.rotation.y = rot;
    g.add(a);
    for (const s of [-1, 1]) {
      cylinder(a, 0.21, h * 0.68, (s * w) / 2, h * 0.34, 0, trim);
      cylinder(a, 0.32, 0.2, (s * w) / 2, 0.12, 0, trim);
      cylinder(a, 0.29, 0.15, (s * w) / 2, h * 0.67, 0, trim);
    }
    tube(
      a,
      [
        [-w / 2, h * 0.66, 0],
        [-w * 0.39, h * 0.89, 0],
        [0, h, 0],
        [w * 0.39, h * 0.89, 0],
        [w / 2, h * 0.66, 0],
      ],
      0.22
    );
    return a;
  }
  function label(g, text, x, y, z, w = 1.5) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const cc = c.getContext('2d');
    cc.fillStyle = '#d4c1a0';
    cc.fillRect(0, 0, 512, 128);
    cc.strokeStyle = '#614d35';
    cc.lineWidth = 5;
    cc.strokeRect(9, 9, 494, 110);
    cc.fillStyle = '#382b22';
    cc.font = '34px serif';
    cc.textAlign = 'center';
    cc.fillText(text, 256, 79);
    const texture = new T.CanvasTexture(c);
    texture.colorSpace = T.SRGBColorSpace;
    mesh(g, new T.PlaneGeometry(w, w / 4), new T.MeshStandardMaterial({ map: texture, roughness: 0.9 }), x, y, z);
  }
  function table(g, x, z, w, d) {
    box(g, w, 0.18, d, x, 1.3, z, woodEdge);
    box(g, w - 0.14, 0.13, d - 0.14, x, 1.42, z, potions ? trim : wood);
    for (const sx of [-1, 1])
      for (const sz of [-1, 1]) {
        box(g, 0.17, 1.2, 0.17, x + sx * (w / 2 - 0.2), 0.62, z + sz * (d / 2 - 0.2));
        ball(g, x + sx * (w / 2 - 0.2), 0.17, z + sz * (d / 2 - 0.2), [0.17, 0.13, 0.17], woodEdge);
      }
    box(g, w - 0.4, 0.14, 0.13, x, 0.34, z);
  }
  function candle(g, x, y, z) {
    cylinder(g, 0.075, 0.48, x, y + 0.24, z, snow);
    cylinder(g, 0.16, 0.045, x, y, z);
    ball(g, x, y + 0.55, z, [0.045, 0.12, 0.045], flame);
  }
  function shelves(side) {
    const g = architecture,
      x = side * 8;
    box(g, 1.53, 0.16, 15.22, x, 6.97, -2.7, woodEdge);
    box(g, 1.54, 0.052, 15.19, x, 6.85, -2.7, gold);
    for (let z = -10; z < 5; z += 3) {
      cylinder(g, 0.083, 6.42, side * 7.255, 3.49, z, woodEdge);
      for (const y of [0.55, 5.57, 6.61]) cylinder(g, 0.126, 0.09, side * 7.255, y, z, gold);
    }
    for (const z of [-7, -1]) {
      box(g, 0.8, 0.066, 0.55, side * 7.039, 4.65, z, woodEdge);
      candle(g, side * 6.83, 4.71, z);
      light(side * 6.61, 5.28, z, 0xffa551, 7, 7.8);
    }
    box(g, 1, 7, 15, x, 3.5, -2.7);
    for (let row = 0; row < 6; row++) {
      box(g, 1.4, 0.12, 15, x, row * 1.05 + 0.45, -2.7, woodEdge);
    }
    for (let z = -10; z < 5; z += 3) box(g, 1.45, 7, 0.13, x, 3.5, z, woodEdge);
  }
  function bottles(g, placements) {
    const palette = [0x437f74, 0x9e7040, 0x596a8b, 0x774c56].map((c) => mat(c, 0.27, 0.15));
    const geometry = new T.LatheGeometry(
      [
        [0.07, 0],
        [0.14, 0.03],
        [0.145, 0.26],
        [0.12, 0.35],
        [0.047, 0.41],
        [0.047, 0.6],
        [0.058, 0.61],
      ].map((p) => new T.Vector2(...p)),
      14
    );
    const corkGeo = new T.CylinderGeometry(0.058, 0.056, 0.055, 10),
      labelGeo = new T.BoxGeometry(0.19, 0.12, 0.012);
    const dummy = new T.Object3D();
    palette.forEach((m, index) => {
      const ps = placements.filter((_, i) => i % 4 === index),
        b = new T.InstancedMesh(geometry, m, ps.length),
        c = new T.InstancedMesh(corkGeo, woodEdge, ps.length),
        l = new T.InstancedMesh(labelGeo, mat(0xcbba94), ps.length);
      ps.forEach((p, i) => {
        const scale = p.s || 1;
        dummy.position.set(p.x, p.y, p.z);
        dummy.scale.setScalar(scale);
        dummy.rotation.set(0, p.rot || 0, 0);
        dummy.updateMatrix();
        b.setMatrixAt(i, dummy.matrix);
        dummy.position.y += 0.62 * scale;
        dummy.updateMatrix();
        c.setMatrixAt(i, dummy.matrix);
        dummy.position.y = p.y + 0.2 * scale;
        dummy.position.x += Math.sin(p.rot || 0) * 0.14 * scale;
        dummy.position.z += Math.cos(p.rot || 0) * 0.14 * scale;
        dummy.updateMatrix();
        l.setMatrixAt(i, dummy.matrix);
      });
      b.castShadow = true;
      g.add(b, c, l);
    });
  }
  function books(g, placements) {
    const palette = [0x513431, 0x224944, 0x78552e, 0x293449, 0x4d373e, 0x584c2f].map((c) => mat(c));
    const dummy = new T.Object3D(),
      bands = new T.InstancedMesh(cube, gold, placements.length * 2);
    g.add(bands);
    let n = 0;
    const groups = palette.map(() => []);
    for (const p of placements) groups[Math.floor(random() * palette.length)].push(p);
    palette.forEach((m, index) => {
      const ps = groups[index],
        binding = new T.InstancedMesh(cube, m, ps.length);
      ps.forEach((p, i) => {
        dummy.position.set(p.x, p.y - 0.36 + p.h / 2, p.z);
        dummy.rotation.set(0, p.rot, 0);
        dummy.scale.set(p.w, p.h, 0.42);
        dummy.updateMatrix();
        binding.setMatrixAt(i, dummy.matrix);
        for (const side of [-1, 1]) {
          dummy.position.set(p.x - Math.sign(p.x) * 0.214, p.y - 0.36 + p.h / 2 + side * (p.h * 0.32), p.z);
          dummy.scale.set(p.w * 0.86, 0.019, 0.012);
          dummy.updateMatrix();
          bands.setMatrixAt(n++, dummy.matrix);
        }
      });
      binding.castShadow = binding.receiveShadow = true;
      g.add(binding);
    });
  }
  function cauldron(g, x, z, s = 1) {
    const p = new T.Group();
    p.position.set(x, 1.5, z);
    p.scale.setScalar(s);
    g.add(p);
    const geo = new T.LatheGeometry(
      [
        [0.28, 0.2],
        [0.48, 0.24],
        [0.65, 0.55],
        [0.62, 0.85],
        [0.46, 1.04],
        [0.49, 1.1],
        [0.43, 1.1],
        [0.41, 1.01],
        [0.52, 0.75],
        [0.53, 0.5],
      ].map((p) => new T.Vector2(...p)),
      32
    );
    mesh(p, geo, iron);
    ring(p, 0.47, 0, 1.09, 0, iron, Math.PI / 2);
    cylinder(p, 0.435, 0.02, 0, 1.02, 0, mat(0x39776d, 0.22));
    for (const side of [-1, 1]) {
      ring(p, 0.16, side * 0.61, 0.8, 0, iron);
      rod(p, [side * 0.35, 0.32, 0], [side * 0.4, 0, 0.1], 0.045, iron);
    }
    cylinder(p, 0.54, 0.09, 0, 0.06, 0, iron);
    ball(p, 0, 0.16, 0, [0.23, 0.13, 0.23], flame);
    return [x, 1.5 + 1.08 * s, z];
  }
  function steam(sources) {
    const count = sources.length * 24,
      positions = new Float32Array(count * 3),
      phases = Array.from({ length: count }, () => random()),
      geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(positions, 3));
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const cc = c.getContext('2d'),
      gradient = cc.createRadialGradient(32, 32, 0, 32, 32, 32);
    gradient.addColorStop(0, '#d5e8dd55');
    gradient.addColorStop(0.5, '#d5e8dd22');
    gradient.addColorStop(1, '#d5e8dd00');
    cc.fillStyle = gradient;
    cc.fillRect(0, 0, 64, 64);
    const p = new T.Points(
      geo,
      new T.PointsMaterial({
        map: new T.CanvasTexture(c),
        size: 0.64,
        transparent: true,
        depthWrite: false,
        opacity: 0.39,
      })
    );
    scene.add(p);
    animations.push((t) => {
      for (let i = 0; i < count; i++) {
        const source = sources[i % sources.length],
          u = (phases[i] + t * 0.115) % 1;
        positions[i * 3] = source[0] + Math.sin(u * 4 + phases[i] * 7) * u * 0.45;
        positions[i * 3 + 1] = source[1] + u * 1.8;
        positions[i * 3 + 2] = source[2] + Math.cos(u * 5 + phases[i] * 8) * u * 0.3;
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  // Stonework, real column depth and an uninterrupted central walking aisle.
  box(architecture, 18, 0.35, 21, 0, -0.2, -0.5, stone);
  for (let z = -10; z < 10; z += 1.25) box(architecture, 17.7, 0.018, 0.026, 0, 0.005, z, trim);
  {
    box(architecture, 0.65, 10, 21, -9, 5, -0.5, stone);
    box(architecture, 0.65, 10, 21, 9, 5, -0.5, stone);
    if (potions) box(architecture, 18, 16, 0.65, 0, 8, -10.6, stone);
    else {
      const wall = new T.Shape();
      wall.moveTo(-9, 0);
      wall.lineTo(9, 0);
      wall.lineTo(9, 16);
      wall.lineTo(-9, 16);
      wall.closePath();
      const hole = new T.Path();
      hole.moveTo(-3, 2);
      hole.lineTo(-3, 8.5);
      hole.quadraticCurveTo(-2.8, 10.8, 0, 12);
      hole.quadraticCurveTo(2.8, 10.8, 3, 8.5);
      hole.lineTo(3, 2);
      hole.closePath();
      wall.holes.push(hole);
      const wallGeo = new T.ExtrudeGeometry(wall, { depth: 0.65, bevelEnabled: false, curveSegments: 24 }),
        uv = wallGeo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4, uv.getY(i) / 4);
      mesh(architecture, wallGeo, stone, 0, 0, -10.9);
      const pane = new T.MeshStandardMaterial({
        color: 0x254766,
        emissive: 0x19345c,
        emissiveIntensity: 0.45,
        roughness: 0.35,
      });
      box(architecture, 6, 10, 0.08, 0, 7, -10.85, pane);
      arch(architecture, 0, -10.14, 6, 12.1);
      for (const x of [-1.5, 0, 1.5]) rod(architecture, [x, 2, -10.07], [x, 10.5, -10.07], 0.055, iron);
      for (const y of [4, 6, 8]) rod(architecture, [-3, y, -10.07], [3, y, -10.07], 0.045, iron);
    }
    box(architecture, 18, 16, 0.65, 0, 8, 10, stone);
    const roof = new T.CylinderGeometry(9, 9, 21, 48, 1, true, 0, Math.PI);
    roof.rotateZ(Math.PI / 2);
    roof.rotateY(Math.PI / 2);
    const roofMat = stone.clone();
    roofMat.side = T.DoubleSide;
    mesh(architecture, roof, roofMat, 0, 6.5, -0.5);
    for (let z = -9; z <= 9; z += 4.5) arch(architecture, 0, z, 17.5, potions ? 10 : 13);
    for (const side of [-1, 1]) {
      shelves(side);
      for (let z = -7; z < 6; z += 4.5) {
        arch(architecture, side * 8.62, z, 3, 7.8, Math.PI / 2);
      }
    }
    const chandelier = new T.Group();
    architecture.add(chandelier);
    ring(chandelier, 2.1, 0, 6.8, 1, gold, Math.PI / 2);
    rod(chandelier, [0, 6.8, 1], [0, 15.5, 1], 0.055);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        x = Math.cos(a) * 2.1,
        z = 1 + Math.sin(a) * 2.1;
      candle(chandelier, x, 6.8, z);
      rod(chandelier, [0, 8.6, 1], [x, 6.8, z], 0.03);
    }
    light(0, 6.2, 1, 0xffd6a0, potions ? 87 : 141);
    scene.add(new T.HemisphereLight(0xbdcbd6, 0x373027, potions ? 0.61 : 0.8));
    spot([0, 8, 5], [0, 1, -5], potions ? 0xaccbc7 : 0xffdfb1, potions ? 292 : 433);
    spot([-6, 7, -7], [0, 1, -4], 0x9bbdda, potions ? 298 : 322);
  }

  if (potions) {
    const supplies = register(
        '魔药材料架',
        '琥珀瓶、药草罐与手写标签沿地窖石壁排列。请沿中央或两侧通道靠近教授的实验台。'
      ),
      bp = [];
    for (const side of [-1, 1])
      for (let row = 0; row < 6; row++)
        for (let i = 0; i < 34; i++)
          bp.push({
            x: side * 7.4,
            y: 0.53 + row * 1.05,
            z: -9.55 + i * 0.42,
            s: 0.72 + random() * 0.36,
            rot: (-side * Math.PI) / 2,
          });
    bottles(supplies, bp);
    const sources = [];
    for (const p of [...labTables, { x: 0, z: -6.4, w: 5.3, d: 1.7 }]) {
      const g = register('坩埚与实验台', '黑铁坩埚里缓缓升起蒸汽。瓶罐、量杯和翻开的课堂笔记摆在耐热石台上。');
      table(g, p.x, p.z, p.w, p.d);
      sources.push(cauldron(g, p.x === 0 ? -0.3 : p.x, p.z, p.x === 0 ? 0.62 : 0.72));
      for (const s of [-1, 1]) {
        box(g, 0.62, 0.08, 0.45, p.x + s * 1.1, 1.56, p.z + 0.3, woodEdge);
        box(g, 0.58, 0.015, 0.41, p.x + s * 1.1, 1.61, p.z + 0.3, snow);
      }
      batch(g);
      bottles(
        g,
        [-1, 1].flatMap((side) =>
          [0, 1].map((i) => ({ x: p.x + side * (0.95 + i * 0.33), y: 1.52, z: p.z - 0.3, s: 0.68 + i * 0.12 }))
        )
      );
    }
    steam(sources);
    for (const [x, y, z] of sources) light(x, y + 0.28, z, 0x58dabe, 1.26, 3.42);
    const board = register('课堂黑板', '讲台上方还留着星月草与长颈瓶的粉笔画。黑板边沿躺着两小截用剩的粉笔。');
    const slate = document.createElement('canvas');
    slate.width = 1024;
    slate.height = 520;
    const c = slate.getContext('2d');
    c.fillStyle = '#162d2b';
    c.fillRect(0, 0, 1024, 520);
    for (let i = 0; i < 17000; i++) {
      c.fillStyle = i % 3 ? '#dfe8cc12' : '#0e0c0838';
      c.fillRect(random() * 1024, random() * 520, random() * 5, 1.39);
    }
    c.lineWidth = 3;
    c.strokeStyle = '#d2cfaa';
    c.strokeRect(18, 18, 988, 484);
    c.fillStyle = '#e2d8b6';
    c.font = 'italic 58px Georgia';
    c.textAlign = 'center';
    c.fillText('The Art of Potions', 512, 106);
    c.strokeStyle = '#85af9e';
    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(209, 132);
    c.lineTo(812, 132);
    c.stroke();
    // Chalk studies of a bottle, moon phases and an imaginary herb.
    for (const side of [-1, 1]) {
      c.save();
      c.translate(500, 0);
      c.scale(side, 1);
      c.strokeStyle = '#e6dcc1';
      c.beginPath();
      c.moveTo(-7, 202);
      c.lineTo(38, 202);
      c.lineTo(35, 221);
      c.lineTo(26, 223);
      c.lineTo(26, 268);
      c.bezierCurveTo(26, 298, 112, 312, 75, 405);
      c.quadraticCurveTo(62, 435, -1, 428);
      c.stroke();
      c.strokeStyle = '#8ad0b9';
      c.beginPath();
      c.moveTo(0, 358);
      c.lineTo(82, 352);
      c.stroke();
      c.restore();
    }
    for (let i = 0; i < 6; i++) {
      c.strokeStyle = '#c2d3be';
      c.beginPath();
      c.arc(196 + 44 * (i % 3), 220 + 58 * Math.floor(i / 3), 17, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.ellipse(196 + 44 * (i % 3), 220 + 58 * Math.floor(i / 3), i * 2.7, 16, 0, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.ellipse(
        759 + Math.sin(i * 3.09) * 48 + (i % 2 ? 45 : -42),
        217 + 32 * i,
        49,
        18,
        i % 2 ? -0.7 : 0.7,
        0,
        Math.PI * 2
      );
      c.stroke();
    }
    c.beginPath();
    c.moveTo(768, 420);
    c.lineTo(758, 176);
    c.stroke();
    c.font = 'italic 36px Georgia';
    c.fillText('Luna', 241, 367);
    const map = new T.CanvasTexture(slate);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    box(board, 6.91, 3.64, 0.22, 0, 4.77, -10.05, woodEdge);
    mesh(board, new T.PlaneGeometry(6.61, 3.35), new T.MeshStandardMaterial({ map, roughness: 1 }), 0, 4.77, -9.92);
    box(board, 7.09, 0.13, 0.54, 0, 2.99, -9.91);
    for (const side of [-1, 1]) {
      box(board, 0.24, 0.04, 0.055, side * 0.54, 3.077, -9.76, snow);
      candle(board, side * 3.12, 3.06, -9.78);
      light(side * 3.26, 3.84, -9.38, 0xffb05d, 8.46, 7.4);
    }
    batch(board);
  } else {
    const library = register('校长的藏书', '旧书沿塔楼两侧的深色书架向上延伸，青铜仪器与书页在暖光中留下细小反光。'),
      bp = [];
    for (const side of [-1, 1])
      for (let row = 0; row < 6; row++)
        for (let i = 0; i < 62; i++)
          bp.push({
            x: side * 7.43,
            y: 0.54 + row * 1.05 + 0.36,
            z: -9.7 + i * 0.23,
            rot: Math.PI / 2,
            w: 0.14 + random() * 0.07,
            h: 0.46 + random() * 0.3,
          });
    books(library, bp);
    const desk = register('校长办公桌', '雕花木桌上摆着书卷与银器。桌后的高背椅面向来客，背后是缓慢旋转的天文仪器。');
    table(desk, 0, -3.8, 4.8, 1.8);
    box(desk, 4.5, 0.95, 0.15, 0, 0.8, -2.95);
    for (let x = -1.8; x <= 1.8; x += 0.6) {
      ring(desk, 0.28, x, 0.9, -2.84, gold);
      rod(desk, [x, 0.37, -2.84], [x, 1.27, -2.84], 0.023);
    }
    box(desk, 1.1, 1.5, 0.18, 0, 1.9, -6.05, woodEdge);
    box(desk, 1.1, 0.18, 1.1, 0, 1.2, -5.65);
    arch(desk, 0, -6.06, 1.1, 3);
    candle(desk, -1.9, 1.53, -3.8);
    candle(desk, 1.9, 1.53, -3.8);
    for (let i = 0; i < 4; i++) box(desk, 0.75, 0.12, 0.5, 0.7, 1.59 + i * 0.12, -3.8, woodEdge);
    cylinder(desk, 0.19, 0.23, -0.8, 1.66, -3.5, iron);
    batch(desk);
    for (const side of [-1, 1]) {
      for (const y of [2.1, 8.16]) cylinder(architecture, 0.396, 0.18, side * 3, y, -10.11, gold);
      box(architecture, 1.5, 0.18, 0.7, side * 4.52, 4.06, -9.97, woodEdge);
      for (const off of [-0.39, 0, 0.39]) candle(architecture, side * 4.52 + off, 4.175, -9.81);
      light(side * 4.52, 4.91, -9.33, 0xffaa5e, 16, 9.2);
    }
    const instrument = register('天文仪器', '多层黄铜轨道环绕深蓝星球，缓缓转动的轨迹映在后方石拱之间。');
    instrument.position.set(0, 4.8, -8.3);
    ball(instrument, 0, 0, 0, [1.5, 1.5, 1.5], glass);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      tube(
        instrument,
        [
          [Math.sin(a) * 1.5, -0.15, Math.cos(a) * 1.5],
          [Math.sin(a) * 1.1, 1.05, Math.cos(a) * 1.1],
          [0, 1.51, 0],
        ],
        0.013,
        gold
      );
    }
    for (let i = 0; i < 3; i++) {
      const orbit = ring(instrument, 1.8 + i * 0.22, 0, 0, 0, gold);
      orbit.rotation.y = i * 0.7;
      orbit.rotation.x = i * 0.65;
    }
    batch(instrument);
    animations.push((t) => (instrument.rotation.y = t * 0.075));
    for (const side of [-1, 1]) arch(architecture, side * 2.9, -9.2, 1.8, 10.2);
    box(architecture, 5.1, 0.22, 2, 0, 2, -8.2, wood);
    for (let x = -2.4; x <= 2.4; x += 0.6) rod(architecture, [x, 2.1, -7.2], [x, 3, -7.2], 0.038, iron);
    rod(architecture, [-2.5, 3, -7.2], [2.5, 3, -7.2], 0.055, iron);
    const phoenix = register(
      '福克斯',
      '火红与金色的凤凰栖在黄铜架上，尾羽垂向石地。走近可以看到层叠的翼羽与轻轻转动的头部。'
    );
    phoenix.position.set(5, 0, -3.8);
    cylinder(phoenix, 0.58, 0.12, 0, 0.1, 0);
    cylinder(phoenix, 0.055, 2.1, 0, 1.17, 0);
    ring(phoenix, 0.55, 0, 1.9, 0);
    rod(phoenix, [-0.65, 2.25, 0], [0.65, 2.25, 0], 0.06);
    const red = mat(0x9c3829),
      orange = mat(0xd38a39),
      bird = new T.Group();
    phoenix.add(bird);
    bird.position.y = 2.65;
    ball(bird, 0, 0, 0, [0.28, 0.48, 0.24], red);
    ball(bird, 0, 0.53, 0.05, [0.19, 0.22, 0.19], orange);
    const beak = mesh(bird, new T.ConeGeometry(0.08, 0.23, 12), gold, 0, 0.49, 0.26);
    beak.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) {
      ball(bird, s * 0.13, 0.57, 0.17, [0.022, 0.025, 0.018], iron);
      for (let i = 0; i < 8; i++) {
        const feather = ball(
          bird,
          s * (0.24 + i * 0.018),
          -0.07 - i * 0.05,
          -0.025 - i * 0.025,
          [0.07, 0.38, 0.04],
          i % 3 ? red : orange
        );
        feather.rotation.z = s * 0.25;
      }
      for (let i = 0; i < 4; i++)
        tube(
          bird,
          [
            [s * 0.05, -0.3, -0.15],
            [s * (0.1 + i * 0.04), -0.75, -0.3],
            [s * (0.14 + i * 0.07), -1.5 - i * 0.08, -0.18],
          ],
          0.027,
          i % 2 ? red : orange
        );
    }
    for (let i = 0; i < 4; i++)
      tube(
        bird,
        [
          [0, 0.68, 0],
          [(i - 1.5) * 0.07, 0.96, -0.12],
        ],
        0.015,
        orange
      );
    batch(bird);
    animations.push((t) => (bird.rotation.y = Math.sin(t * 0.4) * 0.09));
    light(3, 4, -4, 0xffbd7a, 40, 12);
  }
  batch(architecture);
  const names = { snape: '西弗勒斯 · 斯内普', dumbledore: '阿不思 · 邓布利多' };
  const descriptions = {
    snape:
      '黑袍教授守在实验台后，低头留意坩埚的变化，手中搅拌棒缓缓移动。点击「放大查看」观察人物的长发、衣领与细密纽扣。',
    dumbledore: '银须、半月眼镜与绣边长袍。邓布利多站在办公桌旁，身后的天文仪器徐徐转动，福克斯停在另一侧的栖架上。',
  };
  for (const p of professorSpots[id]) {
    const npc = createProfessor(p.kind);
    npc.root.position.set(p.x, 0, p.z);
    npc.root.rotation.y = p.rotation;
    npc.root.userData = { title: names[p.kind], description: descriptions[p.kind] };
    scene.add(npc.root);
    objects.push(npc.root);
    animations.push(npc.update);
  }
  for (const child of scene.children)
    if (child.isLight && child.castShadow) {
      child.shadow.autoUpdate = false;
      child.shadow.needsUpdate = true;
    }
  const navigation = encounterNavigation(id);
  return {
    scene,
    objects,
    ...navigation,
    get start() {
      return innerWidth < 600 && !potions ? { ...navigation.start, x: -1.4, z: 7 } : navigation.start;
    },
    exposure: potions ? 1.15 : 1.05,
    update(t) {
      animations.forEach((fn) => fn(t));
    },
  };
}
