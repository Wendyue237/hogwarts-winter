import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Original sculpted miniatures: recognisable costumes rather than scanned actors.
export function createProfessor(kind) {
  const root = new T.Group(), body = new T.Group(), head = new T.Group(), arms = [];
  root.add(body, head); head.position.y = 2.58;
  const snape = kind === 'snape';
  const material = (color, roughness = .8, metalness = 0) => new T.MeshStandardMaterial({ color, roughness, metalness });
  const robe = material(snape ? 0x171923 : 0x737888);
  const lining = material(snape ? 0x292a35 : 0x9a9bad);
  const skin = material(snape ? 0xc6b1a2 : 0xd0b4a0), hair = material(snape ? 0x11151c : 0xd4d1ca);
  const dark = material(0x1b1719), trim = material(0xb9b2a0, .4, .55);
  const sphere = new T.SphereGeometry(1, 16, 12), box = new T.BoxGeometry(1, 1, 1);
  function mesh(g, geo, mat, p, s = [1, 1, 1]) { const m = new T.Mesh(geo, mat); m.position.set(...p); m.scale.set(...s); m.castShadow = m.receiveShadow = true; g.add(m); return m; }
  const ball = (g, mat, p, s) => mesh(g, sphere, mat, p, s);
  function rod(g, a, b, r, mat) { const v = new T.Vector3(...b).sub(new T.Vector3(...a)), m = mesh(g, new T.CylinderGeometry(r, r, v.length(), 10), mat, a); m.position.addScaledVector(v, .5); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); return m; }
  function tube(g, pts, r, mat) { return mesh(g, new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 20, r, 6, false), mat, [0, 0, 0]); }
  function batch(g) {
    g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), groups = new Map();
    g.traverse(o => { if (!o.isMesh) return; const geo = o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)); const list = groups.get(o.material) || []; list.push(geo); groups.set(o.material, list); });
    g.clear(); for (const [mat, geos] of groups) { mesh(g, mergeGeometries(geos.map(g => g.index ? g.toNonIndexed() : g)), mat, [0, 0, 0]); geos.forEach(g => g.dispose()); }
  }
  // Long robes have a shaped waist, shoulders and irregular vertical pleats.
  const profile = [[.63, .08], [.64, .2], [.52, .8], [.36, 1.35], [.34, 1.7], [.49, 2.15], [.3, 2.35], [.15, 2.41]];
  const dress = new T.LatheGeometry(profile.map(([x, y]) => new T.Vector2(x, y)), 64), pos = dress.attributes.position;
  for (let i = 0; i < pos.count; i++) { const a = Math.atan2(pos.getZ(i), pos.getX(i)), y = pos.getY(i), fold = 1 + Math.sin(a * 14 + y * .25) * .055 + Math.sin(a * 23) * .018; pos.setXYZ(i, pos.getX(i) * fold, y, pos.getZ(i) * fold * .67); } dress.computeVertexNormals();
  mesh(body, dress, robe, [0, 0, 0]);
  // Open cape panels drape from shoulders to the hem.
  for (const side of [-1, 1]) {
    const panel = new T.PlaneGeometry(.7, 2.2, 12, 20), p = panel.attributes.position;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), x = p.getX(i); p.setXYZ(i, side * (.42 + x * (1.15 - y * .2)), y + 1.22, -.12 - Math.abs(x) * .5 + .06 * Math.sin(x * 25 + y)); } panel.computeVertexNormals();
    const capeMat = lining.clone(); capeMat.side = T.DoubleSide; mesh(body, panel, capeMat, [0, 0, 0]);
    ball(body, dark, [side * .23, .1, .2], [.19, .1, .32]);
  }
  mesh(body, new T.CylinderGeometry(.15, .2, .26, 16), robe, [0, 2.36, 0]);
  ball(head, skin, [0, 0, 0], [.245, .335, .225]);
  ball(head, skin, [0, -.035, .222], [.065, .115, snape ? .13 : .095]);
  for (const side of [-1, 1]) {
    ball(head, skin, [side * .236, -.035, 0], [.053, .094, .055]);
    ball(head, dark, [side * .095, .055, .211], [.031, .014, .012]);
    const brow = ball(head, hair, [side * .09, .104, .208], [.066, .016, .013]); brow.rotation.z = side * (snape ? .2 : -.08);
  }
  tube(head, [[-.055, -.148, .197], [0, -.155, .215], [.055, -.148, .197]], .008, dark);
  if (snape) {
    // Parted straight hair leaves the forehead and face exposed.
    for (const side of [-1, 1]) for (let i = 0; i < 7; i++) {
      const a = .65 + i * .29;
      tube(head, [[side * .035, .306, -.015], [side * .22, .24, .12 - i * .04], [side * .27, -.03, Math.cos(a) * .14], [side * (.26 + i * .009), -.49, -.035 - i * .025]], .025, hair);
    }
    for (let i = 0; i < 13; i++) ball(body, dark, [0, 2.28 - i * .103, .235], [.033, .033, .024]);
  } else {
    for (const side of [-1, 1]) {
      const lens = mesh(head, new T.TorusGeometry(.072, .008, 6, 24), trim, [side * .09, .028, .233]); lens.scale.y = .65;
      rod(head, [side * .16, .03, .23], [side * .23, .015, -.025], .008, trim);
    }
    rod(head, [-.018, .04, .245], [.018, .04, .245], .007, trim);
    {
      for (const side of [-1,1]) for(let i=0;i<6;i++) tube(head,[[side*.17,.27,-.04],[side*.265,.02,-.06],[side*.26,-.45,-.13],[side*(.24+i*.01),-.72,-.05-i*.025]],.028,hair);
      // Overlapping tapering locks keep the beard soft and asymmetric.
      for(let i=0;i<13;i++) {const x=(i-6)*.028; tube(head,[[x,-.13,.175],[x*1.25,-.35,.28],[x*.8+.015*Math.sin(i),-.64,.27],[x*.35,-.95+Math.abs(x)*1.1,.19]],.035,hair);}
      for(const side of [-1,1])tube(head,[[0,-.08,.28],[side*.085,-.11,.28],[side*.17,-.18,.2]],.026,hair);
      mesh(head,new T.CylinderGeometry(.22,.27,.18,32),lining,[0,.33,-.02]);
      for(let i=0;i<2;i++)mesh(head,new T.TorusGeometry(.252,.012,6,32),trim,[0,.27+i*.1,-.02]).rotation.x=Math.PI/2;
      for(const side of [-1,1])tube(body,[[side*.2,2.22,.24],[side*.25,1.7,.24],[side*.37,.7,.3],[side*.46,.16,.35]],.012,trim);
    }
  }
  for (const side of [-1, 1]) {
    const arm = new T.Group(); arm.position.set(side * .43, 2.15, 0); body.add(arm);
    const stirring=snape&&side===1, elbow=stirring?-.2:-.47, wrist=stirring?.08:-.63;
    rod(arm, [0,0,0], [side*.13,elbow,.13], .145, robe);
    rod(arm, [side*.13,elbow,.13], [side*.1,wrist,.48], .16, robe);
    ball(arm,skin,[side*.1,wrist-.01,.53],[.09,.07,.15]);
    for(let i=0;i<4;i++)ball(arm,skin,[side*.1+(i-1.5)*.037,wrist-.02,.64],[.018,.028,.09]);
    if(stirring)rod(arm,[side*.1,wrist-.04,.66],[side*.1,-.36,1.05],.018,trim);
    // Detach for batching: the two arms remain independently animated.
    root.attach(arm); arms.push(arm); batch(arm);
  }
  batch(body); batch(head);
  const armRest = arms.map(a=>a.rotation.clone());
  return { root, update(t) { head.rotation.y = Math.sin(t*.36+(snape?1:0))*.07; head.rotation.x = (snape?.075:0)+Math.sin(t*.48)*.014; arms.forEach((a,i)=>{a.rotation.copy(armRest[i]);a.rotation.x=Math.sin(t*(snape?.9:.45)+i)*.035;a.rotation.z=Math.sin(t*(snape?.9:.3)+i)*.025;}); } };
}
