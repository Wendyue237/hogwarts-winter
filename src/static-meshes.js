import * as T from 'three';

// The same lancet, box or pillar may appear at hundreds of transforms. Copy
// directly into the destination buffers, preserving its indices and UV seams.
// Only non-interleaved, rigid architectural meshes belong in these batches.
function join(parts, inverse) {
  let vertices = 0,
    indices = 0,
    indexed = false;
  for (const { geometry } of parts) {
    vertices += geometry.attributes.position.count;
    indices += geometry.index?.count ?? geometry.attributes.position.count;
    indexed ||= !!geometry.index;
  }

  const result = new T.BufferGeometry();
  const layout = Object.entries(parts[0].geometry.attributes);
  for (const [key, attr] of layout) {
    const values = new attr.array.constructor(vertices * attr.itemSize);
    result.setAttribute(key, new T.BufferAttribute(values, attr.itemSize, attr.normalized));
  }

  const elements = indexed ? (vertices < 65536 ? new Uint16Array(indices) : new Uint32Array(indices)) : null;
  const model = new T.Matrix4(),
    normal = new T.Matrix3();
  let base = 0,
    dest = 0;
  for (const part of parts) {
    model.multiplyMatrices(inverse, part.matrixWorld);
    normal.getNormalMatrix(model);
    const { attributes, index } = part.geometry;
    for (const [key, attr] of layout) {
      const source = attributes[key];
      const start = base * attr.itemSize;
      const slice = result.attributes[key].array.subarray(start, start + source.array.length);
      slice.set(source.array);
      if (key === 'position') new T.BufferAttribute(slice, 3).applyMatrix4(model);
      if (key === 'normal') new T.BufferAttribute(slice, 3).applyNormalMatrix(normal);
    }
    if (elements) {
      const count = index?.count ?? attributes.position.count;
      for (let i = 0; i < count; i++) elements[dest++] = base + (index ? index.array[i] : i);
    }
    base += attributes.position.count;
  }
  if (elements) result.setIndex(new T.BufferAttribute(elements, 1));
  return result;
}

// Bake child transforms in the parent's local space. Keeping the root intact
// lets a door, a room prop or an entire building continue to move as one.
export function batchStatic(group, emit) {
  group.updateWorldMatrix(true, true);
  const inverse = group.matrixWorld.clone().invert();
  const buckets = new Map();
  group.traverse((part) => {
    if (!part.isMesh) return;
    let parts = buckets.get(part.material);
    if (!parts) buckets.set(part.material, (parts = []));
    parts.push(part);
  });
  group.clear();
  for (const [material, parts] of buckets) emit(group, join(parts, inverse), material);
  return group;
}

// Preserve the normals of the continuous surface at every boundary. Only
// the index buffers are partitioned, so vertices at a seam are shared by the
// neighbouring sectors. Each cell contributes two consecutive triangles.
export function tileSurface(grid, rows, columns, rowTiles, columnTiles, material, receivesShadow = false) {
  const group = new T.Group();
  const source = grid.index.array;
  const position = grid.attributes.position;
  const corner = new T.Vector3();
  const split = (i, n, total) => Math.floor((i * total) / n);
  for (let y = 0; y < rowTiles; y++) {
    const firstRow = split(y, rowTiles, rows),
      endRow = split(y + 1, rowTiles, rows);
    for (let x = 0; x < columnTiles; x++) {
      const first = split(x, columnTiles, columns);
      const width = split(x + 1, columnTiles, columns) - first;
      const tile = new T.BufferGeometry();
      for (const [name, attribute] of Object.entries(grid.attributes)) tile.setAttribute(name, attribute);
      const ids = new source.constructor(6 * width * (endRow - firstRow));
      for (let r = firstRow; r < endRow; r++) {
        const k = (r * columns + first) * 6;
        ids.set(source.subarray(k, k + 6 * width), 6 * width * (r - firstRow));
      }
      tile.setIndex(new T.BufferAttribute(ids, 1));
      // Three's default computeBoundingSphere considers every attribute,
      // including vertices outside this tile. Bound just its own indices.
      const bounds = (tile.boundingBox = new T.Box3());
      for (let k = 0; k < ids.length; k++) bounds.expandByPoint(corner.fromBufferAttribute(position, ids[k]));
      tile.boundingSphere = bounds.getBoundingSphere(new T.Sphere());
      const patch = new T.Mesh(tile, material);
      patch.receiveShadow = receivesShadow;
      group.add(patch);
    }
  }
  return group;
}
