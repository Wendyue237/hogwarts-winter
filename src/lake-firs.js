import * as T from 'three';
import { lake } from './layout.js';
import { rockGrain } from './winter-surfaces.js';

const UP = new T.Vector3(0, 1, 0);
const vector = (x, y, z) => new T.Vector3(x, y, z);
const tau = Math.PI * 2;

// Two small rocky islets lie just off the viewer's shoulder. The camera can
// fly around them. Branches, snow loads, and needles all have their own depth.
export function addLakeFirs(land, compact) {
  let seed = 3259;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const range = (a, b) => a + (b - a) * random();
  const bank = new T.Group();
  bank.name = 'Firs on the skerries';
  bank.rotation.y = Math.atan2(67, 182);
  bank.position.set(60, lake.level, 182);
  land.add(bank);
  const trees = [];
  const time = { value: 0 };
  const rock = new T.MeshStandardMaterial({ color: 0x434451, map: rockGrain, roughness: 0.96 });
  const powder = new T.MeshStandardMaterial({ color: 0xc9d8e9, roughness: 0.98 });
  const stones = new T.IcosahedronGeometry(1, 2);
  const drifts = new T.SphereGeometry(1, 12, 7);
  const bark = new T.Color(0x463e36);
  const ice = new T.Color(0xd9e4ed);
  const shades = [0x112320, 0x142e2a, 0x213a32, 0x253b32, 0x17352b].map((v) => new T.Color(v));
  const tint = new T.Color();
  function makeFir(x, z, height, side) {
    const fir = new T.Group();
    fir.position.set(x, 0, z);
    bank.add(fir);
    const pos = [],
      colors = [],
      flex = [],
      indices = [];
    function vertex(point, color, wind = 0) {
      pos.push(point.x, point.y, point.z);
      colors.push(color.r, color.g, color.b);
      flex.push(wind);
      return pos.length / 3 - 1;
    }
    function stick(a, b, r1, r2, color, w = 0, sides = 5) {
      const axis = b.clone().sub(a).normalize();
      const radial = axis
        .clone()
        .cross(Math.abs(axis.y) > 0.98 ? vector(0, 0, 1) : UP)
        .normalize();
      const tangent = axis.clone().cross(radial);
      const k = pos.length / 3;
      for (let i = 0; i < sides; i++) {
        const angle = (i * tau) / sides;
        const offset = radial.clone().multiplyScalar(Math.cos(angle)).addScaledVector(tangent, Math.sin(angle));
        vertex(a.clone().addScaledVector(offset, r1), color, w);
        vertex(b.clone().addScaledVector(offset, r2), color, w);
        const j = k + i * 2,
          n = k + ((i + 1) % sides) * 2;
        indices.push(j, n, j + 1, n, n + 1, j + 1);
      }
    }
    // A curved, compressed cap of snow follows the tip. Ridges along the
    // underside leave individual sprays of needles visible against the sky.
    function mantle(samples, across, width, w) {
      const sides = 7;
      const rr = [0.22, 0.76, 1, 0.88, 0.66, 0.16];
      for (let row = 0; row < samples.length; row++) {
        const p = samples[row];
        const k = pos.length / 3;
        const r = width * rr[row] * range(0.78, 1.24);
        const base = range(0.84, 1.04);
        for (let j = 0; j < sides; j++) {
          const t = (tau * j) / sides;
          const point = p.clone().addScaledVector(across, r * Math.cos(t));
          const h = Math.sin(t);
          point.y += width * 0.24 + r * (h > 0 ? h * 0.67 : h * 0.29) + width * range(-0.14, 0.11);
          tint.copy(ice).multiplyScalar(base * (0.77 + 0.18 * h));
          vertex(point, tint, w);
          if (!row) continue;
          const a = k + j,
            b = k + ((j + 1) % sides);
          indices.push(a - sides, a, b - sides, b - sides, a, b);
        }
      }
    }
    function spray(start, dir, length, width, weight, snow, detail) {
      const across = dir.clone().cross(UP).normalize();
      const samples = [];
      const sag = length * range(0.12, 0.36);
      const color = shades[Math.floor(random() * shades.length)];
      for (let j = 0; j < 6; j++) {
        const t = j / 5;
        const p = start.clone().addScaledVector(dir, t * length);
        p.y -= sag * t * (1.23 - 0.35 * t);
        samples.push(p);
        if (j && detail) stick(samples[j - 1], p, 0.021 * (1.2 - t), 0.017 * (1.2 - t), bark, weight, 3);
      }
      if (snow) mantle(samples, across, width * range(0.83, 1.15), weight);
      const rows = detail ? (compact ? 8 : 13) : 4;
      for (let j = 0; j < rows; j++) {
        const t = (j + random()) / rows;
        const k = Math.min(4, Math.floor(t * 5));
        const origin = samples[k].clone().lerp(samples[k + 1], t * 5 - k);
        const clump = width * (1 - t * 0.68) * range(0.79, 1.33);
        for (let n = 0; n < (detail ? 5 : 3); n++) {
          const a = ((n + 0.32 * random()) * tau) / 5;
          const bract = origin
            .clone()
            .addScaledVector(across, Math.cos(a) * clump)
            .addScaledVector(dir, 0.18 * length);
          bract.y += Math.sin(a) * clump * 0.58 - clump * 0.43;
          tint.copy(color).multiplyScalar(range(0.63, 1.35));
          const root = vertex(origin, tint, weight);
          const base = vertex(bract, tint, weight);
          const edge = origin
            .clone()
            .lerp(bract, 0.4)
            .addScaledVector(across, clump * 0.265);
          edge.y += clump * range(0.23, 0.46);
          indices.push(root, vertex(edge, tint, weight), base);
          if (!detail) continue;
          for (let m = 0; m < (compact ? 2 : 4); m++) {
            const anchor = origin.clone().lerp(bract, range(0.29, 0.92));
            const end = anchor
              .clone()
              .addScaledVector(dir, clump * range(0.35, 0.77))
              .addScaledVector(across, range(-0.55, 0.55) * clump);
            end.y -= clump * range(0.17, 0.82);
            const rim = anchor.clone().addScaledVector(across, 0.014);
            rim.y += 0.007;
            const first = vertex(anchor, tint, weight);
            vertex(rim, tint, weight);
            vertex(end, tint, weight);
            indices.push(first, first + 1, first + 2);
          }
        }
      }
    }
    function bough(h, angle, length, drop, frost, detail = true, depth = 0) {
      const axis = vector(Math.cos(angle), 0, Math.sin(angle));
      const normal = axis.clone().cross(UP).normalize();
      const nodes = detail ? 11 : 6;
      const scale = Math.min(1, length / 3.6);
      const point = (t) => {
        const p = axis.clone().multiplyScalar(t * length);
        p.y = h - drop * t - 0.19 * scale * Math.sin(t * Math.PI);
        p.z += depth * t * t;
        return p;
      };
      let last = point(0);
      for (let i = 1; i <= nodes; i++) {
        const t = i / nodes;
        const next = point(t);
        stick(last, next, scale * (0.098 * (1 - t) + 0.024), scale * (0.092 * (1 - t) + 0.017), bark, t * 0.53);
        last = next;
        if (i === 1) continue;
        for (const sign of [-1, 1]) {
          const tw = axis
            .clone()
            .multiplyScalar(range(0.46, 1.05))
            .addScaledVector(normal, sign * range(0.46, 1.07));
          tw.y = range(-0.28, 0.23);
          tw.normalize();
          const l = (0.38 + 1.05 * (1 - t)) * scale * range(0.85, 1.21);
          const start = point(t - range(0, 0.059));
          spray(start, tw, l, (0.13 + 0.105 * (1 - t)) * scale, t * 0.69, random() < frost, detail);
          if (detail && i % 2 === 0) {
            const top = axis.clone();
            top.y = range(-0.25, 0.25);
            spray(start, top, 0.73 * scale, 0.202 * scale, t * 0.73, true, detail);
          }
        }
      }
    }
    stick(vector(0, -1, 0), vector(0, height, 0), 0.475, 0.046, bark, 0, 10);
    for (let i = 0; i < 36; i++) {
      const u = (i + 0.3) / 36,
        angle = i * 2.399 + 0.35;
      const reach = (2.86 * (1 - u) + 0.8) * range(0.87, 1.1);
      if (Math.cos(angle) * side > 0.48) continue;
      bough(2 + u * (height - 2), angle, reach, 0.5 + 0.27 * random(), 0.72, false);
    }
    if (side > 0) {
      bough(11.51, -0.15, 6.18, 1.04, 0.87, true, 0.07);
      bough(11.06, -0.125, 5.436, 0.89, 0.96, true);
      bough(10.78, -0.315, 4.255, 1.45, 0.95, true);
      bough(10.57, 0.099, 4.1, 1.18, 0.78, true);
      bough(9.99, -0.03, 3.28, 1.41, 0.81, true);
      bough(9.71, -0.03, 3.925, 1.51, 0.96, true, 0.12);
      bough(9.28, -0.31, 3.1, 1.77, 0.78, true, 0.42);
      bough(8.14, 0.162, 2.23, 1.49, 0.95, true);
      bough(6.4, -0.22, 1.84, 1.22, 0.69, false);
    } else {
      bough(7.73, Math.PI + 0.32, 1.87, 0.97, 0.91, true);
      bough(6.6, Math.PI + 0.04, 2.94, 1.03, 0.85, true);
      bough(6, Math.PI + 0.05, 3.37, 1.16, 0.82, true);
      bough(5.81, Math.PI - 0.15, 3.08, 1.02, 0.78, true);
      bough(5.08, Math.PI + 0.16, 4.02, 1.14, 0.91, true);
      bough(4.82, Math.PI + 0.087, 4.81, 1.19, 0.89, true);
      bough(4.11, Math.PI + 0.2, 5.33, 1.18, 0.97, true);
      bough(3.31, Math.PI - 0.08, 5.85, 0.47, 0.89, true);
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
    geo.setAttribute('flex', new T.Float32BufferAttribute(flex, 1));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const fade = { value: 1 };
    const mat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.93, side: T.DoubleSide });
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.windTime = time;
      shader.uniforms.firVisibility = fade;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float flex;uniform float windTime;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float wave=windTime*1.12+position.x*.71+position.z;
          transformed.y+=sin(wave)*flex*.042;
          transformed.z+=sin(wave*.61)*flex*.055;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float firVisibility;')
        .replace(
          '#include <clipping_planes_fragment>',
          `#include <clipping_planes_fragment>
          if(firVisibility<.999 && fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))>firVisibility)discard;`
        );
    };
    const mesh = new T.Mesh(geo, mat);
    mesh.name = 'Snow-loaded boughs';
    fir.add(mesh);
    for (let j = 0; j < 10; j++) {
      const angle = (tau * j) / 10;
      const r = j === 0 ? 0 : range(1, 2.62);
      const base = new T.Mesh(stones, rock);
      base.position.set(r * Math.cos(angle), -0.28, r * Math.sin(angle));
      base.scale.setScalar(j === 0 ? 2.77 : range(0.95, 1.64));
      base.scale.y *= 0.74;
      base.rotation.y = angle;
      fir.add(base);
      const cap = new T.Mesh(drifts, powder);
      cap.position.copy(base.position);
      cap.position.y += base.scale.y * 0.65;
      cap.scale.set(base.scale.x * 0.83, base.scale.y * 0.42, base.scale.z * 0.77);
      cap.rotation.y = angle;
      fir.add(cap);
    }
    trees.push({ mesh, fade, center: vector(0, 0, 0) });
  }
  makeFir(-7.76, -11.9, 14.13, 1);
  makeFir(7.81, -12.8, 10.15, -1);
  bank.updateMatrixWorld(true);
  for (const tree of trees) tree.mesh.getWorldPosition(tree.center);
  const delta = new T.Vector3(),
    view = new T.Vector3();
  return (camera, t) => {
    time.value = t;
    camera.getWorldDirection(view);
    for (const { mesh, fade, center } of trees) {
      delta.subVectors(center, camera.position);
      const dist = Math.hypot(delta.x, delta.z);
      const lateral = Math.abs(delta.x * view.z - delta.z * view.x);
      // Like a cutaway in a walkthrough: clear foliage only when the camera
      // crosses the trunk's sightline during a close orbit.
      fade.value = Math.max(
        T.MathUtils.smoothstep(dist, 20, 30),
        T.MathUtils.smoothstep(lateral, 3.75, 7.55),
        T.MathUtils.smoothstep(Math.abs(delta.y), 11, 21)
      );
      mesh.visible = fade.value > 0.006;
    }
  };
}
