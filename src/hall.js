import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createHallFestivities } from './hall-festivities.js';
import { tableCenters, moveWithCollision, canWalk } from './hall-navigation.js';

const TAU = Math.PI * 2;
let seed = 417;
function random() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
function texture(kind) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = 1024;
  const c = canvas.getContext('2d');
  c.fillStyle = kind === 'wood' ? '#39231a' : '#514a42'; c.fillRect(0, 0, 1024, 1024);
  if (kind === 'wood') {
    for (let i = 0; i < 16000; i++) { const v = 20 + random() * 50; c.strokeStyle = `rgba(${v + 30},${v + 10},${v},.22)`; c.beginPath(); const x = random() * 1024, y = random() * 1024; c.moveTo(x, y); c.bezierCurveTo(x + 70, y + 4, x + 170, y - 3, x + 280, y); c.stroke(); }
    for (let y = 0; y < 1024; y += 128) { c.fillStyle = '#110b0999'; c.fillRect(0, y, 1024, 3); }
  } else {
    const row = kind === 'floor' ? 128 : 64, col = kind === 'floor' ? 256 : 160;
    for (let y = 0; y < 1024; y += row) for (let x = -col; x < 1024; x += col) { const n = random() * 30; c.fillStyle = `rgb(${80 + n},${73 + n},${63 + n})`; c.fillRect(x + ((y / row) % 2) * col / 2 + 3, y + 3, col - 6, row - 6); c.fillStyle = '#b4a38844'; c.fillRect(x + ((y / row) % 2) * col / 2 + 4, y + 4, col - 8, 2); }
    for (let i = 0; i < 90000; i++) { c.fillStyle = random() > .5 ? '#ddcdb414' : '#0506051a'; c.fillRect(random() * 1024, random() * 1024, random() * 4, random() * 3); }
  }
  const t = new T.CanvasTexture(canvas); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
}
function pointedShape(w, h) { const s = new T.Shape(); s.moveTo(-w / 2, 0); s.lineTo(-w / 2, h * .73); s.quadraticCurveTo(-w * .48, h * .88, 0, h); s.quadraticCurveTo(w * .48, h * .88, w / 2, h * .73); s.lineTo(w / 2, 0); s.closePath(); return s; }
function glassTexture() {
  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 1024; const c = canvas.getContext('2d');
  c.fillStyle = '#132b48'; c.fillRect(0, 0, 512, 1024);
  const colors = ['#356076', '#29456b', '#476a92', '#625b6c', '#283e55', '#658795'];
  for (let y = -64; y < 1100; y += 56) for (let x = -50; x < 600; x += 68) { const xx = x + (Math.floor(y / 56) % 2) * 34; c.fillStyle = colors[Math.floor(random() * colors.length)]; c.beginPath(); c.moveTo(xx, y); c.lineTo(xx + 34, y + 56); c.lineTo(xx, y + 112); c.lineTo(xx - 34, y + 56); c.closePath(); c.fill(); c.strokeStyle = '#111b22'; c.lineWidth = 5; c.stroke(); }
  for (let y of [210, 500, 790]) {
    c.strokeStyle = '#b9a672'; c.lineWidth = 9; c.beginPath(); c.ellipse(256, y, 146, 170, 0, 0, TAU); c.stroke(); c.fillStyle = '#1d344bdd'; c.fill();
    c.strokeStyle = '#719b9c'; c.lineWidth = 19; c.beginPath(); c.moveTo(225, y + 123); c.bezierCurveTo(400, y + 45, 75, y - 20, 270, y - 126); c.bezierCurveTo(361, y - 79, 127, y + 25, 283, y + 85); c.stroke();
    c.strokeStyle = '#17232b'; c.lineWidth = 5; for (let a = 0; a < TAU; a += TAU / 12) { c.beginPath(); c.moveTo(256 + Math.cos(a) * 100, y + Math.sin(a) * 125); c.lineTo(256 + Math.cos(a) * 145, y + Math.sin(a) * 169); c.stroke(); }
  }
  const t = new T.CanvasTexture(canvas); t.colorSpace = T.SRGBColorSpace; return t;
}
function glowTexture() { const c = document.createElement('canvas'); c.width = c.height = 64; const ctx = c.getContext('2d'), g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32); g.addColorStop(0, '#fff7dc'); g.addColorStop(.13, '#ffcc77b0'); g.addColorStop(.4, '#ffac4225'); g.addColorStop(1, '#ffad4300'); ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); }

export function createGreatHall(renderer, canvas, onExit) {
  const scene = new T.Scene(); scene.background = new T.Color('#101521'); scene.fog = new T.FogExp2('#171719', .005);
  const camera = new T.PerspectiveCamera(64, innerWidth / innerHeight, .08, 160);
  const stoneMap = texture('stone'), floorMap = texture('floor'), woodMap = texture('wood');
  const mat = {
    stone: new T.MeshStandardMaterial({ map: stoneMap, bumpMap: stoneMap, bumpScale: .16, roughness: .92, color: 0xaaa498 }),
    floor: new T.MeshStandardMaterial({ map: floorMap, bumpMap: floorMap, bumpScale: .08, roughness: .75, color: 0xb9b19e }),
    wood: new T.MeshStandardMaterial({ map: woodMap, bumpMap: woodMap, bumpScale: .07, roughness: .48 }),
    trim: new T.MeshStandardMaterial({ color: 0x645548, roughness: .86 }),
    gold: new T.MeshStandardMaterial({ color: 0xb6944f, metalness: .75, roughness: .28 }),
    pewter: new T.MeshStandardMaterial({ color: 0x8f928e, metalness: .8, roughness: .3 }),
    wax: new T.MeshStandardMaterial({ color: 0xe8c690, roughness: .8 }),
    flame: new T.MeshBasicMaterial({ color: new T.Color(2.5, 1.55, .55), toneMapped: false }),
    pumpkinGlow: new T.MeshBasicMaterial({color:new T.Color(1.8,.75,.2),toneMapped:false}),
    pumpkin: new T.MeshStandardMaterial({ color: 0xac4718, roughness: .63 }),
    stem: new T.MeshStandardMaterial({ color: 0x51482b, roughness: .95 }),
    food: new T.MeshStandardMaterial({ color: 0x763b20, roughness: .52 }),
    fruit: new T.MeshStandardMaterial({ color: 0x913529, roughness: .55 }),
    red: new T.MeshStandardMaterial({ color: 0x672523, roughness: .97 }),
    green: new T.MeshStandardMaterial({ color: 0x234d40, roughness: .97 }),
    blue: new T.MeshStandardMaterial({ color: 0x243c65, roughness: .97 }),
    yellow: new T.MeshStandardMaterial({ color: 0x9b7732, roughness: .97 }),
  };
  const architecture = new T.Group(); scene.add(architecture);
  const objects = [], candles = [], pumpkins = [], lightSources = [];
  function mesh(g, geo, material, x = 0, y = 0, z = 0) { const m = new T.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; g.add(m); return m; }
  function box(g, w, h, d, x, y, z, material = mat.stone) {
    const geo = new T.BoxGeometry(w, h, d); if (material.map) { const uv = geo.attributes.uv, p = geo.attributes.position, n = geo.attributes.normal; for (let i = 0; i < uv.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > .5 ? p.getZ(i) : p.getX(i)) / 6, (Math.abs(n.getY(i)) > .5 ? p.getZ(i) : p.getY(i)) / 6); }
    return mesh(g, geo, material, x, y, z);
  }
  function cylinder(g, r, h, x, y, z, material = mat.trim, top = r) { return mesh(g, new T.CylinderGeometry(top, r, h, 12), material, x, y, z); }
  function rod(g, a, b, r, material = mat.trim) { const delta = b.clone().sub(a), m = cylinder(g, r, delta.length(), 0, 0, 0, material); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize()); }
  function arch(g, w, h, x, y, z, rotate = 0, r = .16) {
    const group = new T.Group(); group.position.set(x, y, z); group.rotation.y = rotate; g.add(group); const pts = pointedShape(w, h).getPoints(24);
    for (let i = 0; i < pts.length - 2; i++) rod(group, new T.Vector3(pts[i].x, pts[i].y, 0), new T.Vector3(pts[i + 1].x, pts[i + 1].y, 0), r);
  }
  function register(g, title, description) { g.userData = { title, description }; objects.push(g); scene.add(g); return g; }
  function batch(g) { g.updateMatrixWorld(true); const buckets = new Map(); g.traverse(o => { if (!o.isMesh) return; const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); geo.applyMatrix4(o.matrixWorld); if (!buckets.has(o.material)) buckets.set(o.material, []); buckets.get(o.material).push(geo); }); g.clear(); for (const [material, list] of buckets) { mesh(g, mergeGeometries(list), material); list.forEach(geo => geo.dispose()); } }

  box(architecture, 38, .5, 66, 0, -.3, -13, mat.floor);
  for (let side of [-1, 1]) {
    box(architecture, 1.2, 28, 66, side * 18.6, 14, -13);
    box(architecture, .5, 3.4, 66, side * 17.85, 1.7, -13, mat.wood);
    box(architecture, .8, .28, 66, side * 17.65, 3.5, -13, mat.wood);
    for (let z = -40; z <= 16; z += 8) {
      box(architecture, 1.4, 25, 1.5, side * 16.9, 12.5, z);
      for (let y of [.5, 6, 15, 24]) box(architecture, 2, .55, 2, side * 16.9, y, z, mat.trim);
      cylinder(architecture, .28, 23, side * 16.05, 11.5, z);
      arch(architecture, 6.5, 13, side * 17.75, 5, z + 4, side * Math.PI / 2, .22);
      box(architecture, 2.2, .7, 5, side * 16.7, 19, z + 4, mat.wood);
    }
  }
  box(architecture, 38, 5, 1, 0, 2.5, -45);
  box(architecture, 8, 29, 1, -15, 14.5, -45); box(architecture, 8, 29, 1, 15, 14.5, -45);
  box(architecture, 38, 7, 1, 0, 31.5, -45);
  box(architecture, 38, 28, 1, 0, 14, 20);
  box(architecture, 6, 9, .2, 0, 4.5, 19.45, mat.wood); arch(architecture, 6, 10, 0, 0, 19.25, 0, .3);
  for (let x of [-.8, .8]) { mesh(architecture, new T.TorusGeometry(.18, .055, 6, 18), mat.gold, x, 3.2, 19.1); }
  // The vaulted enchanted ceiling is a real roof, with stone ribs and stars overhead.
  const roofShape = new T.Shape(); roofShape.moveTo(-19, 25); roofShape.quadraticCurveTo(-14, 34, 0, 37); roofShape.quadraticCurveTo(14, 34, 19, 25);
  const roofPoints = roofShape.getPoints(48), vertices = [], indices = [];
  for (const p of roofPoints) vertices.push(p.x, p.y, -46, p.x, p.y, 21);
  for (let i = 0; i < roofPoints.length - 1; i++) indices.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.Float32BufferAttribute(vertices, 3)); rg.setIndex(indices); rg.computeVertexNormals();
  const roofMaterial = new T.MeshStandardMaterial({ color: 0x102137, emissive: 0x142c45, emissiveIntensity: .3, roughness: 1, side: T.DoubleSide }); mesh(architecture, rg, roofMaterial);
  for (let z = -40; z <= 16; z += 8) {
    for (let i = 1; i < roofPoints.length; i++) rod(architecture, new T.Vector3(roofPoints[i - 1].x, roofPoints[i - 1].y - .1, z), new T.Vector3(roofPoints[i].x, roofPoints[i].y - .1, z), .22);
  }
  const starPositions = []; for (let i = 0; i < 700; i++) starPositions.push((random() - .5) * 27, 32.5 + random() * 2, random() * 63 - 44);
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(starPositions, 3)); scene.add(new T.Points(sg, new T.PointsMaterial({ color: 0xadcae8, size: .045, transparent: true, opacity: .7 })));
  // Tall independently selectable stained glass, held by three layers of tracery.
  const windows = register(new T.Group(), '彩绘高窗', '冷蓝、青绿与金色玻璃组成尖拱高窗。细密的铅条和盘绕纹样，让烛火之外的月色有了形状。');
  const glass = new T.MeshStandardMaterial({ map: glassTexture(), emissiveMap: null, color: 0xa5c2de, emissive: 0x5b85b2, emissiveIntensity: .7, roughness: .3, side: T.DoubleSide }); glass.emissiveMap = glass.map;
  function glassPane(g, w, h, x, y, z, rot = 0) { const geo = new T.ShapeGeometry(pointedShape(w, h), 20), p = geo.attributes.position, uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / w + .5, p.getY(i) / h); const m = mesh(g, geo, glass, x, y, z); m.rotation.y = rot; arch(g, w + .22, h + .2, x, y, z + .1, rot, .14); }
  for (let x of [-8.4, -4.2, 0, 4.2, 8.4]) { glassPane(windows, 3.75, 24 - Math.abs(x) * .36, x, 4.5, -44.35); for (let y of [5, 13, 21]) box(windows, 4.1, .16, .22, x, y, -44.05, mat.trim); for (let dx of [-1, 1]) box(windows, .07, 16, .12, x + dx, 12.5, -44.05, mat.trim); }
  for (let side of [-1, 1]) for (let z = -36; z < 18; z += 8) glassPane(architecture, 3.2, 9, side * 17.85, 8, z, -side * Math.PI / 2);
  batch(windows);
  // Tiered staff dais at the far end.
  for (let i = 0; i < 3; i++) box(architecture, 32, .28, 8 - i * 1.1, 0, .14 + i * .28, -40 - i * .55, mat.floor);
  box(architecture, 26, .25, 2, 0, 2.25, -41.5, mat.wood); for (let x = -12; x <= 12; x += 3) { box(architecture, .2, 1.5, 1.3, x, 1.45, -41.5, mat.wood); box(architecture, 1.2, 2.4, .24, x, 2, -43, mat.wood); }
  // House banners and end-of-table runners have real cloth-shaped surfaces and trims.
  const houseColors = [mat.green, mat.red, mat.yellow, mat.blue];
  for (let i = 0; i < 4; i++) {
    const side = i < 2 ? -1 : 1, z = i % 2 === 0 ? -27 : -11, g = new T.Group(); g.position.set(side * 16, 11, z); g.rotation.y = -side * Math.PI / 2;
    box(g, 2.15, 7.7, .08, 0, 0, 0, houseColors[i]); for (let x of [-1, 1]) box(g, .055, 7.5, .1, x, 0, .06, mat.gold);
    const crest = mesh(g, new T.CircleGeometry(.7, 5), mat.gold, 0, .6, .06); crest.scale.y = 1.3;
    box(g, 2.9, .09, .15, 0, 4.05, 0, mat.gold); architecture.add(g);
  }
  function goblet(g, x, y, z) { cylinder(g, .15, .04, x, y, z, mat.gold); cylinder(g, .025, .25, x, y + .13, z, mat.gold); cylinder(g, .1, .22, x, y + .36, z, mat.gold, .16); cylinder(g, .135, .008, x, y + .476, z, mat.wood); }
  function plate(g, x, y, z) { cylinder(g, .3, .035, x, y, z, mat.pewter); const tor = mesh(g, new T.TorusGeometry(.285, .021, 5, 20), mat.gold, x, y + .024, z); tor.rotation.x = Math.PI / 2; }
  tableCenters.forEach((x, ti) => {
    const g = register(new T.Group(), ['斯莱特林长桌', '格兰芬多长桌', '赫奇帕奇长桌', '拉文克劳长桌'][ti], '厚重的深色木桌延伸向礼堂尽头。金属高脚杯、餐盘、果盘与烤肉摆满桌面，两侧长凳留出可穿行的过道。');
    box(g, 2.65, .2, 36, x, 1.65, -11.5, mat.wood);
    for (let z = -28; z < 6; z += 5) { for (let side of [-1, 1]) { box(g, .18, 1.55, .22, x + side * 1.05, .77, z, mat.wood); box(g, .12, .8, .16, x + side * 1.95, .4, z, mat.wood); } box(g, 2.25, .12, .18, x, .3, z, mat.wood); }
    for (let side of [-1, 1]) box(g, .57, .15, 36, x + side * 1.95, .84, -11.5, mat.wood);
    box(g, .85, .025, 36.1, x, 1.77, -11.5, houseColors[ti]); box(g, .85, 1.3, .05, x, 1.12, 6.58, houseColors[ti]);
    for (let sx of [-.39, .39]) { box(g, .03, .035, 36, x + sx, 1.79, -11.5, mat.gold); box(g, .03, 1.3, .08, x + sx, 1.12, 6.6, mat.gold); }
    mesh(g, new T.CircleGeometry(.24, 5), mat.gold, x, 1.05, 6.63);
    for (let z = -28.5; z < 6; z += 2.1) { for (let side of [-1, 1]) { plate(g, x + side * .9, 1.77, z); goblet(g, x + side * .62, 1.79, z - .55); box(g, .025, .025, .43, x + side * 1.25, 1.8, z, mat.pewter); } if (Math.round(z * 10) % 3 === 0) { plate(g, x, 1.81, z); const roast = mesh(g, new T.SphereGeometry(.35, 10, 8), mat.food, x, 2.04, z); roast.scale.set(.8, .65, 1.3); } else { for (let i = 0; i < 3; i++) mesh(g, new T.SphereGeometry(.115, 8, 6), mat.fruit, x + (i - 1) * .18, 1.91, z); } }
    batch(g);
  });
  // Individually bobbing pumpkins, lobed bodies and luminous carved faces.
  function pumpkin(x, y, z, scale = 1) {
    const g = new T.Group(); const body = new T.SphereGeometry(.72, 36, 24), p = body.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), r = 1 + .085 * Math.cos(a * 10); p.setXYZ(i, p.getX(i) * r, p.getY(i) * .82, p.getZ(i) * r); } body.computeVertexNormals(); mesh(g, body, mat.pumpkin);
    cylinder(g, .1, .26, .02, .66, 0, mat.stem, .06);
    for (let side of [-1, 1]) { const eye = new T.Shape(); eye.moveTo(side * .25 - .13, .1); eye.lineTo(side * .25, .31); eye.lineTo(side * .25 + .13, .09); eye.closePath(); mesh(g, new T.ShapeGeometry(eye), mat.pumpkinGlow, 0, 0, .65); }
    const mouth = new T.Shape(); mouth.moveTo(-.45, -.14); mouth.lineTo(-.28, -.2); mouth.lineTo(-.15, -.15); mouth.lineTo(0, -.24); mouth.lineTo(.15, -.15); mouth.lineTo(.28, -.2); mouth.lineTo(.45, -.14); mouth.lineTo(.28, -.4); mouth.lineTo(0, -.48); mouth.lineTo(-.28, -.4); mouth.closePath(); mesh(g, new T.ShapeGeometry(mouth), mat.pumpkinGlow, 0, 0, .64);
    register(g, '悬浮南瓜灯', '南瓜灯被悬浮魔法托在半空。雕刻的笑脸透出暖光，灯身缓慢起伏，与漫天烛火一起构成万圣节礼堂的气氛。'); g.position.set(x, y, z); g.scale.setScalar(scale); pumpkins.push({ group: g, y, phase: random() * TAU });
  }
  for (let i = 0; i < 15; i++) pumpkin((random() - .5) * 29, 7 + random() * 14, random() * 48 - 37, .6 + random() * 1.05);
  // Hundreds of suspended candles share instanced geometry; only a few lights illuminate the hall.
  const count = 360, wax = new T.InstancedMesh(new T.CylinderGeometry(.055, .072, 1, 8), mat.wax, count), flames = new T.InstancedMesh(new T.SphereGeometry(.075, 8, 8), mat.flame, count), dummy = new T.Object3D();
  const candleGroup = register(new T.Group(), '悬浮烛群', '数百支蜡烛悬浮在宴席上方，火焰轻轻摇曳。你可以抬头看向烛群背后的魔法星空。'); candleGroup.add(wax, flames);
  const glowMat = new T.SpriteMaterial({ map: glowTexture(), color: 0xffcf80, transparent: true, blending: T.AdditiveBlending, depthWrite: false, opacity: .5 });
  for (let i = 0; i < count; i++) { const x = (random() - .5) * 32, y = 8 + random() * 19, z = random() * 59 - 42, h = .55 + random() * .75; candles.push({ x, y, z, h, phase: random() * TAU }); dummy.position.set(x, y, z); dummy.scale.set(1, h, 1); dummy.updateMatrix(); wax.setMatrixAt(i, dummy.matrix); if (i % 3 === 0) { const sprite = new T.Sprite(glowMat); sprite.position.set(x, y + h * .5 + .1, z); sprite.scale.set(1.5, 1.5, 1.5); candleGroup.add(sprite); } }
  wax.castShadow = false;
  const ambient = new T.HemisphereLight(0x8394b6, 0x50301c, .85); scene.add(ambient);
  const moon = new T.DirectionalLight(0x93bdf3, 1.4); moon.position.set(0, 23, -42); moon.target.position.set(0, 0, 5); scene.add(moon, moon.target);
  for (let z of [-32, -13, 6]) { const light = new T.PointLight(0xffbb74, 190, 40, 1.6); light.position.set(0, 9, z); scene.add(light); lightSources.push(light); }
  for (let side of [-1, 1]) for (let z of [-32, -16, 0, 15]) {
    const g = new T.Group(); cylinder(g, .5, .55, side * 15.8, 4.8, z, mat.gold, .72); rod(g, new T.Vector3(side * 17, 3.5, z), new T.Vector3(side * 15.8, 4.5, z), .1, mat.gold);
    for (let i = 0; i < 5; i++) { const f = mesh(g, new T.SphereGeometry(.12, 8, 8), mat.flame, side * 15.8 + (random() - .5) * .6, 5.25 + random() * .25, z + (random() - .5) * .5); f.scale.y = 3; }
    architecture.add(g); const light = new T.PointLight(0xffa34c, 100, 15, 1.5); light.position.set(side * 15.5, 5.5, z); scene.add(light); lightSources.push(light);
  }
  for(const side of [-1,1])for(let z=-42;z<19;z+=2){box(architecture,.12,2.8,.1,side*17.55,1.6,z,mat.trim);}
  batch(architecture);
  const festivities=createHallFestivities(scene,register);
  const windowLight=new T.SpotLight(0xffe1a0,700,100,.65,.65,1.4);windowLight.position.set(0,24,-43);windowLight.target.position.set(0,0,-5);windowLight.castShadow=true;windowLight.shadow.mapSize.set(1024,1024);windowLight.shadow.bias=-.0003;scene.add(windowLight,windowLight.target);
  lightSources.forEach(light=>light.userData.baseIntensity=light.intensity);
  const dustGeo = new T.BufferGeometry(), dustPos = []; for (let i = 0; i < 450; i++) dustPos.push((random() - .5) * 34, random() * 23 + 2, random() * 60 - 43); dustGeo.setAttribute('position', new T.Float32BufferAttribute(dustPos, 3)); const dust = new T.Points(dustGeo, new T.PointsMaterial({ color: 0xdcb98a, size: .025, transparent: true, opacity: .4 })); scene.add(dust);
  const composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera)); const bloom = new UnrealBloomPass(new T.Vector2(innerWidth, innerHeight), .32, .45, 1.1); composer.addPass(bloom); composer.addPass(new OutputPass());
  let theme='christmas';
  let active = false, yaw = 0, pitch = .1, dragging = null, keys = new Set(), elapsed = 0, selected = null, arrival = -1;
  const blocked = () => document.body.classList.contains('in-passage') || document.querySelector('#house-dialog').open || document.querySelector('#reference-dialog').open;
  const raycaster = new T.Raycaster(), pointer = new T.Vector2();
  function orient() { camera.rotation.order = 'YXZ'; camera.rotation.set(pitch, yaw, 0); }
  function reset() { arrival=-1; if(selected){selected.box.removeFromParent();selected=null;}keys.clear();camera.position.set(0, 2.8, 16.8); yaw = 0; pitch = .105; orient(); document.querySelector('#hall-object-info').hidden = true; }
  function activate() { setTheme(theme);active = true; keys.clear(); reset(); arrival=matchMedia('(prefers-reduced-motion: reduce)').matches?-1:0; resize(); }
  function deactivate() { active = false; keys.clear(); dragging = null; if (selected) { selected.box.removeFromParent(); selected = null; } }
  function resize() { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); composer.setSize(innerWidth, innerHeight); }
  canvas.addEventListener('pointerdown', e => { if (!active || blocked()) return; dragging = { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, moved: false }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!active || !dragging || blocked()) return; const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y; yaw -= dx * .003; pitch = T.MathUtils.clamp(pitch - dy * .003, -1.1, 1.2); dragging.x = e.clientX; dragging.y = e.clientY; dragging.moved ||= Math.hypot(e.clientX - dragging.ox, e.clientY - dragging.oy) > 5; orient(); });
  canvas.addEventListener('pointerup', e => { if (!active || !dragging || blocked()) return; if (!dragging.moved) pick(e); dragging = null; });
  canvas.addEventListener('pointercancel', () => { dragging = null; keys.clear(); });
  function pick(e) { pointer.set(e.clientX / innerWidth * 2 - 1, -e.clientY / innerHeight * 2 + 1); raycaster.setFromCamera(pointer, camera); const hit = raycaster.intersectObjects(objects.filter(g=>g.visible), true)[0]; if (!hit) { document.querySelector('#hall-object-info').hidden = true; if(selected)selected.box.removeFromParent();selected=null;return; } let root = hit.object; while (root.parent !== scene) root = root.parent; if (selected) selected.box.removeFromParent(); if (root !== candleGroup) { const box = new T.BoxHelper(root, 0xc4a26e); scene.add(box); selected = { box }; } else selected = null; document.querySelector('#hall-object-title').textContent = root.userData.title; document.querySelector('#hall-object-description').textContent = root.userData.description; document.querySelector('#hall-object-info').hidden = false; }
  const movementKeys = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'];
  window.addEventListener('keydown', e => { if (!active || blocked() || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; if (movementKeys.includes(e.code)) { e.preventDefault(); keys.add(e.code); } });
  window.addEventListener('keyup', e => keys.delete(e.code)); window.addEventListener('blur', () => { keys.clear(); dragging = null; }); document.addEventListener('visibilitychange', () => { if (document.hidden) keys.clear(); });
  document.querySelectorAll('[data-walk]').forEach(button => { const key = button.dataset.walk; let pressStarted=0; button.addEventListener('pointerdown', e => { e.preventDefault(); pressStarted=performance.now(); keys.add(key); button.setPointerCapture(e.pointerId); }); button.addEventListener('pointerup', () => { if(active&&!blocked()&&performance.now()-pressStarted<200){const forward=key==='KeyW'?1:key==='KeyS'?-1:0,side=key==='KeyD'?1:key==='KeyA'?-1:0;const next=moveWithCollision(camera.position,(-Math.sin(yaw)*forward+Math.cos(yaw)*side)*.9,(-Math.cos(yaw)*forward-Math.sin(yaw)*side)*.9);camera.position.x=next.x;camera.position.z=next.z;}}); for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(event, () => keys.delete(key)); button.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); keys.add(key); } }); button.addEventListener('keyup', () => keys.delete(key)); button.addEventListener('blur', () => keys.delete(key)); });
  document.querySelector('#hall-reset').onclick = reset; document.querySelector('#hall-exit').onclick = onExit; document.querySelector('#hall-info-close').onclick = () => { document.querySelector('#hall-object-info').hidden = true; if (selected) selected.box.removeFromParent(); selected = null; };
  document.querySelector('#hall-look-up').onclick = () => { pitch = pitch > .5 ? .105 : .95; orient(); };
  function update(dt, animate) {
    if(blocked())keys.clear();
    if(arrival>=0){arrival=Math.min(arrival+dt/.65,1);camera.position.z=16.8+1.2*(1-arrival)**3;if(arrival===1)arrival=-1;}
    if (animate) {elapsed += dt;festivities.update(elapsed);}
    if(selected)selected.box.update();
    const forward = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0), strafe = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0), norm = Math.hypot(forward, strafe) || 1;
    const dx = (-Math.sin(yaw) * forward + Math.cos(yaw) * strafe) * dt * 4.5 / norm, dz = (-Math.cos(yaw) * forward - Math.sin(yaw) * strafe) * dt * 4.5 / norm;
    if (!blocked()) { const next = moveWithCollision(camera.position, dx, dz,theme); camera.position.x = next.x; camera.position.z = next.z; }
    for (let i = 0; i < count; i++) { const c = candles[i], bob = Math.sin(elapsed * .65 + c.phase) * .055; dummy.position.set(c.x, c.y + c.h * .5 + .15 + bob, c.z); dummy.scale.set(.72 + Math.sin(elapsed * 5 + c.phase) * .13, 2.6 + Math.sin(elapsed * 7 + c.phase) * .45, .72); dummy.updateMatrix(); flames.setMatrixAt(i, dummy.matrix); } flames.instanceMatrix.needsUpdate = true;
    for (const p of pumpkins) { p.group.position.y = p.y + Math.sin(elapsed * .5 + p.phase) * .24; p.group.rotation.y = Math.sin(elapsed * .13 + p.phase) * .2; }
    lightSources.forEach((l, i) => l.intensity = l.userData.baseIntensity * (1 + .025 * Math.sin(elapsed * 4 + i))); dust.rotation.y = Math.sin(elapsed * .015) * .006;
  }
  function render(dt, animate) { update(dt, animate); renderer.toneMappingExposure = theme==='christmas'?1.02:.96; composer.render(); }
  function setTheme(value){
    theme=value;for(let i=0;i<170&&!canWalk(camera.position.x,camera.position.z,theme);i++)camera.position.x-=Math.sign(camera.position.x)*.1;festivities.setTheme(theme);pumpkins.forEach(p=>p.group.visible=theme==='halloween');
    if(selected){selected.box.removeFromParent();selected=null;}document.querySelector('#hall-object-info').hidden=true;
    windowLight.intensity=theme==='christmas'?700:0;moon.color.set(theme==='christmas'?0xffe5b1:0x93bdf3);moon.intensity=theme==='christmas'?1.8:.7;ambient.intensity=theme==='christmas'?.65:.45;
    glass.color.set(theme==='christmas'?0xffe6bd:0xa5c2de);glass.emissive.set(theme==='christmas'?0xdfb779:0x5b85b2);glass.emissiveIntensity=theme==='christmas'?.85:.5;
    roofMaterial.color.set(theme==='christmas'?0x555462:0x102137);bloom.strength=theme==='christmas'?.2:.25;
    document.querySelector('.hall-heading h2 span').textContent={classic:'烛光下的学院宴会',christmas:'圣诞盛宴',halloween:'万圣夜的盛宴'}[theme];
    document.querySelectorAll('[data-hall-theme]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.hallTheme===theme)));
  }
  document.querySelectorAll('[data-hall-theme]').forEach(b=>b.onclick=()=>setTheme(b.dataset.hallTheme));
  reset();setTheme('christmas');return { activate, deactivate, render, resize, reset,setTheme };
}
