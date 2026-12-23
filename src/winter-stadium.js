import * as T from 'three';
import { grounds } from './layout.js';
import { woodColor, rockGrain } from './winter-surfaces.js';

const TAU = Math.PI * 2;
export function addPitchFlags(root, mesh) {
  const time = { value: 0 },
    colors = [0x7c2934, 0x275549, 0xb49736, 0x304f7a],
    [qx, qy, qz] = grounds.quidditch;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2,
      h = 18 + (i % 3 === 0 ? 2 : 0),
      material = new T.MeshStandardMaterial({ color: colors[i % 4], roughness: 1, side: T.DoubleSide });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.flagTime = time;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float flagTime; varying vec2 flagUV;')
        .replace(
          '#include <begin_vertex>',
          `
          #include <begin_vertex>
          flagUV=uv;
          float phase=uv.x*6.8-flagTime*2.6+modelMatrix[3].x*.37;
          transformed.z+=(sin(phase)*.33+sin(phase*2.1)*.08)*uv.x;
          transformed.y+=sin(uv.x*4.7-flagTime*1.8+modelMatrix[3].z)*.127*uv.x;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 flagUV;')
        .replace(
          '#include <color_fragment>',
          `
          #include <color_fragment>
          float hem=abs(abs(flagUV.y-.5)-.439);
          float gold=1.-smoothstep(.007,.021,hem);
          vec2 p=abs((flagUV-vec2(.33,.5))*vec2(2.29,1.));
          gold=max(gold,1.-smoothstep(.21,.24,length(p)+min(p.x,p.y)*1.79));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.61,.21),gold*.87);
        `
        );
    };
    const geo = new T.PlaneGeometry(3.68, 1.42, 21, 8);
    geo.translate(1.84, 0, 0);
    const { position, uv } = geo.attributes;
    for (let v = 0; v < position.count; v++) {
      const notch = (1 - Math.abs(uv.getY(v) * 2 - 1)) * Math.pow(uv.getX(v), 3);
      position.setX(v, position.getX(v) - 0.95 * notch);
    }
    const flag = mesh(root, geo, material, qx + Math.cos(a) * 26, qy + h + 10.2, qz + Math.sin(a) * 37);
    flag.castShadow = false;
    flag.userData.originalEmissive = material.emissive.clone();
    flag.userData.originalIntensity = material.emissiveIntensity;
  }
  root.userData.update = (t) => (time.value = t);
}

export function buildWinterPitch(g, kit, rand) {
  const { mesh, box, cyl, rod, materials, gable, windowArch } = kit;
  const [qx, qy, qz] = grounds.quidditch;
  const turfCanvas = document.createElement('canvas');
  turfCanvas.width = turfCanvas.height = 512;
  const tc = turfCanvas.getContext('2d');
  tc.fillStyle = '#526c33';
  tc.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 12; i++) {
    tc.fillStyle = i % 2 ? '#718748' : '#627b3e';
    tc.fillRect(0, (i * 512) / 12, 512, 512 / 12);
  }
  for (let i = 0; i < 45000; i++) {
    tc.fillStyle = rand() > 0.5 ? '#e0c87822' : '#172d222b';
    tc.fillRect(rand() * 512, rand() * 512, 0.6 + rand() * 1.3, 1 + rand() * 3);
  }
  const turfTex = new T.CanvasTexture(turfCanvas);
  turfTex.colorSpace = T.SRGBColorSpace;
  turfTex.anisotropy = 8;
  const turf = new T.MeshStandardMaterial({ map: turfTex, roughness: 1 });
  turf.userData.pitch = 'turf';
  const field = mesh(g, new T.CircleGeometry(1, 100), turf, qx, qy + 0.05, qz);
  field.rotation.x = -Math.PI / 2;
  field.scale.set(18, 29, 1);
  function ellipse(rx, rz, y, mat, r = 0.075, from = 0, to = Math.PI * 2) {
    let prev;
    for (let i = 0; i <= 100; i++) {
      const a = from + ((to - from) * i) / 100,
        p = new T.Vector3(qx + Math.cos(a) * rx, y, qz + Math.sin(a) * rz);
      if (prev) rod(g, prev, p, r, mat);
      prev = p;
    }
  }
  ellipse(17, 28, qy + 0.13, materials.snow);
  ellipse(5, 5, qy + 0.15, materials.snow);
  rod(g, new T.Vector3(qx - 17, qy + 0.15, qz), new T.Vector3(qx + 17, qy + 0.15, qz), 0.075, materials.snow);
  for (const end of [-1, 1]) {
    const curve = new T.EllipseCurve(
      0,
      end * 23,
      7,
      4,
      end === 1 ? Math.PI : 0,
      end === 1 ? Math.PI * 2 : Math.PI
    ).getPoints(36);
    for (let i = 1; i < curve.length; i++)
      rod(
        g,
        new T.Vector3(qx + curve[i - 1].x, qy + 0.15, qz + curve[i - 1].y),
        new T.Vector3(qx + curve[i].x, qy + 0.15, qz + curve[i].y),
        0.07,
        materials.snow
      );
  }
  const houseColors = [
    ['#7c2934', '#c7a454'],
    ['#275549', '#b7c5b6'],
    ['#b49736', '#292925'],
    ['#304f7a', '#c5d0d8'],
  ];
  const cloth = houseColors.map(([color, light]) => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 1024;
    const c = canvas.getContext('2d');
    for (let row = 0; row < 10; row++)
      for (let col = 0; col < 2; col++) {
        const x = col * 128,
          y = row * 102.4;
        c.fillStyle = (row + col) % 2 ? color : light;
        c.fillRect(x, y, 128, 103);
        c.strokeStyle = (row + col) % 2 ? light : color;
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x + 46, y + 27);
        c.lineTo(x + 82, y + 27);
        c.lineTo(x + 79, y + 61);
        c.lineTo(x + 64, y + 78);
        c.lineTo(x + 49, y + 61);
        c.closePath();
        c.stroke();
        c.beginPath();
        c.moveTo(x + 64, y + 34);
        c.lineTo(x + 64, y + 62);
        c.moveTo(x + 54, y + 46);
        c.lineTo(x + 74, y + 46);
        c.stroke();
      }
    for (let i = 0; i < 16000; i++) {
      c.fillStyle = rand() > 0.5 ? '#eee2c018' : '#17171922';
      c.fillRect(rand() * 256, rand() * 1024, 1, 2);
    }
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    return new T.MeshStandardMaterial({ map, roughness: 0.98 });
  });
  const houseMats = houseColors.map(([color]) => new T.MeshStandardMaterial({ color, map: woodColor, roughness: 0.9 }));
  const seatMat = new T.MeshStandardMaterial({ color: 0x735d4b, map: woodColor, roughness: 0.95 }),
    frameMat = new T.MeshStandardMaterial({ color: 0x423731, map: woodColor, roughness: 0.92 });
  seatMat.userData.pitch = 'stand';
  function tier(rx, rz, width, height, y) {
    const shape = new T.Shape();
    shape.absellipse(0, 0, rx, rz, 0, Math.PI * 2, false);
    const hole = new T.Path();
    hole.absellipse(0, 0, rx - width, rz - width, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    const geo = new T.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 90 });
    geo.rotateX(-Math.PI / 2);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 3.9, uv.getY(i) / 3.9);
    mesh(g, geo, seatMat, qx, y, qz);
  }
  // A continuous bowl of raised wooden seating joins all twelve house pavilions.
  tier(27, 38, 8, 0.65, qy + 0.1);
  for (let row = 0; row < 10; row++) tier(19.8 + row * 0.72, 30.8 + row * 0.72, 0.75, 0.46, qy + 0.6 + row * 0.49);
  ellipse(27.1, 38.1, qy + 6.2, frameMat, 0.12);
  ellipse(19.2, 30.2, qy + 2, frameMat, 0.1);
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2,
      x = qx + Math.cos(a) * 27,
      z = qz + Math.sin(a) * 38;
    box(g, 0.25, 6, 0.25, x, qy + 3, z, frameMat);
    const panel = box(
      g,
      2.1,
      3,
      0.08,
      qx + Math.cos(a) * 19.1,
      qy + 1.55,
      qz + Math.sin(a) * 30.1,
      cloth[Math.floor(i / 18)]
    );
    panel.rotation.y = -a + Math.PI / 2;
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2,
      x = qx + Math.cos(a) * 26,
      z = qz + Math.sin(a) * 37,
      m = cloth[i % 4],
      h = 18 + (i % 3 === 0 ? 2 : 0);
    box(g, 3.1, h, 3.1, x, qy + h / 2, z, m);
    for (const dx of [-1.58, 1.58])
      for (const dz of [-1.58, 1.58]) box(g, 0.16, h + 0.2, 0.16, x + dx, qy + h / 2, z + dz, frameMat);
    for (let y = 3; y < h; y += 3) box(g, 3.3, 0.14, 3.3, x, qy + y, z, frameMat);
    box(g, 4.7, 0.5, 4.7, x, qy + h, z, frameMat);
    box(g, 4.9, 0.12, 4.9, x, qy + h + 0.28, z, materials.trim);
    for (const dx of [-1.9, 1.9])
      for (const dz of [-1.9, 1.9]) box(g, 0.23, 3.1, 0.23, x + dx, qy + h + 1.8, z + dz, frameMat);
    for (let face = 0; face < 4; face++) {
      const f = new T.Group();
      f.position.set(x, qy + h, z);
      f.rotation.y = (face * Math.PI) / 2;
      g.add(f);
      box(f, 3.8, 0.65, 0.18, 0, 0.7, 2, frameMat);
      for (const xx of [-1.5, -0.75, 0, 0.75, 1.5]) box(f, 0.09, 0.7, 0.12, xx, 1.05, 2, materials.trim);
    }
    const corners = [
      [-2.8, -2.8],
      [2.8, -2.8],
      [2.8, 2.8],
      [-2.8, 2.8],
    ];
    for (let j = 0; j < 4; j++) {
      const p = corners[j],
        n = corners[(j + 1) % 4],
        geo = new T.BufferGeometry();
      geo.setAttribute(
        'position',
        new T.Float32BufferAttribute(
          [x + p[0], qy + h + 3.2, z + p[1], x, qy + h + 8, z, x + n[0], qy + h + 3.2, z + n[1]],
          3
        )
      );
      geo.setAttribute('uv', new T.Float32BufferAttribute([0, 0, 0.5, 1, 1, 0], 2));
      geo.computeVertexNormals();
      mesh(
        g,
        geo,
        j % 2
          ? houseMats[i % 4]
          : new T.MeshStandardMaterial({ color: houseColors[i % 4][1], roughness: 0.9, side: T.DoubleSide })
      );
    }
    rod(g, new T.Vector3(x, qy + h + 7, z), new T.Vector3(x, qy + h + 11, z), 0.055, materials.gold);
  }
  for (const end of [-1, 1])
    for (let i = -1; i <= 1; i++) {
      const x = qx + i * 4.5,
        y = qy + [11, 15, 12.5][i + 1],
        z = qz + end * 22;
      rod(g, new T.Vector3(x, qy, z), new T.Vector3(x, y - 1.6, z), 0.14, materials.gold);
      mesh(g, new T.TorusGeometry(1.65, 0.14, 10, 40), materials.gold, x, y, z);
      cyl(g, 0.35, 0.3, x, qy + 0.15, z, materials.gold, 12);
    }
  // Small seated silhouettes give the terraces scale without obscuring their structure.
  const crowdMats = [0x443939, 0x253d37, 0x3a4256, 0x6c5838, 0x71615a].map(
    (color) => new T.MeshStandardMaterial({ color, roughness: 1 })
  );
  const headMat = new T.MeshStandardMaterial({ color: 0x9b8370, roughness: 1 });
  for (let i = 0; i < 280; i++) {
    const row = 1 + Math.floor(rand() * 8),
      a = rand() * Math.PI * 2;
    if (Math.abs(Math.sin(a * 12)) < 0.16) continue;
    const x = qx + Math.cos(a) * (19.8 + row * 0.72),
      z = qz + Math.sin(a) * (30.8 + row * 0.72),
      y = qy + 1.1 + row * 0.49;
    mesh(g, new T.ConeGeometry(0.19, 0.65, 5), crowdMats[i % 5], x, y + 0.28, z);
    mesh(g, new T.SphereGeometry(0.17, 6, 5), headMat, x, y + 0.72, z);
  }
  finishGrounds(g, kit, frameMat);
  // Two gate pavilions and radial stairs provide visible routes into the seating bowl.
  for (const side of [-1, 1]) {
    const x = qx + side * 30;
    box(g, 5, 5, 7, x, qy + 2.5, qz);
    gable(g, 6, 8, 3, x, qy + 5, qz);
    windowArch(g, 2.7, 4.2, x, qy, qz + 3.54, 0, false);
    for (let k = 0; k < 11; k++) {
      box(g, 2.2, 0.5, 1, x - side * k * 0.53, qy + 0.25 + k * 0.47, qz + 5, seatMat);
    }
  }
}

// The tiers and the turf have their own UVs, but the wind and the thaw
// operate in metres, so the frost continues across seams between mesh parts.
export function dressStands(material) {
  const turf = material.userData.pitch === 'turf';
  material.customProgramCacheKey = () => (turf ? 'winter-turf' : 'winter-stands');
  material.onBeforeCompile = (shader) => {
    shader.uniforms.pitchGrain = { value: rockGrain };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 pitchPosition; varying float upward;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\npitchPosition=position; upward=normal.y;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `
      #include <common>
      varying vec3 pitchPosition;
      varying float upward;
      uniform sampler2D pitchGrain;
    `
      )
      .replace(
        '#include <color_fragment>',
        `
      #include <color_fragment>
      vec2 lawn=(pitchPosition.xz-vec2(${grounds.quidditch[0]}.,${grounds.quidditch[2]}.));
      float eddy=texture2D(pitchGrain,lawn*.153).r;
      float grain=texture2D(pitchGrain,lawn*.84).g;
      float blow=texture2D(pitchGrain,lawn*vec2(.032,.092)+.117*eddy).g;
      vec3 frost=vec3(.71,.81,.94)*(.76+.32*grain);
      ${
        turf
          ? `
        float border=length(lawn/vec2(18.,29.));
        float streaks=texture2D(pitchGrain,lawn*vec2(.83,.123)+.131*grain).r;
        float ice=smoothstep(.857,1.07,border+(streaks-.62)*.34+(blow-.61)*.53);
        float dust=smoothstep(.682,.862,grain*.54+streaks*.24+eddy*.22);
        vec3 grass=diffuseColor.rgb*vec3(.51,.675,.83)*(.68+.52*streaks);
        grass=mix(grass,vec3(.24,.297,.224),.113);
        diffuseColor.rgb=mix(grass,frost,clamp(.053+ice+(.24+.26*ice)*dust,0.,1.));
      `
          : `
        float angle=atan(lawn.x,lawn.y);
        float rough=sin(angle*53.+pitchPosition.y*3.4);
        float cover=smoothstep(.467,.642,.41*eddy+.59*blow+rough*.061+(grain-.56)*.64);
        diffuseColor.rgb=mix(diffuseColor.rgb,frost,cover*.89*smoothstep(.48,.93,upward));
      `
      }
    `
      );
  };
}

function finishGrounds(g, kit, frame) {
  const { box, cyl, mesh, rod, materials: m } = kit;
  const [qx, qy, qz] = grounds.quidditch;
  const wick = new T.MeshBasicMaterial({ color: new T.Color(4.7, 1.94, 0.58), toneMapped: false });
  const trim = new T.MeshStandardMaterial({ color: 0x765434, map: woodColor, roughness: 0.9 });
  const pt = (a, x, z, h) => new T.Vector3(qx + Math.cos(a) * x, qy + h, qz + Math.sin(a) * z);
  const span = (a, b, r, mat = frame) => rod(g, a, b, r, mat);
  for (let i = 0; i < 72; i++) {
    const a = (i * TAU) / 72,
      b = ((i + 1) * TAU) / 72;
    const pole = (angle, h) => pt(angle, 27.16, 38.13, h);
    span(pole(a, 5.92), pole(b, 5.92), 0.113, trim);
    span(pole(a, 6.26), pole(b, 6.26), 0.079, m.snow);
    span(pole(a, 0.29), pole(b, 0.29), 0.157, trim);
    span(pole(a, 3.07), pole(b, 3.07), 0.116, trim);
    span(pole(a, 0.29), pole(b, 3.12), 0.093, trim);
    span(pole(b, 3.12), pole(a, 5.91), 0.093, trim);
    const top = pt(a, 19.19, 30.19, 3.053);
    span(top, pt(b, 19.19, 30.19, 3.053), 0.128, trim);
    span(pt(a, 19.19, 30.19, 3.154), pt(b, 19.19, 30.19, 3.154), 0.068, m.snow);
    if (i % 3 !== 1) continue;
    const { x, y, z } = pole(a, 6.3);
    cyl(g, 0.075, 1.26, x, y + 0.55, z, frame, 7);
    cyl(g, 0.25, 0.15, x, y + 1.12, z, m.gold, 6);
    cyl(g, 0.153, 0.466, x, y + 1.37, z, wick, 6, 0.22);
    cyl(g, 0.317, 0.334, x, y + 1.73, z, frame, 6, 0.03);
    cyl(g, 0.255, 0.223, x, y + 1.84, z, m.snow, 6, 0.02);
  }
  for (let j = 0; j < 12; j++) {
    const a = (j * TAU) / 12,
      h = 18 + (j % 3 === 0 ? 2 : 0);
    const { x, y, z } = pt(a, 26, 37, h);
    const tower = new T.Group();
    tower.position.set(x, y, z);
    g.add(tower);
    const apex = new T.Vector3(0, 8, 0);
    for (const side of [-1, 1]) {
      for (const dz of [-1, 1]) {
        const base = new T.Vector3(side * 2.8, 3.2, dz * 2.8);
        rod(tower, base, apex, 0.089, trim);
        rod(tower, base.clone().add(new T.Vector3(0, 0.091, 0)), apex, 0.051, m.snow);
        rod(
          tower,
          new T.Vector3(1.52 * side, -2.1, 1.52 * dz),
          new T.Vector3(2.25 * side, -0.21, 2.25 * dz),
          0.115,
          trim
        );
      }
    }
    for (let k = 0; k < 4; k++) {
      const face = new T.Group();
      face.rotation.y = k * Math.PI * 0.5;
      tower.add(face);
      box(face, 5.68, 0.26, 0.16, 0, 3.18, 2.754, frame);
      box(face, 5.76, 0.102, 0.265, 0, 3.34, 2.774, m.snow);
      box(face, 4.72, 0.081, 0.33, 0, 0.385, 2.33, m.snow);
      box(face, 4.26, 0.135, 0.265, 0, 1.467, 2, trim);
      box(face, 4.26, 0.058, 0.273, 0, 1.558, 2, m.snow);
      for (const side of [-1, 1]) {
        rod(face, new T.Vector3(side * 1.91, 1.88, 1.9), new T.Vector3(side * 0.87, 3.14, 1.9), 0.106, trim);
        for (let level = -3; level > -h + 2; level -= 3) {
          box(face, 0.21, 0.108, 0.104, side * 1.34, level, 1.665, m.gold);
        }
      }
      box(face, 3.51, 0.149, 0.19, 0, -0.61, 1.588, m.gold);
      box(face, 3.58, 0.067, 0.195, 0, -0.49, 1.588, m.snow);
    }
    cyl(tower, 0.043, 0.69, 0, 3.1, 0, m.gold, 7);
    cyl(tower, 0.37, 0.273, 0, 2.777, 0, frame, 8, 0.16);
    cyl(tower, 0.218, 0.626, 0, 2.344, 0, wick, 8, 0.273);
    cyl(tower, 0.345, 0.132, 0, 2.04, 0, m.gold, 8);
    cyl(tower, 0.51, 1.03, 0, 7.95, 0, m.gold, 8, 0.104);
    mesh(tower, new T.SphereGeometry(0.157, 10, 7), m.gold, 0, 11.1, 0);
  }
  // Inset lacquer and collars around each goal, with a lip of snow on top.
  for (const side of [-1, 1])
    for (let i = -1; i <= 1; i++) {
      const x = qx + i * 4.5,
        y = qy + [11, 15, 12.5][i + 1],
        z = qz + side * 22;
      for (const r of [1.49, 1.776]) mesh(g, new T.TorusGeometry(r, 0.036, 6, 48), trim, x, y, z);
      for (let k = 0; k < 12; k++) {
        const a = (k * TAU) / 12;
        const b = box(g, 0.084, 0.34, 0.334, x + 1.65 * Math.cos(a), y + 1.65 * Math.sin(a), z, m.gold);
        b.rotation.z = a + Math.PI * 0.5;
      }
      mesh(g, new T.TorusGeometry(1.798, 0.063, 6, 32, 2.341), m.snow, x, y + 0.009, z).rotation.z = 0.37;
      for (const yy of [y - 1.98, y - 2.29, qy + 0.77, qy + 1.14, qy + 1.38]) cyl(g, 0.201, 0.157, x, yy, z, trim, 12);
      cyl(g, 0.45, 1.06, x, qy + 0.54, z, frame, 8, 0.196);
      cyl(g, 0.495, 0.132, x, qy + 0.16, z, m.gold, 12);
    }
}
