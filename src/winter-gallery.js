import * as T from 'three';

// Eye, subject and vertical lens for each landmark. In the narrow streets an
// unobstructed doorway matters more than fitting the invisible rear facade.
const landmarks = {
  central: [[-3, 25, 60], [17, 26, -7], 48],
  astronomy: [[-2, 27, 71], [-23, 29, 1], 49],
  bell: [[47, 34, -97], [28, 31, -30], 53],
  hall: [[-12, 13, 58], [-33, 13.7, 13], 42],
  courtyard: [[30.94, 3.55, 9.6], [30.13, 6.79, -12], 61],
  bridge: [[8, -18, 65], [5.3, -10.6, 19], 48],
  east: [[72, 20, 61], [45, 21, 10], 49],
  gate: [[47, 5.53, 62], [36, 9.1, 32], 46],
  raven: [[-106, 23, 11], [-44, 27, -19], 53],
  library: [[-33, 71, 100], [-4, 12, -13], 47],
  boathouse: [[-21, -16.8, 83], [-38, -15.48, 48], 42],
  quidditch: [[182, 53, 31], [126, 12, -43], 53],
  hagrid: [[-80, 2.36, -16.1], [-87, 1.77, -33], 42],
  owlery: [[2, 21, -61], [-20, 27.3, -91], 49],
  hogsmeade: [[-203, -1.89, 280], [-206, 1.58, 244], 63],
  broomsticks: [[-205.3, -0.2, 272], [-211.1, 4.61, 250.4], 56],
  honeydukes: [[-205.91, -1, 241.44], [-188, 3.23, 238], 59],
  zonkos: [[-205.12, -1.29, 263.06], [-187.7, 3.02, 260.33], 58],
  hogshead: [[-232.95, -0.49, 281.54], [-235.39, 3.42, 264.1], 61],
  shack: [[-237.45, -0.52, 234.85], [-236.59, 3.23, 217.25], 61],
};
export const hamlet = ['hogsmeade', 'broomsticks', 'honeydukes', 'zonkos', 'hogshead', 'shack'];

// Off-axis perspective keeps the optical centre on the subject even when a
// reading panel occupies the right edge (or the bottom on a phone).
export function detailViewport(camera, panel) {
  const w = innerWidth,
    h = innerHeight;
  const rect = panel.getBoundingClientRect();
  const bottom = rect.width > w * 0.68 && rect.bottom > h * 0.7;
  const right = bottom ? 0 : Math.min(w * 0.53, w - rect.left);
  const headroom = bottom ? (h < 650 ? 57 : 74) : 0;
  const foot = bottom ? Math.min(h - headroom - 75, h - rect.top + 9) : 0;
  camera.setViewOffset(w, h, right * 0.5, (foot - headroom) * 0.5, w, h);
  return { width: (w - right) / w, height: (h - foot - headroom) / h, aspect: (w - right) / (h - foot - headroom) };
}

export function landmarkView(id, area) {
  const [position, target, fov] = landmarks[id];
  const slender = ['central', 'astronomy', 'bell', 'raven', 'owlery', 'gate', 'east'].includes(id);
  const threshold = slender ? 0.54 : hamlet.includes(id) ? 0.74 : 0.96;
  const extra = Math.max(1, threshold / area.aspect);
  const tangent = (Math.tan((fov * Math.PI) / 360) * extra) / area.height;
  const lens = Math.min(99, (Math.atan(tangent) * 360) / Math.PI);
  return { position, target, fov: lens };
}

// The bases are part of the inspection view only. A matte graduated backdrop,
// brass measuring scale and a shadow-catching floor make the silhouettes readable.
export function createModelStage(scene, buildings, landscape) {
  const stage = new T.Group();
  stage.visible = false;
  stage.name = 'Model gallery';
  scene.add(stage);
  const backdrop = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
      fragmentShader: `
      varying vec2 v;
      void main(){
        float l=length((v-vec2(.438,.502))*vec2(1.27,1.04));
        float halo=1.-smoothstep(.03,.87,l);
        vec3 col=mix(vec3(.006,.014,.027),vec3(.126,.194,.268),halo*.95);
        col*=.95+.15*v.y;
        gl_FragColor=vec4(col,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    })
  );
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -9;
  stage.add(backdrop);
  const stand = new T.Group();
  stage.add(stand);
  const dark = new T.MeshStandardMaterial({ color: 0x172435, roughness: 0.72, metalness: 0.36 });
  const brass = new T.MeshStandardMaterial({
    color: 0xc5a16c,
    roughness: 0.33,
    metalness: 0.45,
    emissive: 0x523813,
    emissiveIntensity: 0.52,
  });
  const slate = new T.MeshStandardMaterial({ color: 0x53667a, roughness: 0.61, metalness: 0.21 });
  const floor = new T.MeshStandardMaterial({ color: 0xaebed0, roughness: 0.88 });
  function disk(mat, r, h, y) {
    const m = new T.Mesh(new T.CylinderGeometry(r, r, h, 128), mat);
    m.position.y = y;
    m.receiveShadow = true;
    stand.add(m);
  }
  function ring(r, thickness, y) {
    const m = new T.Mesh(new T.TorusGeometry(r, thickness, 6, 144), brass);
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    stand.add(m);
  }
  disk(dark, 0.983, 0.067, -0.057);
  disk(slate, 1, 0.026, -0.013);
  disk(floor, 0.859, 0.01, 0.001);
  ring(0.982, 0.0031, 0.0009);
  ring(0.866, 0.0034, 0.0009);
  ring(0.986, 0.004, -0.043);
  const graduations = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), brass, 120);
  const dummy = new T.Object3D();
  for (let i = 0; i < 120; i++) {
    const a = (i * Math.PI) / 60;
    dummy.position.set(Math.sin(a) * 0.919, 0.0015, Math.cos(a) * 0.919);
    dummy.rotation.y = a;
    dummy.scale.set(i % 10 ? 0.0031 : 0.008, 0.0029, i % 10 ? (i % 5 ? 0.019 : 0.033) : 0.065);
    dummy.updateMatrix();
    graduations.setMatrixAt(i, dummy.matrix);
  }
  stand.add(graduations);
  const container = landscape.getObjectByName('Village square trees');
  if (container) {
    const trees = container.clone();
    trees.name = 'Model village trees';
    stage.add(trees);
  }
  const bounds = new T.Box3();
  return {
    hide() {
      stage.visible = false;
    },
    display(id, area) {
      stage.visible = true;
      const village = id === 'hogsmeade';
      const trees = stage.getObjectByName('Model village trees');
      if (trees) trees.visible = village;
      bounds.makeEmpty();
      for (const [key, root] of buildings) {
        root.visible = key === id || (village && hamlet.includes(key));
        if (root.visible) bounds.expandByObject(root);
      }
      const size = bounds.getSize(new T.Vector3()),
        center = bounds.getCenter(new T.Vector3());
      const base = id === 'library' ? -0.52 : id === 'hogsmeade' ? -4.17 : bounds.min.y;
      const radius = Math.max(
        size.y * 0.295,
        Math.hypot(size.x, size.z) * (village || id === 'quidditch' ? 0.509 : 0.606)
      );
      stand.position.set(center.x, base - 0.0068 * radius, center.z);
      stand.scale.setScalar(radius);
      const shop = hamlet.includes(id) && !village;
      const angle =
        {
          broomsticks: 0.53,
          honeydukes: -1.12,
          zonkos: -1.89,
          hogshead: 1.17,
          shack: -0.15,
          hall: 0.56,
          bridge: 0.21,
          hagrid: 0.36,
          hogsmeade: 0.27,
        }[id] ?? 0.56;
      const pitch =
        village || id === 'courtyard' || id === 'quidditch' || id === 'library' ? 0.63 : shop ? 0.25 : 0.217;
      const fov = 36;
      const distance =
        Math.max(
          (radius * 1.07) / ((Math.tan((fov * Math.PI) / 360) * area.width * innerWidth) / innerHeight),
          (size.y * 0.61 + radius * Math.sin(pitch) * 0.65) / (Math.tan((fov * Math.PI) / 360) * area.height)
        ) +
        radius * 0.63;
      const target = center.clone();
      target.y = base + (bounds.max.y - base) * 0.45;
      const p = target
        .clone()
        .addScaledVector(
          new T.Vector3(Math.sin(angle) * Math.cos(pitch), Math.sin(pitch), Math.cos(angle) * Math.cos(pitch)),
          distance
        );
      return { position: p.toArray(), target: target.toArray(), fov, radius };
    },
  };
}
