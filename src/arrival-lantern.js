import * as T from 'three';

// The skiff stays level with the lake. The hand lantern stays within reach as the rider looks around.
export function createArrivalLantern(scene, camera, timber) {
  const wood = new T.MeshStandardMaterial({ color: 0xa58a71, map: timber, roughness: 0.72, side: T.DoubleSide });
  const bronze = new T.MeshStandardMaterial({ color: 0x876239, metalness: 0.62, roughness: 0.38 });
  const warm = new T.MeshBasicMaterial({ color: new T.Color(2.1, 1.25, 0.48), toneMapped: false });
  const glass = new T.MeshStandardMaterial({
    color: 0xf9cf86,
    emissive: 0x904815,
    emissiveIntensity: 0.8,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    roughness: 0.23,
  });
  function mesh(parent, geometry, material, x, y, z) {
    const result = new T.Mesh(geometry, material);
    result.position.set(x, y, z);
    parent.add(result);
    return result;
  }
  const skiff = new T.Group();
  scene.add(skiff);
  const plankColors = [0xc8ac90, 0xa8907d, 0xb5a088, 0x97887a];
  const positions = [],
    colors = [],
    uvs = [];
  function point(z, side, tier) {
    const belly = 0.06 + 0.94 * Math.pow(Math.max(0, 1 - (z / 3.15) ** 2), 0.77);
    return [side * belly * (0.31 + 0.23 * tier), -0.67 + tier * 0.205 + (1 - belly) * 0.38, z];
  }
  for (const side of [-1, 1])
    for (let layer = 0; layer < 4; layer++) {
      const tone = new T.Color(plankColors[layer]);
      for (let section = 0; section < 20; section++) {
        const from = -3.15 + (6.3 * section) / 20,
          to = -3.15 + (6.3 * (section + 1)) / 20;
        const a = point(from, side, layer),
          b = point(to, side, layer);
        const c = point(to, side, layer + 0.97),
          d = point(from, side, layer + 0.97);
        positions.push(...a, ...b, ...c, ...a, ...c, ...d);
        const u0 = from * 0.42,
          u1 = to * 0.42,
          v0 = layer * 0.23,
          v1 = v0 + 0.22;
        uvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
        for (let i = 0; i < 6; i++) colors.push(tone.r, tone.g, tone.b);
      }
    }
  const shell = new T.BufferGeometry();
  shell.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  shell.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  shell.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  shell.computeVertexNormals();
  mesh(
    skiff,
    shell,
    new T.MeshStandardMaterial({ vertexColors: true, map: timber, side: T.DoubleSide, roughness: 0.61 }),
    0,
    0,
    0
  );
  for (const z of [-1.9, -0.55, 1.05]) {
    mesh(skiff, new T.BoxGeometry(point(z, 1, 3)[0] * 2, 0.12, 0.32), wood, 0, -0.04, z);
  }

  function lantern(parent) {
    const group = new T.Group();
    parent.add(group);
    const cap = new T.CylinderGeometry(0.082, 0.125, 0.064, 6);
    mesh(group, cap, bronze, 0, 0.115, 0);
    mesh(group, new T.CylinderGeometry(0.115, 0.078, 0.045, 6), bronze, 0, -0.108, 0);
    mesh(group, new T.CylinderGeometry(0.093, 0.082, 0.19, 6), glass, 0, 0.002, 0);
    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3;
      mesh(
        group,
        new T.CylinderGeometry(0.006, 0.007, 0.2, 5),
        bronze,
        Math.sin(angle) * 0.093,
        0,
        Math.cos(angle) * 0.093
      );
    }
    const handle = mesh(group, new T.TorusGeometry(0.068, 0.009, 5, 20, Math.PI), bronze, 0, 0.13, 0);
    handle.rotation.y = 0.25;
    const wick = mesh(group, new T.SphereGeometry(0.031, 10, 8), warm, 0, -0.028, 0);
    wick.scale.set(0.7, 1.65, 0.7);
    return { group, wick };
  }
  const hand = lantern(camera);
  const signal = lantern(scene);
  signal.group.position.set(-44.94, -21.55, 65);
  signal.group.scale.setScalar(1.8);
  const post = mesh(signal.group, new T.CylinderGeometry(0.04, 0.075, 0.96, 8), wood, 0, -0.62, 0);
  post.receiveShadow = true;
  const light = new T.PointLight(0xffbc72, 4.2, 5);
  // Keep the same shader light count when the ride starts or ends.
  // The lantern meshes can hide, but their scene lights stay allocated.
  camera.add(light);
  const dockGlow = new T.PointLight(0xffbd72, 0, 10);
  scene.add(dockGlow);
  dockGlow.position.copy(signal.group.position);
  let lifted = false,
    amount = 0,
    response = 0;
  function setVisible(visible) {
    skiff.visible = hand.group.visible = signal.group.visible = visible;
    lifted = false;
    amount = response = 0;
    dockGlow.intensity = light.intensity = 0;
  }
  setVisible(false);
  return {
    show: () => setVisible(true),
    hide: () => setVisible(false),
    lift(reduced) {
      lifted = !lifted;
      if (lifted) response = reduced ? 1.2 : 2.7;
      return lifted;
    },
    update(dt, time, onBoat, reduced, heading) {
      skiff.visible = onBoat;
      if (onBoat) {
        skiff.position.copy(camera.position);
        skiff.position.y -= 1.17;
        skiff.rotation.set(0, heading, reduced ? 0 : Math.sin(time * 1.17) * 0.016);
      }
      amount = T.MathUtils.damp(amount, lifted ? 1 : 0, reduced ? 1000 : 5, dt);
      hand.group.position.set(Math.min(0.42, camera.aspect * 0.35), -0.38 + amount * 0.25, -0.98);
      hand.group.rotation.z = reduced ? 0 : Math.sin(time * 1.4) * 0.045;
      hand.wick.scale.y = reduced ? 1.6 : 1.6 + 0.16 * Math.sin(time * 13);
      light.position.copy(hand.group.position);
      light.intensity = 3 + amount * 4;
      response = Math.max(0, response - dt);
      const echo = reduced ? Number(response > 0) : Math.sin((Math.PI * Math.min(response, 2.4)) / 2.4) ** 2;
      signal.wick.scale.setScalar(1.15 + 1.8 * echo);
      dockGlow.intensity = 2 + 55 * echo;
    },
  };
}
