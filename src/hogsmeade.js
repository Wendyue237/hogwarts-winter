import * as T from 'three';
import { pave } from './winter-paths.js';
import { wallColor, wallHeight, woodColor, pathColor, makeTrail } from './winter-surfaces.js';
import { terrainHeight, highStreet } from './layout.js';

const TAU = Math.PI * 2;
const shops = [
  ['broomsticks', -213, 246, 11, 12, 9, 0.22, '三把扫帚', 'THE THREE BROOMSTICKS', '#3c251c'],
  ['honeydukes', -186, 238, 9, 10, 7, -Math.PI / 2, '蜂蜜公爵', 'HONEYDUKES', '#214a3c'],
  ['zonkos', -185, 260, 8, 9, 8, -Math.PI / 2, '佐科笑话店', 'ZONKO’S JOKE SHOP', '#6d302a'],
  ['hogshead', -237, 262, 9, 10, 7, 0.8, '猪头酒吧', 'THE HOG’S HEAD', '#37353b'],
  ['shack', -238, 215, 8, 10, 9, 0.3, '尖叫棚屋', 'THE SHRIEKING SHACK', '#2b332b'],
];

function shopBoard(name, english, color) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1024, 192);
  for (let i = 0; i < 192; i++) {
    ctx.fillStyle = i % 3 ? '#edd0a308' : '#0c121a35';
    ctx.fillRect(0, i, 1024, 1);
  }
  ctx.strokeStyle = '#c69d54';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 1008, 176);
  ctx.lineWidth = 2;
  ctx.strokeRect(17, 17, 990, 158);
  for (const x of [73, 951]) {
    ctx.beginPath();
    ctx.arc(x, 96, 27, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, 43);
    ctx.lineTo(x + 14, 96);
    ctx.lineTo(x, 149);
    ctx.lineTo(x - 14, 96);
    ctx.closePath();
    ctx.fillStyle = '#d7b989';
    ctx.fill();
  }
  ctx.fillStyle = '#ffe4aa';
  ctx.font = 'bold 78px "Songti SC", serif';
  ctx.textAlign = 'center';
  ctx.fillText([...name].join(' '), 512, 101);
  ctx.font = '32px Georgia,serif';
  ctx.fillText(english.split('').join(' '), 512, 154, 746);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return new T.MeshStandardMaterial({
    map,
    roughness: 0.78,
    emissive: 0xffbe69,
    emissiveIntensity: 0.53,
    emissiveMap: map,
  });
}
function starGeometry() {
  const shape = new T.Shape();
  for (let i = 0; i <= 16; i++) {
    const a = (i * TAU) / 16,
      r = i % 2 ? 0.29 : i % 4 ? 0.67 : 1;
    shape.lineTo(Math.sin(a) * r, Math.cos(a) * r);
  }
  return new T.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: false });
}

export function buildHogsmeade(roots, kit) {
  const { mesh, box, rod, cyl, materials: m, windowArch, gable, oculus } = kit;
  const village = roots.get('hogsmeade');
  const facades = [0xccc4b4, 0xc8b3a2, 0xe1d7bf, 0xbcb2ad].map(
    (color) =>
      new T.MeshStandardMaterial({
        color,
        roughness: 0.93,
        map: wallColor,
        bumpMap: wallHeight,
        bumpScale: 0.094,
      })
  );
  const oak = new T.MeshStandardMaterial({
    color: 0x754931,
    map: woodColor,
    bumpMap: woodColor,
    bumpScale: 0.038,
    roughness: 0.72,
  });
  const iron = new T.MeshStandardMaterial({ color: 0x373133, metalness: 0.45, roughness: 0.56 });
  const bronze = new T.MeshStandardMaterial({ color: 0xac7a48, metalness: 0.55, roughness: 0.43 });
  const light = new T.MeshBasicMaterial({ color: new T.Color(6.5, 2.89, 0.72) });
  const star = starGeometry();
  const chimneys = [];
  const line = (g, a, b, r, mat = oak) => rod(g, new T.Vector3(...a), new T.Vector3(...b), r, mat);
  function barrel(g, x, y, z, s = 1) {
    const tub = new T.Group();
    tub.position.set(x, y, z);
    tub.scale.setScalar(s);
    g.add(tub);
    cyl(tub, 0.367, 0.56, 0, 0.28, 0, m.wood, 14, 0.435);
    cyl(tub, 0.435, 0.56, 0, 0.84, 0, m.wood, 14, 0.367);
    for (const h of [0.105, 0.42, 0.695, 1.023])
      cyl(tub, h < 0.18 || h > 0.95 ? 0.396 : 0.439, 0.07, 0, h, 0, iron, 14);
    cyl(tub, 0.368, 0.059, 0, 1.14, 0, m.snow, 14, 0.343);
  }
  function cottage(owner, x, z, w, d, h, rot, title = '', english = '', color = '#364238') {
    const g = new T.Group();
    g.position.set(x, -4, z);
    g.rotation.y = rot;
    owner.add(g);
    const front = d * 0.5,
      half = w * 0.5,
      shack = owner === roots.get('shack');
    const facade = facades[Math.abs(Math.round(x * 7 + z * 13)) % 4];
    const accent = title ? new T.MeshStandardMaterial({ map: woodColor, color, roughness: 0.72 }) : oak;
    box(g, w, h, d, 0, h / 2, 0, facade);
    box(g, w + 0.27, 0.61, d + 0.27, 0, 0.32, 0, m.stone);
    box(g, w + 0.21, 0.26, d + 0.19, 0, h * 0.51, 0, oak);
    const rise = w * (0.86 + Math.sin(x) * 0.14);
    gable(g, w + 0.88, d + 1.01, rise, 0, h, 0, true);
    // The projecting gable sits on a continuous sill and short oak knees.
    box(g, w + 0.82, 0.28, d + 1.04, 0, h - 0.11, 0, oak);
    box(g, w + 0.9, 0.064, d + 1.13, 0, h + 0.069, 0, m.snow);
    box(g, 0.245, rise * 0.93, 0.215, 0, h + rise * 0.46, front + 0.56, oak);
    oculus(g, 0, h + rise * 0.476, front + 0.686, Math.max(0.37, w * 0.067), !shack);
    for (const sign of [-1, 1]) {
      const a = sign * (half + 0.41);
      line(g, [a, h + 0.14, front + 0.61], [0, h + rise + 0.039, front + 0.61], 0.115);
      line(g, [0, h + 0.08, front + 0.62], [sign * 0.66 * half, h + rise * 0.33, front + 0.62], 0.084);
      box(g, 0.235, h, 0.225, sign * (half - 0.093), h / 2, front + 0.037, oak);
      for (let i = 0; i < 4; i++) {
        const px = a * (i + 0.47) * 0.25;
        line(g, [px, h - 0.81, front - 0.05], [px, h - 0.149, front + 0.52], 0.115);
      }
      const xx = sign * w * 0.237;
      box(g, 1.46, 2, 1.3, xx, h + rise * 0.205, front - 0.076, facade);
      gable(g, 1.69, 1.62, 1.66, xx, h + rise * 0.205 + 0.97, front - 0.054);
      windowArch(g, 0.76, 1.35, xx, h + rise * 0.205 - 0.68, front + 0.604, 0, !shack);
      box(g, 1.29, 0.086, 0.467, xx, h + rise * 0.205 - 0.64, front + 0.723, m.snow);
      const px = sign * w * 0.302;
      windowArch(g, 1.16, 1.98, px, h * 0.608, front + 0.073, 0, !shack);
      for (const yy of [0.92, h * 0.61])
        for (const zz of [-d * 0.24, d * 0.24]) {
          windowArch(g, 1.264, 1.92, sign * (half + 0.038), yy, zz, (sign * Math.PI) / 2, !shack);
        }
      windowArch(g, 0.991, 1.89, px, h * 0.61, -front - 0.055, Math.PI, !shack);
      const stackX = sign * w * 0.324,
        stackZ = sign * d * 0.276,
        top = h + rise * 0.74;
      box(g, 0.878, rise * 0.74, 0.94, stackX, h + rise * 0.37, stackZ, facade);
      box(g, 1.035, 0.226, 1.082, stackX, top - 0.32, stackZ, m.trim);
      box(g, 1.124, 0.13, 1.16, stackX, top - 0.137, stackZ, m.snow);
      for (const j of [-1, 1]) {
        cyl(g, 0.195, 0.78, stackX + 0.218 * j, top + 0.237, stackZ, oak, 10, 0.179);
        cyl(g, 0.219, 0.094, stackX + 0.218 * j, top + 0.61, stackZ, iron, 10);
      }
      if (!shack && sign === 1)
        chimneys.push(
          new T.Vector3(stackX, top + 0.675, stackZ).applyAxisAngle(new T.Vector3(0, 1, 0), rot).add(g.position)
        );
    }
    if (shack) {
      for (const px of [-w * 0.32, w * 0.32]) {
        windowArch(g, 1.35, 2, px, 0.97, front + 0.1, 0, false);
        for (const yy of [1.8, h * 0.62 + 0.61]) box(g, 1.85, 0.17, 0.23, px, yy, front + 0.23, oak).rotation.z = 0.3;
      }
    } else {
      for (const sign of [-1, 1]) {
        const cx = sign * w * 0.309,
          r = Math.min(w * 0.153, 1.39),
          height = Math.min(3.19, h * 0.444);
        cyl(g, r, height, cx, 0.18 + height * 0.5, front + 0.055, accent, 12);
        for (let i = -2; i <= 2; i++) {
          const angle = i * 0.49;
          const pos = front + 0.055 + (r + 0.039) * Math.cos(angle);
          windowArch(g, r * 0.393, height * 0.71, cx + Math.sin(angle) * (r + 0.039), 0.59, pos, angle, true);
        }
        for (const y of [0.32, height + 0.085]) cyl(g, r + 0.118, 0.174, cx, y, front + 0.055, oak, 12);
        cyl(g, r + 0.21, 0.381, cx, height + 0.339, front + 0.055, accent, 12, r * 0.62);
        cyl(g, r + 0.225, 0.149, cx, height + 0.407, front + 0.055, m.snow, 12, r * 0.86);
        cyl(g, r * 0.9, 0.09, cx, height + 0.514, front + 0.055, m.snow, 12, r * 0.72);
        const post = sign * (half - 0.121);
        box(g, 0.325, height + 0.5, 0.31, post, (height + 0.5) * 0.5, front + 0.136, oak);
      }
    }
    // Boarded oak door with arched fanlight, riveted hinges and doorsteps.
    windowArch(g, 1.46, 2.91, 0, 0.18, front + 0.12, 0, !shack);
    box(g, 1.44, 1.988, 0.114, 0, 1.19, front + 0.214, oak);
    for (let i = -3; i <= 3; i++) box(g, 0.025, 1.965, 0.092, i * 0.196, 1.19, front + 0.259, iron);
    for (const y of [0.5, 1.76, 2.14]) box(g, 1.39, 0.078, 0.088, 0, y, front + 0.296, iron);
    mesh(g, new T.TorusGeometry(0.109, 0.024, 6, 20), bronze, 0.39, 1.22, front + 0.365);
    for (let i = 0; i < 2; i++)
      box(g, 1.94 + i * 0.34, 0.125, 0.52, 0, 0.17 - i * 0.101, front + 0.498 + i * 0.5, m.trim);
    if (title) {
      const radius = w * 0.394,
        y = h * 0.55,
        boardH = Math.min(1.45, h * 0.192);
      const sign = new T.Group();
      sign.position.set(0, y, front + 0.846);
      g.add(sign);
      box(sign, 2 * radius + 0.21, boardH + 0.189, 0.252, 0, 0, 0, oak);
      mesh(sign, new T.PlaneGeometry(radius * 2, boardH), shopBoard(title, english, color), 0, 0, 0.131);
      box(sign, 2 * radius + 0.36, 0.141, 0.567, 0, boardH * 0.5 + 0.118, 0, oak);
      box(sign, 2 * radius + 0.38, 0.069, 0.604, 0, boardH * 0.5 + 0.227, 0, m.snow);
      for (const s of [-1, 1]) {
        box(sign, 0.134, 0.182, 0.97, s * (radius - 0.231), 0.21, -0.4, oak);
        mesh(sign, new T.SphereGeometry(0.059, 8, 6), bronze, s * radius, 0, 0.159);
      }
      if (!shack) {
        barrel(g, half - 0.16, 0, front + 1.7);
        barrel(g, half - 0.83, 0, front + 2.114, 0.68);
        barrel(g, -half + 0.1, 0, front + 1.701, 0.86);
      }
    }
  }

  for (const [id, ...params] of shops) cottage(roots.get(id), ...params);
  for (let i = 0; i < 18; i++) {
    const side = i % 2 ? 1 : -1,
      k = Math.floor(i / 2),
      z = 219 + k * 7.7,
      x = highStreet(z) + side * (13 + (k % 3) * 6);
    if (shops.some((s) => Math.hypot(s[1] - x, s[2] - z) < 13)) continue;
    cottage(village, x, z, 6 + (i % 3), 7 + (i % 4), 6.4 + (i % 4), side < 0 ? Math.PI / 2 : -Math.PI / 2);
  }
  for (const args of [
    [-213.5, 279.8, 8, 7.5, 7.1, 1.49],
    [-193, 274, 8, 9.2, 7.9, -1.43],
    [-195.7, 228.2, 7, 7, 6.5, -1.31],
    [-200.7, 203.5, 7.3, 9, 6.4, 0.42],
    [-218, 231, 7.1, 7.5, 7.3, 1.69],
    [-177, 248, 8, 9, 6, 0.16],
  ])
    cottage(village, ...args);
  pave(village, mesh, highStreet, 207, 294, -3.932, 3.92);
  for (const [a, b] of [
    [-238, -210.44],
    [-202.7, -183],
  ])
    pave(village, mesh, (x) => 256 + Math.sin((x + 205) * 0.05) * 2.1, a, b, -3.927, 2.27, true);
  const route = [
    [-202, 210],
    [-182, 182],
    [-183, 139],
    [-174, 92],
    [-143, 43],
    [-117, -3],
    [-84, -27],
    [-48, -27],
  ];
  const path = makeTrail(route, terrainHeight, 1.78);
  path.deleteAttribute('color');
  village.userData.lane = new T.Mesh(
    path,
    new T.MeshStandardMaterial({ map: pathColor, color: 0xaba49b, roughness: 0.9 })
  );
  village.userData.lane.receiveShadow = true;

  // A gravity-sagging festoon over each end of the main street.
  for (const [x0, x1, z, y, sag] of [
    [-214.8, -197.4, 267.41, 3.124, 1.439],
    [-209.1, -190.1, 250.92, 3.46, 1.812],
    [-214, -195, 230.19, 1.814, 1.6],
  ]) {
    const cable = [];
    const count = 32;
    for (let i = 0; i <= count; i++) {
      const t = i / count,
        x = x0 + (x1 - x0) * t,
        h = y - sag * 4 * t * (1 - t);
      const anchor = [x, h, z + t * 1.9];
      if (i) line(village, cable.at(-1), anchor, 0.021, iron);
      cable.push(anchor);
      if (!i || i === count) continue;
      const long = i % 8 === 0;
      const length = long ? 0.434 : 0.113 + 0.093 * (i % 2);
      line(village, anchor, [x, h - length, anchor[2]], 0.013, iron);
      if (long) mesh(village, star, light, x, h - length, anchor[2]).scale.setScalar(0.16);
      else mesh(village, new T.SphereGeometry(0.057, 7, 6), light, x, h - length, anchor[2]);
    }
    for (const [px, py, pz] of [cable[0], cable.at(-1)]) {
      cyl(village, 0.121, py + 4.4, px, (py - 3.6) * 0.5, pz, oak, 8, 0.096);
      cyl(village, 0.137, 0.23, px, py + 0.33, pz, bronze, 8);
    }
  }
  // Golden lights follow the needles of the tall fir in the village square.
  for (let i = 0; i < 101; i++) {
    const t = i / 101,
      a = t * TAU * 6.8,
      r = 2.13 * (1 - t * 0.89);
    mesh(
      village,
      new T.SphereGeometry(0.055, 6, 4),
      light,
      -199.36 + Math.cos(a) * r,
      -2.6 + t * 7.65,
      255.3 + Math.sin(a) * r
    );
  }
  mesh(village, star, light, -199.36, 5.356, 255.3).scale.setScalar(0.405);
  village.userData.chimneys = chimneys;
}

// Slow coal smoke from occupied cottages. Depth testing keeps the wisp
// behind chimneys as the camera crosses the street.
export function chimneySmoke(building, weights) {
  const p = [],
    phase = [];
  const vents = building.userData.chimneys;
  vents.forEach((location, i) => {
    for (let j = 0; j < 15; j++) {
      p.push(...location.toArray());
      phase.push((j / 15 + i * 0.259) % 1, i * 0.72 + j * 1.87);
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
  geo.setAttribute('phase', new T.Float32BufferAttribute(phase, 2));
  const uniforms = { clock: { value: 0 }, focal: { value: 720 }, light: { value: weights } };
  const material = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    transparent: true,
    vertexShader: `
      attribute vec2 phase;
      uniform float clock,focal;
      varying vec2 flow;
      void main(){
        float t=fract(phase.x+clock*.123);
        vec3 p=position+vec3(6.7*t*t+.4*sin(t*7.+phase.y)*t,t*7.,t*sin(t*6.+phase.y));
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=min(200.,focal*(.61+3.41*t)/max(-v.z,.5));
        flow=vec2(t,phase.y);
      }`,
    fragmentShader: `
      uniform vec3 light;
      varying vec2 flow;
      void main(){
        vec2 p=gl_PointCoord-.5;
        float swirl=sin(p.x*19.+flow.y+flow.x*7.)*sin(p.y*12.-flow.y);
        float a=(1.-smoothstep(.04,.487,length(p)+swirl*.046))*smoothstep(.0,.119,flow.x);
        float shade=dot(light,vec3(.69,.34,.083));
        gl_FragColor=vec4(vec3(.88,.918,1.)*shade,a*pow(1.-flow.x,1.27)*.267);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const smoke = new T.Points(geo, material);
  smoke.frustumCulled = false;
  building.add(smoke);
  return (time, eye, focal) => {
    smoke.visible = vents.some((point) => point.distanceToSquared(eye) < 22500);
    uniforms.clock.value = time;
    uniforms.focal.value = focal;
  };
}
