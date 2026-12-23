import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lake } from './layout.js';
import { woodColor } from './winter-surfaces.js';

// Local coordinates: the bow points to -Z. Every hull has a shallow keel,
// sprung gunwales and a raised stem. The lantern and its reflection travel
// with the same transform, even when the rest of the scene is paused.
export function createLakeBoats(parent) {
  const boats = [];
  const timber = new T.MeshStandardMaterial({ map: woodColor, color: 0x936746, roughness: 0.67, side: T.DoubleSide });
  // The light from each bow lantern falls on its own hull. Bake the
  // attenuation in boat space instead of adding six global point lights.
  const lanternPower = { value: 1 };
  timber.onBeforeCompile = (shader) => {
    shader.uniforms.lanternPower = lanternPower;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying float lightFalloff;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nlightFalloff=exp(-1.48*distance(position,vec3(0.,1.2,-2.86)));'
      );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float lightFalloff;uniform float lanternPower;')
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.48,.132)*lightFalloff*lanternPower;'
      );
  };
  const rim = new T.MeshStandardMaterial({ color: 0x9d8059, roughness: 0.54, metalness: 0.25 });
  const iron = new T.MeshStandardMaterial({ color: 0x3f3530, roughness: 0.46, metalness: 0.5 });
  const wool = new T.MeshStandardMaterial({ color: 0x26252b, roughness: 0.96 });
  const light = new T.MeshBasicMaterial({ color: new T.Color(8, 3.6, 0.75) });
  const template = new T.Group();
  const buckets = new Map();
  function add(geo, mat, x = 0, y = 0, z = 0) {
    geo.translate(x, y, z);
    if (!buckets.has(mat)) buckets.set(mat, []);
    buckets.get(mat).push(geo.index ? geo.toNonIndexed() : geo);
  }
  function rail(a, b, r, mat) {
    const start = new T.Vector3(...a),
      end = new T.Vector3(...b);
    const length = start.distanceTo(end);
    const middle = start.clone().lerp(end, 0.5);
    const geo = new T.CylinderGeometry(r, r, length + 0.014, 6);
    geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), end.sub(start).normalize()));
    add(geo, mat, ...middle.toArray());
  }
  function hull(u, side, tier) {
    const fullness = Math.pow(1 - u * u, 0.82);
    return [side * (0.048 + fullness * (0.42 + 0.57 * tier)), tier * 0.76 - 0.52 + (1 - fullness) * 0.42, u * 3.16];
  }
  for (const side of [-1, 1]) {
    const positions = [],
      uv = [];
    for (let j = 0; j < 6; ++j)
      for (let k = 0; k < 22; ++k) {
        const a = k / 11 - 1,
          b = (k + 1) / 11 - 1;
        const low = j / 6,
          high = (j + 1) / 6;
        for (const [u, t] of [
          [a, low],
          [b, low],
          [a, high],
          [a, high],
          [b, low],
          [b, high],
        ]) {
          positions.push(...hull(u, side, t));
          uv.push(u * 1.55, t);
        }
        if (j === 5) rail(hull(a, side, 1), hull(b, side, 1), 0.053, rim);
        if (j === 3) rail(hull(a, side, 0.62), hull(b, side, 0.62), 0.023, iron);
      }
    const planks = new T.BufferGeometry();
    planks.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
    planks.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    planks.computeVertexNormals();
    add(planks, timber);
    rail([0, -0.04, side * 3.13], [0, 0.76, side * 3.21], 0.083, iron);
    rail([side * 0.72, 0.24, -0.86], [side * 1.1, 0.34, 1.8], 0.038, rim);
  }
  for (const z of [-1.65, -0.6, 0.8, 1.74])
    add(new T.BoxGeometry(1.82 - 0.22 * z * z, 0.105, 0.31), timber, 0, 0.065, z);
  // Seated, hooded silhouettes give scale when seen from the moving skiff.
  for (const [x, z, turn] of [
    [-0.38, -0.58, 0.18],
    [0.4, -0.58, -0.09],
    [0.05, 0.85, 0.16],
  ]) {
    const cloak = new T.CylinderGeometry(0.195, 0.34, 0.59, 9);
    cloak.scale(0.94, 1, 0.9);
    cloak.rotateX(-0.12);
    add(cloak, wool, x, 0.42, z);
    const hood = new T.SphereGeometry(0.21, 10, 8);
    hood.scale(0.91, 1.18, 1);
    hood.rotateY(turn);
    add(hood, wool, x, 0.857, z - 0.076);
    add(new T.TorusGeometry(0.184, 0.043, 5, 10).rotateX(Math.PI * 0.5), iron, x, 0.728, z - 0.046);
    for (const side of [-1, 1])
      rail([x + side * 0.155, 0.63, z - 0.02], [x + side * 0.217, 0.35, z - 0.21], 0.085, wool);
  }
  rail([0, 0.17, -2.49], [0, 1.54, -2.49], 0.038, iron);
  rail([0, 1.46, -2.49], [0, 1.46, -2.95], 0.033, iron);
  rail([0, 1.23, -2.48], [0, 1.46, -2.75], 0.023, iron);
  add(new T.CylinderGeometry(0.127, 0.115, 0.27, 6), light, 0, 1.197, -2.864);
  add(new T.CylinderGeometry(0.031, 0.181, 0.115, 6), iron, 0, 1.38, -2.864);
  add(new T.CylinderGeometry(0.164, 0.104, 0.08, 6), iron, 0, 1.029, -2.864);
  for (const [mat, geos] of buckets) {
    const part = new T.Mesh(mergeGeometries(geos), mat);
    part.receiveShadow = true;
    template.add(part);
    for (const g of geos) g.dispose();
  }
  const route = [
    [-32.5, 78, 0.35],
    [-23, 85, 0.51],
    [-9, 92, 0.71],
    [10, 105, 0.92],
    [37, 102, 1.08],
    [68, 103, 1.24],
  ];
  for (const [i, [x, z, a]] of route.entries()) {
    const boat = template.clone();
    boat.position.set(x, lake.level + 0.19, z);
    boat.rotation.order = 'YXZ';
    boat.rotation.y = a;
    parent.add(boat);
    boats.push({ boat, x, z, a, i });
  }
  return {
    setLight({ x, y, z }) {
      lanternPower.value = 2.7 * x + 5.2 * y + 7 * z;
    },
    update(t) {
      for (const { boat, x, z, a, i } of boats) {
        const swell = t * 0.91 + i * 1.38;
        boat.position.y = lake.level + 0.18 + Math.sin(swell) * 0.052;
        boat.position.x = x + Math.sin(0.112 * t + i) * 0.58;
        boat.position.z = z + Math.cos(0.14 * t + i) * 0.85;
        boat.rotation.z = Math.sin(swell * 0.77) * 0.027;
        boat.rotation.x = Math.cos(swell * 0.82) * 0.021;
        boat.rotation.y = a + Math.sin(t * 0.095 + i) * 0.047;
      }
    },
  };
}
