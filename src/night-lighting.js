import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { castleStairs, highStreet, grounds, stairTurns } from './layout.js';

// All the brass frames are one batch. The second batch shares one HDR light
// material and the third draws a soft halo at the actual wick of each lamp.
export function createNightLighting(scene) {
  const group = new T.Group();
  group.name = 'Lantern walk';
  scene.add(group);
  const brass = new T.MeshStandardMaterial({ color: 0x594635, metalness: 0.55, roughness: 0.47 });
  const fire = new T.MeshBasicMaterial({ color: new T.Color(6, 2.55, 0.68), toneMapped: false });
  const iron = [],
    wicks = [],
    centers = [];
  function lamp(x, y, z, scale = 1) {
    function piece(parts, bottom, top, h, level, sides = 6, dx = 0, dz = 0) {
      const geo = new T.CylinderGeometry(top * scale, bottom * scale, h * scale, sides);
      geo.translate(x + dx * scale, y + scale * level, z + dz * scale);
      parts.push(geo);
    }
    piece(iron, 0.13, 0.085, 1.58, 0.77);
    piece(iron, 0.22, 0.18, 0.15, 0.075);
    piece(iron, 0.15, 0.27, 0.17, 1.56);
    piece(wicks, 0.196, 0.232, 0.5, 1.87);
    for (let i = 0; i < 6; i++)
      piece(
        iron,
        0.019,
        0.016,
        0.55,
        1.87,
        4,
        Math.sin((i * Math.PI) / 3) * 0.223,
        Math.cos((i * Math.PI) / 3) * 0.223
      );
    piece(iron, 0.32, 0.27, 0.1, 2.14);
    piece(iron, 0.285, 0.03, 0.28, 2.314);
    piece(iron, 0.047, 0.011, 0.22, 2.47);
    centers.push(x, y + 1.87 * scale, z);
  }
  for (let i = 0; i <= 4; i++) for (const z of [16.7, 21.3]) lamp(-8 + 6.75 * i, 1.12, z, 1.17);
  for (let x = 21; x <= 49; x += 7) lamp(x, 1, 26.8);
  lamp(32, 1, 36.5, 1.32);
  lamp(40, 1, 36.5, 1.32);
  for (let j = 1; j < castleStairs.length; j++) {
    const a = new T.Vector3(...castleStairs[j - 1]),
      b = new T.Vector3(...castleStairs[j]);
    if (a.y === b.y) continue;
    const count = a.distanceTo(b) > 12 ? 3 : 1;
    for (let k = 0; k < count; k++) {
      const p = a.clone().lerp(b, (k + 0.5) / count);
      lamp(p.x, p.y - 0.052, p.z + 1.154, 1.03);
    }
  }
  for (const x of [-45.4, -30.6]) for (const z of [58, 64, 70]) lamp(x, -23.63, z, 0.87);
  for (const x of [-38.4, -29.7]) lamp(x, 0.18, 25.8, 1.21);
  for (const x of [-44.1, -31.9]) lamp(x, -24, 55.3, 1.15);
  for (const z of [5.3, -2.8, -13.5, -22.5]) for (const x of [26.05, 35.37]) lamp(x, 0.916, z, 1.16);
  for (const x of [25.2, 30.8]) lamp(x, 0.72, -25.4, 1.45);
  const villageLamps = [];
  for (let i = 0; i < 10; i++) {
    const z = 216 + i * 7.1 + (i === 6 ? 3.58 : 0);
    const x = highStreet(z) + (i % 2 ? 4.1 : -4.1) - (i === 8 ? 1.62 : 0);
    lamp(x, -3.96, z, 1.36);
    villageLamps.push([x, -0.85, z, 47, 12]);
  }
  for (const [parts, material] of [
    [iron, brass],
    [wicks, fire],
  ]) {
    const result = new T.Mesh(mergeGeometries(parts), material);
    result.receiveShadow = material === brass;
    group.add(result);
    for (const geo of parts) geo.dispose();
  }
  const points = new T.BufferGeometry();
  points.setAttribute('position', new T.Float32BufferAttribute(centers, 3));
  const uniforms = { phase: { value: 0 }, heat: { value: 1 }, size: { value: 1 } };
  const material = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    uniforms,
    vertexShader: `
      uniform float phase, size;
      varying float pulse;
      void main() {
        pulse=.95+.055*sin(phase*3.5+position.x*3.1+position.z);
        vec4 v=modelViewMatrix*vec4(position,1.);
        gl_PointSize=clamp(4.5*size/max(-v.z,.2),3.,210.);
        v.z+=.28;
        gl_Position=projectionMatrix*v;
      }`,
    fragmentShader: `
      varying float pulse;uniform float heat;
      void main(){
        float r=length(gl_PointCoord-.5);
        float lum=(exp(-14.*r)+.084*exp(-6.*r))*(1.-smoothstep(.3,.5,r));
        gl_FragColor=vec4(vec3(1.,.445,.12)*heat,lum*pulse);
      }`,
  });
  group.add(new T.Points(points, material));
  const castleLights = [
    [-34, 5, 27, 90, 15],
    [-23, 9, 10, 128, 21],
    [36, 4, 38, 85, 17],
    [5, 4, 19, 62, 19],
    [-38, -19, 54, 110, 18],
    [-39, -12, 40, 72, 15],
    [28, 39, -30, 85, 10],
  ];
  // At the pier cut, borrow the lighting slots for the far towers.
  const stairLights = [
    castleLights[0],
    ...stairTurns.map(({ lamp }) => [...lamp, 10.8, 6.9]),
    castleLights[4],
    castleLights[5],
    castleLights[1],
  ];
  const courtyardLights = [
    [30.5, 3.24, -9.5, 109, 12],
    [28, 4.8, -24.1, 128, 13],
    [26, 2.91, 5.35, 59, 11],
    [35.33, 2.91, 5.35, 59, 11],
    [26.05, 2.91, -3, 72, 14],
    [35.37, 2.91, -3, 81, 14],
    [33, 3.75, -16, 85, 14],
  ];
  const hutLights = [
    [-83, 0.73, -30.42, 18.7, 6.88],
    [-89, 0.56, -29.7, 6, 11],
    [-84, 2.42, -38, 18, 7.32],
    ...castleLights.slice(3),
  ];
  const pitchLights = Array.from({ length: 7 }, (_, i) => {
    const a = (i * Math.PI) / 3,
      [x, y, z] = grounds.quidditch;
    return i === 6 ? [x, y + 23, z, 520, 48] : [x + Math.cos(a) * 20.2, y + 9, z + Math.sin(a) * 29.6, 295, 26];
  });
  const villageLights = [...villageLamps.slice(4), [-211, 0.27, 254, 28, 11]];
  // Seven reusable sources serve all three neighbourhoods. The lights remain
  // attached while inspecting a model, preventing a new shader permutation.
  const lights = castleLights.map(() => {
    const light = new T.PointLight(0xffad5d, 0, 15);
    scene.add(light);
    return light;
  });
  return {
    update(t, isolated, weights, camera, renderer, onFoot) {
      group.visible = !isolated;
      const { x, y, z } = weights;
      const strength = 0.29 * x + 0.67 * y + z;
      uniforms.phase.value = t;
      uniforms.heat.value = 0.94 + 1.14 * strength;
      uniforms.size.value = (renderer.domElement.height * 0.5) / Math.tan((camera.fov * Math.PI) / 360);
      fire.color.setRGB(7.6, 3.42, 0.82).multiplyScalar(0.84 + strength * 0.37);
      const p = camera.position;
      const street = p.x < -105 && p.z > 125;
      const court = p.x > 19 && p.x < 48 && p.z < 20 && p.z > -36 && p.y < 24;
      const hut = p.x < -62 && p.z < -5 && p.z > -72 && p.y < 22;
      const sources = onFoot
        ? stairLights
        : street
          ? villageLights
          : p.x > 87 && p.z < 51
            ? pitchLights
            : court
              ? courtyardLights
              : hut
                ? hutLights
                : castleLights;
      for (let i = 0; i < lights.length; i++) {
        const [lx, ly, lz, power, radius] = sources[i],
          light = lights[i];
        light.position.set(lx, ly, lz);
        light.intensity = isolated
          ? 0
          : power * (court ? 0.38 + strength * 0.83 : street ? 0.29 + strength * 0.82 : strength);
        light.distance = radius;
      }
    },
  };
}
