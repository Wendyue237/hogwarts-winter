import test from 'node:test';
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import { destinations, placePortal } from './portals.js';
import { frameView } from './winter-views.js';

test('the seven entrances remain separately hittable when the Great Hall and classroom project together', () => {
  // Use the opening shot, including the two formerly overlapping doors.
  for (const [w, h] of [
    [320, 568],
    [390, 844],
    [568, 320],
    [680, 710],
    [1024, 768],
    [1366, 840],
  ]) {
    const view = frameView('overview', w / h);
    const camera = new PerspectiveCamera(view.fov, w / h, 0.12, 1800);
    camera.position.set(...view.position);
    camera.lookAt(...view.target);
    camera.updateMatrixWorld();
    const size = 44,
      half = size / 2;
    const occupied = [];
    const doors = [...destinations].sort((a, b) => Number(b.id === 'hall') - Number(a.id === 'hall'));
    for (const door of doors) {
      const p = new Vector3(...door.point).project(camera);
      const x = ((1 + p.x) * w) / 2,
        y = ((1 - p.y) * h) / 2;
      const pin = placePortal(x, y, size, w, h, occupied);
      assert.ok(pin, door.id + ' is missing at ' + w + ' × ' + h);
      const rect = { left: pin.x - half, right: pin.x + half, top: pin.y - half, bottom: pin.y + half };
      assert.ok(rect.left >= 0 && rect.right <= w && rect.top >= 0 && rect.bottom <= h);
      for (const other of occupied) {
        assert.ok(
          rect.left >= other.right || rect.right <= other.left || rect.top >= other.bottom || rect.bottom <= other.top
        );
      }
      occupied.push(rect);
    }
  }
});

test('a portal near the navigation moves to a free edge without detaching across the screen', () => {
  const controls = [{ left: 16, top: 62, right: 280, bottom: 108 }];
  const door = placePortal(253, 112, 44, 390, 844, controls);
  assert.ok(door.y - 22 >= controls[0].bottom);
  assert.equal(door.x, 253);
  assert.deepEqual(placePortal(200, 260, 44, 390, 844, controls), { x: 200, y: 260 });
  assert.equal(placePortal(200, 260, 44, 390, 844, [{ left: 0, top: 0, right: 390, bottom: 500 }]), null);
});
