import test from 'node:test';
import assert from 'node:assert/strict';
import { canWalk, moveWithCollision } from './hall-navigation.js';

test('central aisle stays open while table-and-bench footprints block movement', () => {
  assert(canWalk(0, 16)); assert(canWalk(0, -30));
  for (const x of [-11.7, -5.6, 5.6, 11.7]) assert(!canWalk(x, -10));
  const result = moveWithCollision({ x: 0, z: 0 }, 20, 0);
  assert(result.x < 3.2 && result.x > 2.9);
});
test('large movement steps cannot tunnel through the room boundaries', () => {
  assert(moveWithCollision({ x: 0, z: 16 }, 0, -200).z >= -34);
  assert(moveWithCollision({ x: 0, z: 16 }, 100, 0).x <= 16.3);
  assert(moveWithCollision({ x: 0, z: 16 }, 0, 100).z <= 17.5);
});
test('movement along the aisle is unrestricted and diagonal collision permits sliding', () => {
  assert(Math.abs(moveWithCollision({ x: 0, z: 0 }, 0, -5).z + 5) < 1e-9);
  const result = moveWithCollision({ x: 3, z: 0 }, 2, -2);
  assert(result.x < 3.2); assert(Math.abs(result.z + 2) < 1e-9);
});

test('Christmas trees block their footprints only in the Christmas theme',()=>{
  assert(!canWalk(15.5,12,'christmas'));
  assert(canWalk(15.5,12,'classic'));
  assert(canWalk(15.5,12,'halloween'));
  assert(canWalk(0,12,'christmas'));
});
test('large and diagonal steps cannot pass through Christmas trees',()=>{
  const result=moveWithCollision({x:15.5,z:16},0,-6,'christmas');
  assert(result.z>13.4);
  const slide=moveWithCollision({x:15.5,z:14},-3,-3,'christmas');
  assert(slide.x<14 && Math.hypot(slide.x-15.5,slide.z-12)>=1.45);
});

test('a long stride stops at the register while visitors can pass down the center aisle', () => {
  const blocked = moveWithCollision({x: -1.65, z: 16}, 0, -14);
  assert.ok(blocked.z > 9 && blocked.z < 9.5);
  const aisle = moveWithCollision({x: 0, z: 16}, 0, -14);
  assert.ok(Math.abs(aisle.z - 2) < 1e-8);
});
