import * as T from 'three';
import { christmasTrees, tableCenters } from './hall-navigation.js';

export function createHallFestivities(scene, register) {
  const dummy = new T.Object3D(),
    people = [];
  const robe = new T.MeshStandardMaterial({ color: 0x202129, roughness: 0.94 });
  const skin = new T.MeshStandardMaterial({ roughness: 0.8 });
  const hairMat = new T.MeshStandardMaterial({ roughness: 0.9 });
  const bodies = new T.InstancedMesh(new T.CylinderGeometry(0.24, 0.37, 0.83, 10), robe, 54);
  const legs = new T.InstancedMesh(new T.CylinderGeometry(0.09, 0.11, 0.65, 8), robe, 108);
  const heads = new T.InstancedMesh(new T.SphereGeometry(0.18, 12, 8), skin, 54);
  const hair = new T.InstancedMesh(new T.SphereGeometry(0.185, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.58), hairMat, 54);
  const arms = new T.InstancedMesh(new T.CapsuleGeometry(0.085, 0.42, 3, 8), robe, 108);
  const scarves = new T.InstancedMesh(
    new T.BoxGeometry(0.12, 0.5, 0.07),
    new T.MeshStandardMaterial({ roughness: 0.9 }),
    54
  );
  const cups = new T.InstancedMesh(
    new T.CylinderGeometry(0.07, 0.045, 0.15, 8),
    new T.MeshStandardMaterial({ color: 0xb99a61, metalness: 0.65, roughness: 0.35 }),
    54
  );
  for (const m of [bodies, legs, heads, hair, arms, scarves, cups]) {
    scene.add(m);
    m.castShadow = m.receiveShadow = true;
  }
  tableCenters.forEach((x, house) => {
    for (const side of [-1, 1])
      for (const z of [-26, -23, -15, -12, -4, 0])
        people.push({ x: x + side * 1.95, y: 0.94, z, angle: (-side * Math.PI) / 2, house });
  });
  for (let i = 0; i < 6; i++) people.push({ x: -10 + i * 4, y: 1.65, z: -42.8, angle: 0, house: i % 4 });
  function put(m, i, x, y, z, sx = 1, sy = 1, sz = 1, angle = 0) {
    dummy.position.set(x, y, z);
    dummy.scale.set(sx, sy, sz);
    dummy.rotation.set(0, angle, 0);
    dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix);
  }
  for (const [i, p] of people.entries()) {
    put(bodies, i, p.x, p.y + 0.38, p.z, 1, 1, 1, p.angle);
    for (const side of [-1, 1])
      put(
        legs,
        i * 2 + (side === 1 ? 1 : 0),
        p.x + Math.cos(p.angle) * side * 0.15 + Math.sin(p.angle) * 0.17,
        p.y - 0.44,
        p.z - Math.sin(p.angle) * side * 0.15 + Math.cos(p.angle) * 0.17
      );
    heads.setColorAt(i, new T.Color([0xd5ad89, 0xb88762, 0x80563e, 0xc29473][i % 4]));
    hair.setColorAt(i, new T.Color([0x28201d, 0x563923, 0xb0915b, 0x67422c][i % 4]));
    put(scarves, i, p.x + Math.sin(p.angle) * 0.24, p.y + 0.57, p.z + Math.cos(p.angle) * 0.24, 1, 1, 1, p.angle);
    scarves.setColorAt(i, new T.Color([0x315544, 0x822e2d, 0xb0923e, 0x345576][p.house]));
  }
  function updatePeople(t) {
    for (const [i, p] of people.entries()) {
      const turn = p.angle + Math.sin(t * 0.4 + i * 2) * 0.15;
      put(heads, i, p.x, p.y + 1.01, p.z, 1, 1.15, 1, turn);
      put(hair, i, p.x, p.y + 1.06, p.z, 1, 1.12, 1, turn);
      for (const side of [-1, 1]) {
        const lift = side === 1 ? Math.max(0, Math.sin(t * 0.6 + i * 1.3)) * 0.18 : 0,
          x = p.x + Math.cos(p.angle) * side * 0.28 + Math.sin(p.angle) * 0.13,
          z = p.z - Math.sin(p.angle) * side * 0.28 + Math.cos(p.angle) * 0.13;
        put(arms, i * 2 + (side === 1 ? 1 : 0), x, p.y + 0.5 + lift, z, 1, 1, 1, p.angle);
        if (side === 1) put(cups, i, x, p.y + 0.82 + lift, z);
      }
    }
    for (const m of [heads, hair, arms, cups]) m.instanceMatrix.needsUpdate = true;
  }
  updatePeople(0);
  const trees = [],
    decor = new T.Group();
  scene.add(decor);
  const leaf = new T.MeshStandardMaterial({ color: 0x254737, roughness: 1 });
  const red = new T.MeshStandardMaterial({ color: 0x9d2028, metalness: 0.3, roughness: 0.35 });
  const gold = new T.MeshStandardMaterial({ color: 0xc8a158, metalness: 0.55, roughness: 0.35 });
  const lampMat = new T.MeshBasicMaterial({ color: new T.Color(3.7, 1.8, 0.45), toneMapped: false });
  christmasTrees.forEach(({ x, z, r, h }, index) => {
    const tree = register(
      new T.Group(),
      '圣诞树',
      '层叠的常青枝叶、红金饰球和暖色灯串装点礼堂。魔法雪花在触及长桌前消散。'
    );
    trees.push(tree);
    for (let k = 0; k < 7; k++) {
      const mesh = new T.Mesh(new T.ConeGeometry(r * (1 - k * 0.115), h * 0.32, 16), leaf);
      mesh.position.set(x, 1 + k * h * 0.105, z);
      mesh.castShadow = true;
      tree.add(mesh);
    }
    const balls = new T.InstancedMesh(new T.SphereGeometry(0.085, 8, 6), index % 2 ? red : gold, 55),
      lights = new T.InstancedMesh(new T.SphereGeometry(0.035, 6, 4), lampMat, 85);
    tree.add(balls, lights);
    for (const [m, count] of [
      [balls, 55],
      [lights, 85],
    ])
      for (let i = 0; i < count; i++) {
        const f = i / count,
          a = i * 2.4,
          radius = r * (1 - f) * 0.88;
        put(m, i, x + Math.cos(a) * radius, 0.65 + f * h * 0.83, z + Math.sin(a) * radius);
      }
    const star = new T.Mesh(new T.OctahedronGeometry(0.22), gold);
    star.position.set(x, h * 0.91, z);
    tree.add(star);
  });
  // Festooned spruce ropes hang from the columns. Branch tips, berries and
  // glass lights share three draws, including their true oblique silhouette.
  const needles = 16,
    sections = 7 * 2,
    steps = 41;
  const fronds = new T.InstancedMesh(new T.ConeGeometry(1, 1, 5), leaf, sections * steps * needles);
  const ornaments = new T.InstancedMesh(new T.SphereGeometry(0.125, 9, 6), red, sections * 6);
  const lamps = new T.InstancedMesh(new T.SphereGeometry(0.052, 7, 5), lampMat, sections * 14);
  decor.add(fronds, ornaments, lamps);
  const upward = new T.Vector3(0, 1, 0),
    direction = new T.Vector3();
  let needle = 0;
  for (let section = 0; section < sections; section++) {
    const side = section < 7 ? -1 : 1;
    const origin = -40 + 8 * (section % 7);
    const height = (t) => 12.36 - 6.8 * t * (1 - t);
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1),
        z = origin + t * 8,
        y = height(t);
      for (let j = 0; j < needles; j++) {
        const angle = j * 2.4 + 3.3 * i;
        const x = Math.cos(angle),
          dy = Math.sin(angle),
          r = 0.14 + 0.084 * Math.sin(i * 12.3 + j * 11.81);
        direction.set(x, dy, (t > 0.5 ? -1 : 1) * 1.07).normalize();
        dummy.position.set(side * 15.64 + x * r, y + dy * r, z);
        dummy.quaternion.setFromUnitVectors(upward, direction);
        dummy.scale.set(0.075, 0.33 + r, 0.08);
        dummy.updateMatrix();
        fronds.setMatrixAt(needle, dummy.matrix);
        fronds.setColorAt(needle, new T.Color().setScalar(0.55 + 2 * r + (j % 3) * 0.17));
        needle++;
      }
    }
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6;
      put(ornaments, section * 6 + i, side * 15.37, height(t) - 0.23, origin + 8 * t);
    }
    for (let i = 0; i < 14; i++) {
      const t = (i + 0.5) / 14;
      put(lamps, section * 14 + i, side * 15.28, height(t) + 0.19 * Math.cos(i * 2.2), origin + 8 * t);
    }
  }
  const ice = new T.InstancedMesh(
    new T.ConeGeometry(0.075, 0.75, 6),
    new T.MeshStandardMaterial({ color: 0xc5e1e5, transparent: true, opacity: 0.62, roughness: 0.2 }),
    48
  );
  decor.add(ice);
  for (let i = 0; i < 48; i++) {
    dummy.position.set(i < 24 ? -16 : 16, 17.5, -38 + (i % 24) * 2.2);
    dummy.rotation.set(Math.PI, 0, 0);
    dummy.scale.setScalar(0.6 + (i % 5) * 0.2);
    dummy.updateMatrix();
    ice.setMatrixAt(i, dummy.matrix);
  }
  const positions = new Float32Array(1200 * 3);
  for (let i = 0; i < 1200; i++) {
    positions[i * 3] = Math.sin(i * 41) * 16;
    positions[i * 3 + 1] = 4 + ((i % 97) / 97) * 25;
    positions[i * 3 + 2] = -42 + ((i % 113) / 113) * 59;
  }
  const snowGeo = new T.BufferGeometry();
  snowGeo.setAttribute('position', new T.BufferAttribute(positions, 3));
  const snowMat = new T.PointsMaterial({
    color: 0xddeeff,
    size: 0.065,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  snowMat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace(
      'void main() {',
      'varying float snowFade; void main() { snowFade=smoothstep(4.,7.,position.y);'
    );
    s.fragmentShader = s.fragmentShader
      .replace('void main() {', 'varying float snowFade; void main() {')
      .replace('#include <opaque_fragment>', 'diffuseColor.a*=snowFade;\n#include <opaque_fragment>');
  };
  const snow = new T.Points(snowGeo, snowMat);
  decor.add(snow);
  return {
    setTheme(theme) {
      decor.visible = theme === 'christmas';
      trees.forEach((g) => (g.visible = decor.visible));
    },
    update(t) {
      updatePeople(t);
      for (let i = 0; i < 1200; i++) {
        positions[i * 3 + 1] = 4 + ((((i % 97) / 97) * 25 - ((t * 0.65) % 25) + 25) % 25);
        positions[i * 3] = Math.sin(i * 41) * 16 + Math.sin(t * 0.3 + i) * 0.12;
      }
      snowGeo.attributes.position.needsUpdate = true;
    },
  };
}
