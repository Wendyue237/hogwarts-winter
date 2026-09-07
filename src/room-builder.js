import * as T from 'three';
import { buildEncounter } from './encounter-builder.js';
import { encounterIds } from './encounter-layout.js';
import { createLakeDepths } from './black-lake.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TAU = Math.PI * 2;
export function buildCommonRoom(id) {
  if (encounterIds.includes(id)) return buildEncounter(id);
  let seed = 193 + id.length;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const scene = new T.Scene();
  const objects = [], obstacles = [], animations = [], architecture = new T.Group(); scene.add(architecture);
  const circular = id === 'ravenclaw';
  const bounds = circular ? { minX: -12, maxX: 12, minZ: -12, maxZ: 12, radius: 11.8 } : id === 'hufflepuff' ? { minX: -12, maxX: 12, minZ: -10.5, maxZ: 10.5 } : { minX: -10, maxX: 10, minZ: -13.3, maxZ: 11.2 };
  const start = { x: 0, y: 2.15, z: circular ? 8.5 : 9.2, yaw: 0, pitch: .065 };
  function tex(kind, colorA, colorB) {
    const c = document.createElement('canvas'); c.width = c.height = 512; const ctx = c.getContext('2d');
    ctx.fillStyle = colorA; ctx.fillRect(0, 0, 512, 512);
    if (kind === 'wood') {
      for (let i = 0; i < 9000; i++) { ctx.strokeStyle = random() > .5 ? colorB + '55' : '#00000022'; const x = random() * 512, y = random() * 512; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 40, y + 3, x + 95, y - 2, x + 200, y); ctx.stroke(); }
      for (let y = 0; y < 512; y += 64) { ctx.fillStyle = '#10090588'; ctx.fillRect(0, y, 512, 2); }
    } else if (kind === 'cloth') {
      ctx.strokeStyle = colorB + '35'; for (let i = 0; i < 512; i += 3) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke(); }
    } else {
      ctx.fillStyle = colorB;
      for (let y = 0; y < 512; y += 48) for (let x = -96; x < 512; x += 96) { ctx.globalAlpha = .25 + random() * .5; ctx.fillRect(x + (y / 48 % 2) * 48 + 2, y + 2, 92, 44); }
      ctx.globalAlpha = 1;
      for (let i = 0; i < 33000; i++) { ctx.fillStyle = random() > .5 ? '#e0d3b415' : '#01050422'; ctx.fillRect(random() * 512, random() * 512, random() * 3, random() * 2); }
    }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; return t;
  }
  const stoneTexture = tex('stone', id === 'slytherin' ? '#253938' : '#695b48', id === 'slytherin' ? '#45605a' : '#9b8d73');
  const woodTexture = tex('wood', id === 'hufflepuff' ? '#765032' : '#35231c', '#ad8150');
  const colors = { gryffindor: 0x8b2925, slytherin: 0x163d31, hufflepuff: 0xc59a38, ravenclaw: 0x315684 };
  const clothTexture = tex('cloth', '#' + colors[id].toString(16).padStart(6, '0'), '#deb980');
  const mat = {
    stone: new T.MeshStandardMaterial({ map: stoneTexture, bumpMap: stoneTexture, bumpScale: .1, roughness: .9 }),
    wood: new T.MeshStandardMaterial({ map: woodTexture, bumpMap: woodTexture, bumpScale: .045, roughness: .74 }),
    trim: new T.MeshStandardMaterial({ color: id === 'hufflepuff' ? 0x9d7049 : id === 'ravenclaw' ? 0x867356 : 0x514739, roughness: .7 }),
    cloth: new T.MeshPhysicalMaterial({ map: clothTexture, roughness: .8, sheen: 1, sheenColor: colors[id], sheenRoughness: .65 }),
    pillow: new T.MeshPhysicalMaterial({ color: 0xb99555, roughness: .95, sheen: .7, sheenColor: 0xdcc396 }),
    gold: new T.MeshStandardMaterial({ color: id === 'ravenclaw' ? 0xa07b4b : 0xb19559, metalness: .75, roughness: .32 }),
    silver: new T.MeshStandardMaterial({ color: 0x9aa9a5, metalness: .8, roughness: .24 }),
    dark: new T.MeshStandardMaterial({ color: 0x100e0b, roughness: .9 }),
    ivory: new T.MeshStandardMaterial({ color: 0xd8cbb0, roughness: .85 }),
    leaf: new T.MeshStandardMaterial({ color: 0x3f7431, side: T.DoubleSide, roughness: .8 }),
    leafLight: new T.MeshStandardMaterial({ color: 0x799442, side: T.DoubleSide, roughness: .8 }),
    pot: new T.MeshStandardMaterial({ color: 0x795735, roughness: .8 }),
    fire: new T.MeshBasicMaterial({ color: new T.Color(1.7, .68, .13), toneMapped: true }),
  };
  const books = [0x5b2625, 0x273e38, 0x9f7947, 0x2b3d59, 0x5c4335, 0x554458].map(color => new T.MeshStandardMaterial({ color, roughness: .8 }));
  function mesh(g, geometry, material, x = 0, y = 0, z = 0) { const m = new T.Mesh(geometry, material); m.position.set(x, y, z); m.castShadow = material !== mat.fire && !material.transparent; m.receiveShadow = true; g.add(m); return m; }
  function box(g, w, h, d, x, y, z, material = mat.wood, round = 0) {
    const geo = round ? new RoundedBoxGeometry(w, h, d, 2, Math.min(round, w / 3, h / 3, d / 3)) : new T.BoxGeometry(w, h, d);
    if (!round && material.map) { const uv = geo.attributes.uv, p = geo.attributes.position, n = geo.attributes.normal; for (let i = 0; i < uv.count; i++) uv.setXY(i, (Math.abs(n.getX(i)) > .5 ? p.getZ(i) : p.getX(i)) / 4, (Math.abs(n.getY(i)) > .5 ? p.getZ(i) : p.getY(i)) / 4); }
    return mesh(g, geo, material, x, y, z);
  }
  function cylinder(g, r, h, x, y, z, material = mat.wood, top = r) { return mesh(g, new T.CylinderGeometry(top, r, h, 24), material, x, y, z); }
  function ball(g, r, x, y, z, material, scale = [1, 1, 1]) { const m = mesh(g, new T.SphereGeometry(r, 16, 12), material, x, y, z); m.scale.set(...scale); return m; }
  function rod(g, a, b, r = .08, material = mat.trim) { const delta = b.clone().sub(a), m = cylinder(g, r, delta.length(), 0, 0, 0, material); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), delta.normalize()); return m; }
  function tube(g, points, radius = .1, material = mat.trim) { return mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p => new T.Vector3(...p))), 36, radius, 7, false), material); }
  function ring(g, radius, x, y, z, material = mat.gold, rotation = 0) { const m = mesh(g, new T.TorusGeometry(radius, .055, 8, 72), material, x, y, z); m.rotation.x = rotation; return m; }
  function arch(g, w, h, x, y, z, rot = 0, thickness = .16) {
    const a = new T.Group(); a.position.set(x, y, z); a.rotation.y = rot; g.add(a);
    tube(a, [[-w / 2, 0, 0], [-w / 2, h * .67, 0], [-w * .4, h * .83, 0], [0, h, 0], [w * .4, h * .83, 0], [w / 2, h * .67, 0], [w / 2, 0, 0]], thickness); return a;
  }
  function register(title, description, g = new T.Group()) { g.userData = { title, description }; objects.push(g); scene.add(g); return g; }
  function obstacle(x, z, w, d, rotation = 0) { const a = Math.abs(Math.cos(rotation)), b = Math.abs(Math.sin(rotation)); const hw = (w * a + d * b) / 2 + .28, hd = (w * b + d * a) / 2 + .28; obstacles.push({ minX: x - hw, maxX: x + hw, minZ: z - hd, maxZ: z + hd }); }
  function batch(g) { g.updateWorldMatrix(true,true); const inverse=g.matrixWorld.clone().invert(); const buckets = new Map(); g.traverse(o => { if (!o.isMesh) return; const geo = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); geo.applyMatrix4(inverse.clone().multiply(o.matrixWorld)); if (!buckets.has(o.material)) buckets.set(o.material, []); buckets.get(o.material).push(geo); }); g.clear(); for (const [material, geometries] of buckets) { mesh(g, mergeGeometries(geometries), material); geometries.forEach(geo => geo.dispose()); } }
  function glow(x, y, z, color, power = 24, distance = 16) { const light = new T.PointLight(color, power, distance, 2); light.position.set(x, y, z); scene.add(light); return light; }
  function windowLight(position, target, color, power, angle = .9) {
    const light=new T.SpotLight(color,power,60,angle,.65,2);light.position.set(...position);light.target.position.set(...target);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.bias=-.0004;light.shadow.normalBias=.035;light.shadow.radius=3;light.shadow.camera.near=.3;scene.add(light,light.target);return light;
  }
  function lamp(g, x, y, z, tint = mat.ivory) { cylinder(g, .28, .09, x, y, z, mat.gold); cylinder(g, .035, .8, x, y + .4, z, mat.gold); cylinder(g, .36, .44, x, y + .98, z, tint, .2); ball(g, .09, x, y + 1.05, z, mat.fire); g.updateWorldMatrix(true,false);const lp=g.localToWorld(new T.Vector3(x,y+.95,z));glow(lp.x,lp.y,lp.z,0xffc88a,8,7); }
  function chandelier(x, y, z, radius = 2) {
    cylinder(architecture, .055, 2.4, x, y + 1.2, z, mat.gold); ring(architecture, radius, x, y, z, mat.gold, Math.PI / 2);
    for (let a = 0; a < TAU; a += TAU / 10) { const px = x + Math.sin(a) * radius, pz = z + Math.cos(a) * radius; cylinder(architecture, .045, .55, px, y + .27, pz, mat.ivory); ball(architecture, .065, px, y + .62, pz, mat.fire, [1, 2.7, 1]); rod(architecture, new T.Vector3(x, y + 1.1, z), new T.Vector3(px, y, pz), .035, mat.gold); }
    glow(x, y - .3, z, 0xffd39a, id==='gryffindor'?90:id==='hufflepuff'?55:id==='slytherin'?45:22, 26);
  }
  function bookshelf(x, z, w = 5, h = 8, rotation = 0) {
    const g = register('藏书架', '旧书沿木架层层排列。厚薄不同的书脊、烫金纹线与深色木纹，都可以走近观察。'); g.position.set(x, 0, z); g.rotation.y = rotation;
    box(g, w, h, .45, 0, h / 2, -.4); for (const sx of [-w / 2, w / 2]) box(g, .18, h + .3, .95, sx, h / 2, 0);
    for (let y = .3; y < h; y += 1.15) { box(g, w, .14, 1, 0, y, 0); for (let xx = -w / 2 + .3; xx < w / 2 - .2;) { const width = .12 + random() * .16, height = .62 + random() * .34; const material = books[Math.floor(random() * books.length)]; box(g, width, height, .48, xx, y + .08 + height / 2, 0, material); for (const band of [.13, height - .13]) box(g, width * .9, .026, .02, xx, y + .08 + band, .25, mat.gold); xx += width + .03; } }
    obstacle(x, z, w + .3, 1, rotation); batch(g);
  }
  function sofa(x, z, width = 4.3, rotation = 0) {
    const g = register(id === 'gryffindor' ? '猩红绒面沙发' : id === 'slytherin' ? '墨绿皮革沙发' : id === 'hufflepuff' ? '蜂蜜黄软椅' : '蓝色阅读沙发', '扶手、独立软垫与靠背组成完整的家具结构。绕过沙发，就能走到一旁的茶桌和窗边。'); g.position.set(x, 0, z); g.rotation.y = rotation;
    box(g, width, .45, 1.65, 0, .55, 0, mat.cloth, .18); box(g, width, 1.5, .4, 0, 1.25, -.72, mat.cloth, .19);
    for (const side of [-1, 1]) { box(g, .5, .9, 1.9, side * width / 2, 1.06, 0, mat.cloth, .24); ball(g, .26, side * width / 2, 1.35, .75, mat.cloth); for (const zz of [-.6, .6]) cylinder(g, .08, .3, side * (width / 2 - .3), .15, zz); }
    const seats = Math.max(1, Math.round(width / 1.35)); for (let i = 0; i < seats; i++) { const xx = -width / 2 + .3 + (i + .5) * (width - .6) / seats; box(g, (width - .65) / seats, .26, 1.3, xx, .87, .1, mat.cloth, .12); const pillow = box(g, .65, .63, .17, xx, 1.3, -.43, i % 2 ? mat.cloth : mat.pillow, .13); pillow.rotation.z = (i % 2 ? -1 : 1) * .16; }
    for (let xx = -width / 2 + .5; xx < width / 2 - .2; xx += .55) for (const y of [1.28, 1.72]) ball(g, .04, xx, y, -.49, mat.gold);
    obstacle(x, z, width + .5, 2, rotation); batch(g);
  }
  function coffeeTable(x, z, width = 3.3, depth = 1.9) {
    const g = register('茶桌与旧书', '厚木茶桌上摊着书本与茶具。书页、封面和杯柄分别建模，构成一处安静的阅读角落。');
    box(g, width, .2, depth, x, 1, z, mat.wood, .06); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, .14, .9, .14, x + sx * (width / 2 - .2), .45, z + sz * (depth / 2 - .2));
    for (let i = 0; i < 3; i++) { box(g, .7, .08, .9, x - .65, 1.15 + i * .11, z, books[i]); box(g, .65, .065, .85, x - .65, 1.15 + i * .11, z, mat.ivory); }
    cylinder(g, .16, .24, x + .7, 1.24, z, mat.ivory); ring(g, .09, x + .89, 1.25, z, mat.gold); cylinder(g, .23, .025, x + .7, 1.12, z, mat.gold);
    obstacle(x, z, width, depth); batch(g);
  }
  function tapestry(x, y, z, w, h, rotation = 0) {
    const c = document.createElement('canvas'); c.width = 512; c.height = 768; const ctx = c.getContext('2d'); ctx.fillStyle = '#' + colors[id].toString(16).padStart(6, '0'); ctx.fillRect(0, 0, 512, 768); ctx.strokeStyle = '#c3a15d'; ctx.lineWidth = 8; ctx.strokeRect(25, 25, 462, 718); ctx.lineWidth = 2; ctx.strokeRect(43, 43, 426, 682);
    for (let i = 0; i < 80; i++) { const px = random() * 460 + 26, py = random() * 710 + 30; ctx.strokeStyle = '#cfad673a'; ctx.beginPath(); ctx.ellipse(px, py, 12, 24, random() * 3, 0, TAU); ctx.stroke(); }
    ctx.strokeStyle = '#d6b86f'; ctx.fillStyle = '#15171888'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(120, 220); ctx.lineTo(392, 220); ctx.lineTo(368, 420); ctx.quadraticCurveTo(320, 520, 256, 565); ctx.quadraticCurveTo(170, 510, 144, 420); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dbbc74'; ctx.font = 'bold 148px Georgia'; ctx.textAlign = 'center'; ctx.fillText(id[0].toUpperCase(), 256, 420);
    const texture = new T.CanvasTexture(c); texture.colorSpace = T.SRGBColorSpace; const m = mesh(architecture, new T.PlaneGeometry(w, h, 8, 16), new T.MeshStandardMaterial({ map: texture, roughness: 1, side: T.DoubleSide }), x, y, z); m.rotation.y = rotation;
    const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 5) * .045);
  }
  function rug(x, z, w, d, round = false) {
    const g = new T.Group(); scene.add(g); const surface = mesh(g, round ? new T.CircleGeometry(w / 2, 72) : new T.PlaneGeometry(w, d), mat.cloth, x, .015, z); surface.rotation.x = -Math.PI / 2;
    if (round) { ring(g, w / 2 - .2, x, .024, z, mat.gold, Math.PI / 2); ring(g, w / 2 - .5, x, .024, z, mat.gold, Math.PI / 2); for (let a = 0; a < TAU; a += TAU / 16) { const m = mesh(g, new T.CircleGeometry(.15, 4), mat.gold, x + Math.sin(a) * w * .31, .026, z + Math.cos(a) * w * .31); m.rotation.x = -Math.PI / 2; } }
    else { for (const side of [-1, 1]) { box(g, .06, .025, d - .3, x + side * (w / 2 - .15), .032, z, mat.gold); box(g, w - .3, .025, .06, x, .032, z + side * (d / 2 - .15), mat.gold); } for (let zz = -d / 2 + .7; zz < d / 2 - .5; zz += .65) for (const side of [-1, 1]) { const m = mesh(g, new T.CircleGeometry(.15, 4), mat.gold, x + side * (w / 2 - .45), .038, z + zz); m.rotation.x = -Math.PI / 2; } }
  }
  function fireplace(x, z, w = 5.7, rotation = 0) {
    const g = register('壁炉', '火焰在石砌炉膛里轻轻跃动。靠近炉边可以看到木柴、炉架与厚重的石制壁炉台。'); g.position.set(x, 0, z); g.rotation.y = rotation;
    box(g, w, .3, 1.8, 0, .15, .15, mat.stone); for (const sx of [-1, 1]) box(g, .7, 4, 1.1, sx * (w / 2 - .35), 2, 0, mat.stone); box(g, w, .8, 1, 0, 4, 0, mat.stone); box(g, w + .6, .32, 1.5, 0, 4.55, .1, mat.trim); box(g, w - 1.4, 3.5, .08, 0, 1.8, -.51, mat.dark); arch(g, w - 1.2, 3.3, 0, .35, .58, 0, .12);
    for (const side of [-1, 1]) rod(g, new T.Vector3(side * 1.2, .43, -.1), new T.Vector3(-side * 1.1, .55, .7), .17, mat.wood);
    for (let xx = -1.3; xx <= 1.3; xx += .32) rod(g, new T.Vector3(xx, .25, 1), new T.Vector3(xx, 1.1, 1), .035, mat.dark);
    const fireGroup = new T.Group(); g.add(fireGroup); const flames = [];
    for (let i = 0; i < 20; i++) { const x = (random() - .5) * 2.4, h = .6 + random() * 1.1; const flame = ball(fireGroup, .16, x, .7 + h * .25, .2 + random() * .5, mat.fire, [1, h * 3, 1]); flames.push({ flame, h, x, phase: random() * TAU }); }
    const origin = new T.Vector3(0, 1.5, 1.3).applyAxisAngle(new T.Vector3(0, 1, 0), rotation).add(new T.Vector3(x, 0, z)); const light = glow(origin.x, origin.y, origin.z, 0xffaf62, 130, 24);
    light.castShadow=true;light.shadow.mapSize.set(512,512);light.shadow.bias=-.002;light.shadow.normalBias=.045;light.shadow.radius=3;
    animations.push(t => { flames.forEach(f => { f.flame.scale.y = f.h * (2.6 + Math.sin(t * 6 + f.phase) * .6); f.flame.position.x = f.x + Math.sin(t * 2.1 + f.phase) * .045; }); light.intensity = 130 + Math.sin(t * 5) * 5; });
    obstacle(x, z, w + .3, 2, rotation);
  }
  function plant(x, z, size = 1, y = 0, hanging = false) {
    const g = register('盆栽与绿叶', '陶盆里的植物由茎秆与独立叶片组成，叶丛随微风轻摆。可以绕到近处观察。'); g.position.set(x, y, z); architecture.add(g); cylinder(g, .42 * size, .62 * size, 0, .31 * size, 0, mat.pot, .55 * size); cylinder(g, .48 * size, .03, 0, .63 * size, 0, mat.dark);
    if (hanging) { for (let a = 0; a < TAU; a += TAU / 3) rod(g, new T.Vector3(Math.sin(a) * size * .46, .6 * size, Math.cos(a) * size * .46), new T.Vector3(0, 2.7 * size, 0), .018, mat.gold); }
    const leaves = new T.Group(); g.add(leaves);
    for (let i = 0; i < 18; i++) { const a = random() * TAU, r = (.25 + random() * .6) * size, h = (.6 + random()) * size; rod(leaves, new T.Vector3(0, .5 * size, 0), new T.Vector3(Math.sin(a) * r, h, Math.cos(a) * r), .015 * size, mat.leaf); const l = ball(leaves, .27 * size, Math.sin(a) * r, h, Math.cos(a) * r, i % 3 ? mat.leaf : mat.leafLight, [.55, 1.7, .13]); l.rotation.set(.3, a, Math.sin(a) * .65); }
    if (!hanging && y === 0) obstacle(x, z, size * .9, size * .9);
    // Leaves use a separate animated group; it is not included in the static architecture batch.
    architecture.remove(g); scene.add(g); batch(leaves); animations.push(t => { leaves.rotation.z = Math.sin(t * .7 + x) * .025; leaves.rotation.x = Math.sin(t * .5 + z) * .025; });
  }
  function vine(x, z, height = 8) {
    const points = []; for (let y = 0; y <= height; y += .4) points.push([x + Math.sin(y * 1.6) * .35, y, z + Math.cos(y * 1.6) * .25]); tube(architecture, points, .038, mat.leaf);
    for (let i = 0; i < 50; i++) { const y = random() * height, a = random() * TAU; const l = ball(architecture, .19, x + Math.sin(y * 1.6) * .35 + Math.sin(a) * .35, y, z + Math.cos(y * 1.6) * .25 + Math.cos(a) * .3, i % 3 ? mat.leaf : mat.leafLight, [.6, 1.4, .14]); l.rotation.set(.6, a, random()); }
  }
  function desk(x, z, rotation = 0) {
    const g = register('窗边书桌', '望向窗外的阅读位置。桌上摆着展开的书、笔和黄铜台灯，桌旁可以绕行。'); g.position.set(x, 0, z); g.rotation.y = rotation;
    box(g, 2.9, .16, 1.5, 0, 1.5, 0); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, .1, 1.4, .1, sx * 1.28, .7, sz * .55);
    for (const side of [-1, 1]) { const page = box(g, .55, .05, .7, side * .27, 1.62, .12, mat.ivory); page.rotation.z = side * .07; }
    lamp(g, .9, 1.58, -.35); box(g, .95, .14, .9, 0, .75, 1.2); box(g, .95, 1.35, .12, 0, 1.28, 1.6); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(g, .08, .72, .08, sx * .39, .36, 1.2 + sz * .36);
    // Lamp illumination must use the transformed world position.
    obstacle(x, z + Math.cos(rotation) * .45, 3.1, 2.8, rotation); batch(g);
  }
  function windowFrame(g, x, z, w, h, rotation = 0, lattice = true) {
    const f = arch(g, w, h, x, 1.1, z, rotation, .2); box(f, w + .4, .25, .5, 0, 0, 0, mat.trim);
    for (const sx of [-1, 1]) box(f, .08, h * .73, .13, sx * w * .23, h * .365, .05, mat.trim);
    tube(f, [[-w * .46, h * .72, 0], [-w * .2, h * .85, 0], [0, h * .69, 0], [w * .2, h * .85, 0], [w * .46, h * .72, 0]], .05);
    if (lattice) { for (let y = .3; y < h * .73; y += .7) for (let xx = -w / 2 + .12; xx < w / 2 - .3; xx += .5) { rod(f, new T.Vector3(xx, y, .03), new T.Vector3(Math.min(xx + .5, w / 2), y + .7, .03), .016, mat.trim); rod(f, new T.Vector3(xx, y + .7, .03), new T.Vector3(Math.min(xx + .5, w / 2), y, .03), .016, mat.trim); } }
    return f;
  }
  function skyBackdrop(day = false) {
    const g = new T.Group(); scene.add(g); const skyMat = new T.ShaderMaterial({ side: T.BackSide, uniforms: { time: { value: 0 }, day: { value: day ? 1 : 0 } }, vertexShader: 'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform float time;uniform float day;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.54);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 v=normalize(p);vec3 c=mix(vec3(.025,.045,.10),mix(vec3(.22,.43,.65),vec3(.08,.25,.50),max(v.y,0.)),day);float cloud=smoothstep(.48,.72,n(v.xz*5.+time*.009)+.22*n(v.xz*12.));c=mix(c,mix(vec3(.1,.15,.25),vec3(.76,.83,.91),day),cloud*.55);gl_FragColor=vec4(c,1.);}' }); mesh(g, new T.SphereGeometry(95, 32, 16), skyMat); animations.push(t => { skyMat.uniforms.time.value = t; });
    if (day) { for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; const mountain = mesh(g, new T.ConeGeometry(13 + random() * 9, 28 + random() * 22, 7), new T.MeshStandardMaterial({ color: 0x8eabc0, roughness: 1 }), Math.sin(a) * 70, -12, Math.cos(a) * 70); mountain.rotation.y = random() * TAU; } }
    else { const p = []; for (let i = 0; i < 600; i++) { const a = random() * TAU, y = random(); p.push(Math.cos(a) * 80 * Math.sqrt(1 - y * y), y * 80, Math.sin(a) * 80 * Math.sqrt(1 - y * y)); } const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.add(new T.Points(geo, new T.PointsMaterial({ color: 0xc1d5ef, size: .09 }))); }
  }
  function rectShell(w, d, height, rearOpen = false) {
    box(architecture, w, .35, d, 0, -.2, -1, id === 'slytherin' ? mat.stone : mat.wood);
    for (const side of [-1, 1]) { box(architecture, .6, height, d, side * w / 2, height / 2, -1, mat.stone); box(architecture, .35, 2.4, d, side * (w / 2 - .36), 1.2, -1); box(architecture, .5, .2, d, side * (w / 2 - .5), 2.5, -1); }
    box(architecture, w, height, .5, 0, height / 2, d / 2 - 1, mat.stone);
    if (!rearOpen) box(architecture, w, height, .5, 0, height / 2, -d / 2 - 1, mat.stone);
  }

  if (id === 'gryffindor') {
    scene.background = new T.Color('#17131a'); scene.add(new T.HemisphereLight(0x9caac0, 0x39261c, .52)); rectShell(22, 26, 11);
    // A timber pitched ceiling and repeated carved beams.
    for (let z = -13; z <= 12; z += 4.2) { tube(architecture, [[-11, 10.7, z], [-5.5, 14, z], [0, 15, z], [5.5, 14, z], [11, 10.7, z]], .23, mat.wood); box(architecture, 22, .26, .26, 0, 10.8, z); }
    for (const side of [-1, 1]) { const roof = box(architecture, 12.2, .25, 26, side * 5.4, 12.9, -1, mat.wood); roof.rotation.z = -side * .33; }
    const gable = new T.Shape(); gable.moveTo(-11, 10.8); gable.lineTo(0, 15); gable.lineTo(11, 10.8); gable.closePath(); mesh(architecture, new T.ShapeGeometry(gable), mat.wood, 0, 0, -13.9);
    fireplace(5.6, -12.5, 6.6); tapestry(5.6, 8.1, -12.1, 4.8, 5.8);
    bookshelf(-5.2, -12.5, 7.8, 10); bookshelf(10.1, -4.4, 5.5, 8.8, -Math.PI / 2);
    const windows = register('塔楼夜窗', '格兰芬多休息室位于塔楼。高窗外的星光与远处灯火，为炉火旁的猩红色空间留下一点冷蓝。');
    for (const z of [-7, -1, 5]) { const f = windowFrame(windows, -10.55, z, 3.8, 7.5, Math.PI / 2); const m = mesh(f, new T.PlaneGeometry(3.6, 6.8), new T.MeshBasicMaterial({ color: 0x10233b }), 0, 3.45, -.1); for (let i = 0; i < 16; i++) ball(f, .017, (random() - .5) * 3.3, random() * 6.1 + .3, -.07, mat.ivory); }
    batch(windows); rug(1, -2.8, 13, 12); sofa(-2.8, -6.3, 5.4); sofa(5.2, -.7, 4.5, -Math.PI / 2); sofa(-5.1, .3, 4.5, Math.PI / 2); coffeeTable(.3, -2.4, 3.8, 2.5); desk(-5.7, 6, -Math.PI / 2);
    const hat = register('尖顶旧帽', '茶桌上的尖顶旧帽由帽檐和弯曲帽身组成，是这处阅读角落里的一件魔法小摆设。'); cylinder(hat, .5, .06, .45, 1.19, -2.5, mat.dark); tube(hat, [[.45, 1.23, -2.5], [.45, 1.55, -2.5], [.3, 1.9, -2.5], [.65, 2.13, -2.5]], .17, mat.dark);
    windowLight([-10.1,6,-5],[0,.2,0],0x90acd9,130,.85);
    chandelier(0, 9.3, -1, 1.8); lamp(architecture, 8.7, 1.2, 4); glow(-7, 5, -4, 0x89a9f4, 22, 16); glow(0, 5, 4, 0xffc884, 14, 16);
  }
  if (id === 'slytherin') {
    scene.background = new T.Color('#071b21'); scene.fog = new T.FogExp2('#0e2525', .004); mat.stone.roughness = .7; mat.cloth.roughness = .58; mat.cloth.sheen = .3;
    scene.add(new T.HemisphereLight(0x75a99e, 0x101c18, .46)); rectShell(22, 30, 15, true);
    for (let z = -16; z <= 13; z += 4.8) { arch(architecture, 21, 17, 0, 0, z, 0, .32); for (const side of [-1, 1]) { cylinder(architecture, .4, 10.8, side * 10.1, 5.4, z, mat.stone); box(architecture, 1.15, .4, 1.15, side * 10.1, 6.5, z, mat.trim); } }
    const vault = new T.CylinderGeometry(12.2, 12.2, 30, 40, 1, true, 0, Math.PI); vault.rotateZ(Math.PI / 2); vault.rotateY(Math.PI / 2); const vm = new T.MeshStandardMaterial({ map: stoneTexture, color: 0x243732, roughness: .7, side: T.DoubleSide }); mesh(architecture, vault, vm, 0, 6, -1);
    animations.push(createLakeDepths(scene));
    box(architecture, 22, 1.4, 1, 0, .7, -15.7, mat.stone); box(architecture, 22, 3.5, 1, 0, 17.5, -15.7, mat.stone);
    const windows = register('黑湖观景窗', '斯莱特林休息室在黑湖水面之下。这里将参考图的水下高窗、水草与生物剪影转化为可观察的三维景物。');
    for (const x of [-7, 0, 7]) { windowFrame(windows, x, -15.3, 6, x === 0 ? 15.5 : 12.5, 0, false); box(architecture, .8, 17, 1, x - 3.3, 8.5, -15.8, mat.stone); const pane = mesh(windows, new T.PlaneGeometry(5.7, 11.5), new T.MeshBasicMaterial({ color: 0x45aa93, transparent: true, opacity: .1, side: T.DoubleSide }), x, 7, -15.4); }
    batch(windows);
    const caustic = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { time: { value: 0 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 v;uniform float time;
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
        gl_FragColor=vec4(.14,.3,.24,edge*.065*fade);
      }` }); const ca = mesh(scene, new T.PlaneGeometry(21, 24), caustic, 0, .012, -3); ca.rotation.x = -Math.PI / 2; animations.push(t => caustic.uniforms.time.value = t);
    sofa(0, -10, 6); sofa(-6.5, -3.8, 5, Math.PI / 2); sofa(6.4, -2.5, 5, -Math.PI / 2); coffeeTable(0, -5.8, 4, 2); rug(0, -5, 9, 9, true); fireplace(-9.3, -9, 4.4, Math.PI / 2); bookshelf(9.6, 6, 5, 7, -Math.PI / 2); desk(-6.8, 6, Math.PI / 2);
    for (const x of [-5, 5]) { lamp(architecture, x, .8, -8.2, mat.cloth); glow(x, 5, -12, 0x79b8a5, 15, 18); }
    windowLight([0,12,-15],[0,0,2],0x90b7a6,720,.75);
    glow(2,5,6,0x729d91,38,30);windowLight([-12,25,-37],[0,-2,-27],0x76a392,650,.8);
    chandelier(0, 11, 1, 1.3); tapestry(10.25, 7, 1, 2.8, 5.2, -Math.PI / 2);
  }
  if (id === 'hufflepuff') {
    scene.background = new T.Color('#746548'); scene.add(new T.HemisphereLight(0xebe3c6, 0x353321, .6)); rectShell(26, 24, 10);
    box(architecture, 26, .5, 24, 0, 10.2, -1, mat.wood);
    for (const z of [-10, -4, 3, 9]) { tube(architecture, [[-12.5, 0, z], [-11.8, 5, z], [-7, 8.2, z], [0, 9.6, z], [7, 8.2, z], [11.8, 5, z], [12.5, 0, z]], .25, mat.wood); }
    const doors = register('圆门与木桶', '原著中的赫奇帕奇入口藏在厨房附近的木桶后。休息室以圆门、黄色、木材和丰富植物营造温暖的半地下空间。');
    for (const x of [-8.6, 0, 8.6]) { const disk = mesh(doors, new T.CircleGeometry(2.2, 64), mat.wood, x, 2.35, -12.65); ring(doors, 2.23, x, 2.35, -12.5, mat.trim); ring(doors, 1.96, x, 2.35, -12.48, mat.gold); ball(doors, .12, x + 1.3, 2.3, -12.35, mat.gold); for (let a = 0; a < TAU; a += TAU / 12) ball(doors, .05, x + Math.cos(a) * 1.82, 2.35 + Math.sin(a) * 1.82, -12.4, mat.gold); }
    for (let i = 0; i < 5; i++) { const x = -10 + (i % 3) * 1.25, z = 9.6, y = .65 + Math.floor(i / 3) * 1.2; cylinder(doors, .58, 1.15, x, y, z, mat.wood); for (const yy of [y - .4, y + .4]) cylinder(doors, .59, .06, x, yy, z, mat.gold); }
    batch(doors);
    // A shallow wooden gallery follows the sides, borrowing the reference's curved balustrades.
    for (const side of [-1, 1]) { box(architecture, 3.3, .35, 23, side * 11, 5.9, -1); box(architecture, .13, .13, 23, side * 9.45, 7.05, -1); for (let z = -11; z <= 10; z += .45) cylinder(architecture, .037, 1.05, side * 9.45, 6.5, z); }
    for (const side of [-1, 1]) for (const z of [-8, -.5, 7]) {
      const f = new T.Group(); f.position.set(side * 12.6, 3.3, z); f.rotation.y = -side * Math.PI / 2; architecture.add(f); const pane = mesh(f, new T.CircleGeometry(1.3, 48), new T.MeshBasicMaterial({ color: 0xcbd697 })); ring(f, 1.35, 0, 0, .08, mat.trim); box(f, .1, 2.6, .1, 0, 0, .1, mat.wood); box(f, 2.6, .1, .1, 0, 0, .1, mat.wood); glow(side * 10.8, 3.7, z, 0xe0e7a5, 20, 10);
    }
    rug(0, -3, 10, 10, true); sofa(-5.5, -4, 3.8, Math.PI / 2); sofa(4.8, -4, 3.8, -Math.PI / 2); sofa(0, -8.2, 4.8); coffeeTable(0, -3.8, 3.3, 2.5); desk(6, 5, -.35); bookshelf(-11.4, 4, 4.8, 4.4, Math.PI / 2);
    for (const x of [-11.4, -8.4, 8.4, 11.4]) for (const z of [-10, -1, 8]) plant(x, z, .9 + random() * .5);
    for (const x of [-7.5, -3.6, 3.6, 7.5]) plant(x, -10, .9, 5.8, true);
    for (const x of [-9.4, 9.4]) for (const z of [-10, -4, 3, 9]) vine(x, z, 8.8);
    for (const z of [-9, 0, 8]) { vine(-12, z, 9); vine(12, z, 9); }
    windowLight([-11.8,4.2,-.5],[2,0,-3],0xffe0a0,190,.85);
    windowLight([11.8,4.2,-8],[-2,0,-5],0xe4ecc3,100,.8);
    chandelier(0, 7.8, 0, 2.3); lamp(architecture, -3, 1.1, 5.4); tapestry(-12.55, 4, -4, 2.2, 3.3, Math.PI / 2);
  }
  if (id === 'ravenclaw') {
    scene.background = new T.Color('#a8cadf'); scene.add(new T.HemisphereLight(0xc7ddf3, 0x323644, .85)); skyBackdrop(true);
    const daylight = new T.DirectionalLight(0xfff4db, 2.1); daylight.position.set(-25, 27, -20); daylight.castShadow=true;daylight.shadow.mapSize.set(2048,2048);Object.assign(daylight.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:90});daylight.shadow.normalBias=.035;daylight.shadow.bias=-.0003;daylight.shadow.radius=3;scene.add(daylight);
    cylinder(architecture, 12.7, .3, 0, -.18, 0, mat.wood); ring(architecture, 12.6, 0, 11.7, 0, mat.trim, Math.PI / 2);
    const windows = register('临空拱窗', '拉文克劳休息室位于塔顶。环绕的拱窗望向远山与天空，流云从窗外经过，蓝色与青铜装饰回应学院的原著配色。');
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU, x = Math.sin(a) * 12.15, z = Math.cos(a) * 12.15, rot = a + Math.PI;
      const panel = new T.Group(); panel.position.set(x, 0, z); panel.rotation.y = rot; architecture.add(panel);
      if (i < 3 || i > 13) { box(panel, 4.9, 11.5, .6, 0, 5.75, 0, mat.stone); }
      else { box(panel, 4.9, 1, .6, 0, .5, 0, mat.stone); box(panel, 4.9, 1.8, .6, 0, 10.65, 0, mat.stone); windowFrame(windows, x, z, 4.25, 9.8, rot); }
      box(panel, .35, 11.5, .6, -2.35, 5.75, .1, mat.trim);
    }
    batch(windows);
    const upperWallMaterial = mat.stone.clone(); upperWallMaterial.side = T.DoubleSide; mesh(architecture, new T.CylinderGeometry(12.4, 12.4, 1.4, 64, 1, true), upperWallMaterial, 0, 12, 0);
    const ceiling = cylinder(architecture, 12.7, .3, 0, 12.6, 0, new T.MeshStandardMaterial({ color: 0x1a365b, emissive: 0x102746, emissiveIntensity: .3 }));
    for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; tube(architecture, [[Math.sin(a) * 12, 10.9, Math.cos(a) * 12], [Math.sin(a) * 6.5, 12.2, Math.cos(a) * 6.5], [0, 12.4, 0]], .1, mat.gold); }
    for (let i = 0; i < 130; i++) { const a = random() * TAU, r = Math.sqrt(random()) * 11; ball(architecture, .025, Math.sin(a) * r, 12.35, Math.cos(a) * r, mat.ivory); }
    rug(0, -1, 11, 11, true); bookshelf(6.2, 8.2, 6, 9.5, -.62); bookshelf(-6.2, 8.2, 6, 9.5, .62);
    for (const x of [-6.5, 0, 6.5]) desk(x, -7.6, x * -.065);
    sofa(-6.5, -.5, 4.2, Math.PI / 2); sofa(6.5, 1, 4.2, -Math.PI / 2); coffeeTable(0, -.1, 3.4, 2.2);
    const instrument = register('黄铜浑天仪', '层层圆环以不同角度围绕星球旋转。这件可绕行观察的天文仪器，与穹顶上的星图共同构成高塔书房的中心。'); cylinder(instrument, .65, .18, 0, .09, -4.9, mat.gold); cylinder(instrument, .08, 1.8, 0, 1, -4.9, mat.gold); const orbit = new T.Group(); orbit.position.set(0, 2.3, -4.9); instrument.add(orbit); ball(orbit, .24, 0, 0, 0, mat.gold);
    for (let i = 0; i < 4; i++) { const r = ring(orbit, .7 + i * .18, 0, 0, 0, mat.gold); r.rotation.set(i * .63, i * .84, i * .22); } animations.push(t => orbit.rotation.y = t * .08); obstacle(0, -4.9, 1.7, 1.7);
    for (const side of [-1, 1]) { const geo = new T.PlaneGeometry(2.4, 9, 20, 25), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 8) * .18); const curtain = mesh(scene, geo, new T.MeshPhysicalMaterial({ color: 0x547faf, side: T.DoubleSide, roughness: .9, sheen: .7 }), side * 10.4, 6, 3.7); curtain.rotation.y = side * .45; animations.push(t => { curtain.rotation.z = Math.sin(t * .4 + side) * .012; }); }
    plant(-9, -3.8, .85); plant(8.6, -5, .8); chandelier(0, 9, 1, 1.5);
  }
  batch(architecture);
  const dust = [], dustGeo = new T.BufferGeometry(); for (let i = 0; i < 180; i++) dust.push((random() - .5) * 19, random() * 9 + 1, (random() - .5) * 23); dustGeo.setAttribute('position', new T.Float32BufferAttribute(dust, 3)); const motes = new T.Points(dustGeo, new T.PointsMaterial({ color: id === 'slytherin' ? 0x7cb3a6 : 0xdbcbad, size: .021, transparent: true, opacity: .35 })); scene.add(motes);
  return { scene, objects, bounds, obstacles, start, exposure: id === 'ravenclaw' ? .98 : id === 'slytherin' ? 1.12 : 1.06, update(t) { animations.forEach(update => update(t)); motes.rotation.y = Math.sin(t * .03) * .01; } };
}
