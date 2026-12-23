// Keep visitors in the room and out of tables, benches, and the raised dais.
export const tableCenters = [-11.7, -5.6, 5.6, 11.7];
export const registerDesk = {x: -1.65, z: 8.5};
export const christmasTrees=[{x:-15.5,z:12,r:1.15,h:7},{x:15.5,z:12,r:1.15,h:8},{x:-17,z:-8,r:.65,h:7},{x:17,z:-8,r:.65,h:8},{x:-12,z:-36,r:1.5,h:10},{x:12,z:-36,r:1.5,h:11}];
export function canWalk(x, z, theme='christmas') {
  // The open register rests on a narrow lectern just inside the doors.
  if (Math.abs(x - registerDesk.x) < .91 && Math.abs(z - registerDesk.z) < .74) return false;
  if(theme==='christmas'&&christmasTrees.some(t=>Math.hypot(x-t.x,z-t.z)<t.r+.3))return false;
  if (Math.abs(x) > 16.3 || z < -34 || z > 17.5) return false;
  if (z > -30.8 && z < 7.8 && tableCenters.some(t => Math.abs(x - t) < 2.45)) return false;
  return true;
}
export function moveWithCollision(position, dx, dz, theme='christmas') {
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.2));
  let { x, z } = position;
  for (let i = 0; i < steps; i++) {
    if (canWalk(x + dx / steps, z, theme)) x += dx / steps;
    if (canWalk(x, z + dz / steps, theme)) z += dz / steps;
  }
  return { x, z };
}
