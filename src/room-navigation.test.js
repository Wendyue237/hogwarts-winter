import test from 'node:test';
import assert from 'node:assert/strict';
import { canWalkRoom, moveInRoom } from './room-navigation.js';
const bounds = { minX: -10, maxX: 10, minZ: -12, maxZ: 12 };
const sofa = { minX: -3, maxX: 3, minZ: -3, maxZ: -1 };
test('a long step cannot cross furniture', () => {
  const p = moveInRoom({ x: 0, z: 3 }, 0, -12, bounds, [sofa]);
  assert.ok(p.z >= -1 && p.z < -.8);
});
test('walking into a sofa still allows sliding along its edge', () => {
  const p = moveInRoom({ x: 0, z: -.9 }, 2, -2, bounds, [sofa]);
  assert.ok(p.x > 1.9 && p.z >= -1);
});
test('rectangular room walls stop movement on either axis', () => {
  const p = moveInRoom({ x: 9, z: 11 }, 10, 10, bounds, []);
  assert.ok(p.x <= 10 && p.z <= 12);
});
test('Ravenclaw circular wall blocks a diagonal beyond the tower radius', () => {
  const circle = { ...bounds, radius: 11.8 };
  assert.equal(canWalkRoom(9, 9, circle, []), false);
  const p = moveInRoom({ x: 7, z: 7 }, 12, 12, circle, []);
  assert.ok(Math.hypot(p.x, p.z) <= 11.8);
});
