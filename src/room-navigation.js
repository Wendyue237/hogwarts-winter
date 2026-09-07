export function canWalkRoom(x, z, bounds, obstacles) {
  if (x < bounds.minX || x > bounds.maxX || z < bounds.minZ || z > bounds.maxZ) return false;
  if (bounds.radius && x * x + z * z > bounds.radius * bounds.radius) return false;
  return !obstacles.some(o => x > o.minX && x < o.maxX && z > o.minZ && z < o.maxZ);
}
export function moveInRoom(position, dx, dz, bounds, obstacles) {
  let { x, z } = position;
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .15));
  for (let i = 0; i < steps; i++) {
    if (canWalkRoom(x + dx / steps, z, bounds, obstacles)) x += dx / steps;
    if (canWalkRoom(x, z + dz / steps, bounds, obstacles)) z += dz / steps;
  }
  return { x, z };
}
