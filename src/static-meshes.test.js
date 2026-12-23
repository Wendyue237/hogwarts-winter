import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { batchStatic, tileSurface } from './static-meshes.js';
import { createResolutionBudget } from './resolution-budget.js';

test('static batches preserve transforms, seams and source buffers across indexed and flat parts', () => {
  const parent = new T.Group(),
    group = new T.Group(),
    sub = new T.Group();
  parent.position.set(-53, 7, 24);
  group.rotation.y = 0.9;
  sub.rotation.z = 0.6;
  sub.scale.set(3, 2, 0.5);
  parent.add(group);
  group.add(sub);
  const indexed = new T.PlaneGeometry(1, 2),
    material = new T.MeshStandardMaterial();
  const a = new T.Mesh(indexed, material),
    b = new T.Mesh(indexed.toNonIndexed(), material);
  sub.add(a);
  group.add(b);
  b.position.set(1, -5, 1);
  a.rotation.y = 0.8;
  const before = indexed.attributes.position.array.slice();
  group.updateWorldMatrix(true, true);
  function triangles(mesh) {
    const result = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
    return result.applyMatrix4(mesh.matrixWorld).attributes;
  }
  const expected = [a, b].map(triangles);
  batchStatic(group, (root, geo, mat) => root.add(new T.Mesh(geo, mat)));
  assert.equal(group.children.length, 1);
  const merged = group.children[0];
  merged.updateWorldMatrix(true, false);
  assert.equal(merged.geometry.attributes.position.count, 10);
  assert.equal(merged.geometry.index.count, 12);
  assert.deepEqual(indexed.attributes.position.array, before);
  const actual = triangles(merged);
  for (const key of ['position', 'normal', 'uv']) {
    const values = expected.flatMap((t) => Array.from(t[key].array));
    actual[key].array.forEach((x, i) => assert.ok(Math.abs(x - values[i]) < 1e-5));
  }
});

test('large buildings retain their final vertex addresses past the 16-bit limit', () => {
  const group = new T.Group(),
    mat = new T.MeshBasicMaterial();
  const plane = new T.PlaneGeometry(1, 1, 200, 200);
  for (let i = 0; i < 2; i++) group.add(new T.Mesh(plane, mat));
  batchStatic(group, (_, geometry) => {
    assert.ok(geometry.index.array instanceof Uint32Array);
    const i = plane.index.count;
    assert.equal(geometry.index.getX(i), plane.index.getX(0) + plane.attributes.position.count);
    assert.equal(geometry.index.getX(i * 2 - 2), 2 * plane.attributes.position.count - 1);
  });
});

test('resolution reacts to sustained slow frames, ignores a single stall and recovers gradually', () => {
  const budget = createResolutionBudget();
  const sample = (n, ms) => {
    for (let i = 0; i < n; i++) budget.observe(ms);
  };
  sample(150, 16.7);
  budget.observe(459);
  sample(100, 16.7);
  assert.equal(budget.scale, 1);
  sample(220, 44);
  assert.ok(budget.scale < 1 && budget.scale >= 0.66);
  const reduced = budget.scale;
  sample(150, 16.7);
  assert.equal(budget.scale, reduced);
  sample(2200, 16.7);
  assert.equal(budget.scale, 1);
});

test('terrain sectors preserve each triangle, upward winding and shared edge normals inside their local bounds', () => {
  const source = new T.PlaneGeometry(30, 18, 13, 9);
  source.rotateX(-Math.PI / 2);
  const tiles = tileSurface(source, 9, 13, 3, 4, new T.MeshStandardMaterial(), true);
  const faces = (geo) => {
    const keys = [];
    for (let i = 0; i < geo.index.count; i += 3) keys.push(geo.index.array.slice(i, i + 3).join('/'));
    return keys;
  };
  const expected = faces(source).sort();
  const actual = tiles.children.flatMap((t) => faces(t.geometry)).sort();
  assert.deepEqual(actual, expected);
  const p = new T.Vector3();
  for (const tile of tiles.children) {
    const { attributes, index, boundingSphere } = tile.geometry;
    assert.equal(attributes.normal, source.attributes.normal);
    assert.equal(attributes.position, source.attributes.position);
    assert.ok(boundingSphere.radius > 0 && boundingSphere.radius < 9);
    for (const k of index.array)
      assert.ok(
        p.fromBufferAttribute(attributes.position, k).distanceTo(boundingSphere.center) <= boundingSphere.radius + 1e-6
      );
  }
});
