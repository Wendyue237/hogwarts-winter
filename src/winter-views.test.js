import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { highStreet, lake, shoreline, lakeRadius, terrainHeight } from './layout.js';
import { cameraMove, frameView, tourFrame, tourStops } from './winter-views.js';
import { walkPoint } from './walking.js';
import { labelLayout } from './grounds-labels.js';

test('all six moving views clear the terrain and water in portrait and landscape', () => {
  for (const name of tourStops)
    for (const aspect of [0.39, 0.46, 0.5625, 0.75, 1, 1.6, 1.78, 2.4]) {
      const start = frameView(name, aspect);
      const first = tourFrame(name, aspect, 0);
      assert.ok(new Vector3(...first.position).distanceTo(new Vector3(...start.position)) < 1e-6);
      for (let step = 0; step <= 80; step++) {
        const {
          position: [x, y, z],
          fov,
        } = tourFrame(name, aspect, step / 80);
        assert.ok(y - Math.max(lake.level, terrainHeight(x, z)) > 1.5, `${name} at ${aspect}, sample ${step}`);
        assert.ok(fov > 24 && fov < 90);
      }
    }
});

test('lake shots travel smoothly, and the cut through enclosed geometry is fully obscured', () => {
  const frame = (id) => frameView(id, 1.6);
  const origin = frame('overview'),
    lakeShot = frame('lakeside'),
    street = frame('village');
  const eye = new Vector3(...origin.position),
    target = new Vector3(...origin.target);
  const travel = cameraMove(eye, target, origin.fov, lakeShot.position, lakeShot.target, lakeShot.fov, 2, false);
  for (let i = 0; i < 100; i++) {
    const last = eye.clone();
    const { opacity } = travel(0.02);
    assert.equal(opacity, 0);
    assert.ok(eye.distanceTo(last) < 2.01);
    assert.ok(eye.y > lake.level + 1.5);
  }
  const cut = cameraMove(eye, target, lakeShot.fov, street.position, street.target, street.fov, 2, false);
  let covered = false;
  for (let i = 0; i < 60; i++) {
    const last = eye.clone(),
      frame = cut(0.02);
    if (eye.distanceTo(last) > 10) {
      assert.equal(frame.opacity, 1);
      covered = true;
    }
  }
  assert.ok(covered);
  assert.ok(eye.distanceTo(new Vector3(...street.position)) < 1e-8);
  const jump = cameraMove(eye, target, street.fov, origin.position, origin.target, origin.fov, 2, true);
  assert.deepEqual(jump(0), { fov: origin.fov, opacity: 0, complete: true });
});

test('a large walking step cannot cross the orrery or the lamp on the village path', () => {
  const court = walkPoint('courtyard', 30.5, 3, 0, -28);
  assert.ok(court.z > -7 && court.z < -6.5);
  const lamp = walkPoint('village', highStreet(272.8) - 2.48, 275, 0, -15);
  assert.ok(lamp.z > 273.4 && lamp.z < 273.7);
  const edge = walkPoint('village', highStreet(240), 240, 29, 0);
  assert.ok(Math.abs(edge.x - highStreet(edge.z)) <= 3.14);
});

test('lake, shore and terrain agree around all coves, including the angular seam', () => {
  for (let i = 0; i <= 360; i++) {
    const a = (i * Math.PI) / 180,
      r = shoreline(a);
    assert.ok(Math.abs(shoreline(a - 2 * Math.PI) - r) < 1e-9);
    const x = Math.cos(a) * lake.rx * r,
      z = Math.sin(a) * lake.rz * r;
    assert.ok(Math.abs(lakeRadius(lake.x + x, lake.z + z) - 1) < 1e-9);
  }
});

test('clustered map labels fit in a short landscape frame and a narrow portrait frame', () => {
  for (const [w, h] of [
    [568, 320],
    [320, 568],
    [390, 844],
  ]) {
    const pins = Array.from({ length: 6 }, (_, i) => ({
      x: w * 0.5 + Math.cos(i) * 28,
      y: h * 0.46 + Math.sin(i) * 23,
      w: 41,
      h: 14,
      dx: 51,
      dy: -46,
    }));
    const labels = labelLayout(pins, w, h);
    labels.forEach((a, i) => {
      assert.ok(a.x >= a.w && a.x + a.w <= w && a.y >= a.h && a.y + a.h <= h);
      for (const b of labels.slice(0, i))
        assert.ok(Math.abs(a.x - b.x) >= a.w + b.w || Math.abs(a.y - b.y) >= a.h + b.h);
    });
  }
});
