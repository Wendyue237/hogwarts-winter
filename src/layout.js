// Reference-derived geography: north is -Z; the Black Lake lies south of the castle.
export const lake = { x: 0, z: 124, rx: 166, rz: 124, level: -25 };
export const placements = {
  central: [17, 0, -7],
  astronomy: [-8, 0, 9],
  bell: [11, 0, -25],
  hall: [-11, 0, 7],
  east: [20, 0, 0],
  courtyard: [36, 0, 3],
  gate: [36, 0, 6],
};
export const grounds = {
  bridge: { start: [-8, 0.9, 19], end: [19, 0.9, 19] },
  boathouse: [-38, -24.1, 49],
  ravenclaw: [-44, 0, -19],
  quidditch: [126, 2, -43],
  hagrid: [-83, -1, -35],
  owlery: [-20, 13, -91],
  slytherin: [-22, -30, 34],
  hogsmeade: [-202, -4, 250],
};
export const highStreet = (z) => -202 + Math.sin(z * 0.045) * 5;
export const views = {
  overview: { position: [60, -20, 182], target: [-7, 9.24, 0], fov: 31.2 },
  lakeside: { position: [-44, -22.5, 122], target: [-17, 3.1, 8], fov: 48 },
  map: { position: [-55, 400, 440], target: [-70, -2, 105] },
  village: { position: [-203, -1.89, 280], target: [-206, 1.58, 244], fov: 63 },
  courtyard: { position: [32, 2.9, 10.2], target: [28, 11, -16], fov: 66 },
  flight: { position: [96, 52, 119], target: [4, 15, 0], fov: 42 },
};
export function placedPoint(id, point) {
  return point.map((v, i) => v + (placements[id]?.[i] || 0));
}
const smooth = (a, b, x) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Both the reflective surface and the height field use these coves. Keep the
// deep north inlet under the bridge, with lower, tree-lined southern shores.
export function shoreline(a) {
  const bay = (angle, width) => Math.exp(((Math.cos(a - angle) - 1) * 2) / (width * width));
  const curve =
    1 +
    0.088 * Math.sin(a * 3 + 0.2) +
    0.069 * Math.cos(a * 5 + 0.5) +
    0.053 * Math.cos(a * 9 + 2.22) +
    0.028 * Math.sin(a * 19 + 0.62) +
    0.013 * Math.sin(a * 29) +
    0.119 * bay(1.78, 0.29) -
    0.198 * bay(0.62, 0.25) -
    0.15 * bay(-0.54, 0.25) -
    0.138 * bay(2.75, 0.18) -
    0.247 * bay(1.23, 0.21);
  const north = bay(-Math.PI / 2, 0.67);
  return north + (1 - north) * Math.min(1.18, Math.max(0.71, curve));
}
export function lakeRadius(x, z) {
  const u = (x - lake.x) / lake.rx,
    v = (z - lake.z) / lake.rz;
  return Math.hypot(u, v) / shoreline(Math.atan2(v, u));
}
export function lakeBed(x, z, height) {
  const r = lakeRadius(x, z);
  if (r >= 1.26) return height;
  const bank = smooth(0.917, 1.04, r);
  const floor = lake.level - 14 + Math.sin(x * 0.11) * 1.3 + Math.cos(z * 0.08);
  const shelf = Math.max(lake.level + 4 + terrainNoise(x * 0.031, z * 0.045) * 8, height);
  const edge = smooth(1.09, 1.26, r);
  return (1 - bank) * floor + bank * ((1 - edge) * shelf + height * edge);
}
function hash(x, z) {
  return Math.abs((Math.sin(x * 127.1 + z * 311.7) * 43758.5453) % 1);
}
export function terrainNoise(x, z) {
  const ix = Math.floor(x),
    iz = Math.floor(z),
    u = smooth(0, 1, x - ix),
    v = smooth(0, 1, z - iz);
  return (
    (hash(ix, iz) * (1 - u) + hash(ix + 1, iz) * u) * (1 - v) +
    (hash(ix, iz + 1) * (1 - u) + hash(ix + 1, iz + 1) * u) * v
  );
}
// Stone flights run across the cliff. A separate flat landing reverses the
// direction at each turn, leaving headroom and space for the handrails.
export const castleStairs = [
  [-34, 0.6, 24],
  [-34, 0.6, 28.75],
  [-52, -5.86, 28.75],
  [-52, -5.86, 32.94],
  [-29.4, -12.16, 32.94],
  [-29.4, -12.16, 36.92],
  [-51.4, -18.66, 36.92],
  [-51.4, -18.66, 41.63],
  [-44.69, -23.9, 41.63],
  [-44.69, -23.9, 44.5],
];
// The wayposts sit above the rail, opposite the direction of approach.
// Both the lantern mesh and the light use the same mounting coordinates.
export const stairTurns = [6, 4, 2].map((index) => {
  const [x, y, edge] = castleStairs[index];
  const direction = Math.sign(castleStairs[index - 1][0] - x),
    z = edge - 1.194;
  return { x, y, z, direction, lamp: [x - 0.83 * direction, y + 2.017, z + 0.423] };
});
export function stairDistance(x, z) {
  return Math.min(
    ...castleStairs.slice(1).map((b, i) => {
      const a = castleStairs[i],
        dx = b[0] - a[0],
        dz = b[2] - a[2],
        t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz)));
      return Math.hypot(x - a[0] - dx * t, z - a[2] - dz * t);
    })
  );
}
export function terrainHeight(x, z) {
  const r = Math.hypot(x, z),
    mount = Math.min(1, Math.max(0, (r - 145) / 290));
  let h = lakeBed(
    x,
    z,
    -31 +
      terrainNoise(x * 0.018, z * 0.018) * 19 +
      terrainNoise(x * 0.06, z * 0.06) * 5 +
      mount * (40 + terrainNoise(x * 0.008, z * 0.008) * 105)
  );
  // Broad northern grounds connect both headlands; a southern cleft stays below the bridge.
  const north = (1 - smooth(-18, -5, z)) * (1 - smooth(104, 145, Math.abs(x))) * smooth(-170, -130, z);
  h = h * (1 - north) + (-0.7 + terrainNoise(x * 0.025, z * 0.025) * 4) * north;
  for (const [cx, cz, rx, rz] of [
    [-31, 0, 32, 35],
    [35, 0, 31, 40],
  ]) {
    const a = Math.atan2((z - cz) / rz, (x - cx) / rx),
      edge = 1 + 0.025 * Math.sin(a * 7) + 0.018 * Math.sin(a * 13);
    const radius = Math.hypot((x - cx) / rx, (z - cz) / rz) / edge,
      f = 1 - smooth(0.91, 1.13, radius);
    h = h * (1 - f) + (-0.4 + Math.sin(x * 0.33) * Math.cos(z * 0.27) * 0.12) * f;
  }
  const cut = smooth(9, 17, z) * (1 - smooth(26, 38, z)) * smooth(-7.82, -3, x) * (1 - smooth(13, 19, x));
  h -= Math.max(0, h + 31) * cut;
  const pitchRadius = Math.hypot((x - grounds.quidditch[0]) / 35, (z - grounds.quidditch[2]) / 46);
  const pitch = 1 - smooth(1, 1.61 + 0.51 * terrainNoise(x * 0.031, z * 0.024), pitchRadius);
  h = h * (1 - pitch) + 2 * pitch;
  const hill = Math.exp(-((x + 20) ** 2 + (z + 91) ** 2) / 420);
  h += hill * 12;
  const hut = 1 - smooth(1, 1.35, Math.hypot((x + 88) / 22, (z + 33) / 17));
  h = h * (1 - hut) - hut;
  // A shelf at the cliff foot carries the boat landing above the waterline.
  const shelf = 1 - smooth(0.8, 1.2, Math.hypot((x + 38) / 12, (z - 46) / 10));
  h = h * (1 - shelf) - 24.1 * shelf;
  // A long sloping valley behind the village, rather than a cylindrical cut.
  const village = 1 - smooth(1, 2.16, Math.hypot((x + 202) / 58, (z - 250) / 51));
  h = h * (1 - village) - 4 * village;
  // Cut a narrow shelf into the cliff so the existing switchback stairs do not enter rock.
  if (x > -58 && x < -24 && z > 20 && z < 48) {
    const stairs = castleStairs;
    for (let i = 1; i < stairs.length; i++) {
      const a = stairs[i - 1],
        b = stairs[i],
        dx = b[0] - a[0],
        dz = b[2] - a[2],
        t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / (dx * dx + dz * dz)));
      const distance = Math.hypot(x - a[0] - dx * t, z - a[2] - dz * t),
        cut = 1 - smooth(2.5, 4.5, distance),
        level = a[1] + (b[1] - a[1]) * t - 0.55;
      h -= Math.max(0, h - level) * cut;
    }
  }
  // The render mesh, trees, paths and flying controls share this surface.
  const outer = smooth(280, 485, r) * smooth(59, 102, Math.hypot(x + 202, z - 250));
  h *= 1 - outer * 0.69;
  h += outer * (terrainNoise(x * 0.036, z * 0.037) * 5 + terrainNoise(x * 0.066, z * 0.048) * 2);
  // A lower, wooded ridge separates the snowfields from the high cirques.
  const foothills = smooth(165, 258, r) * (1 - smooth(354, 462, r)) * (1 - smooth(-132, 0, z));
  h += foothills * (7 + 20 * terrainNoise(x * 0.011, z * 0.009) + 9 * terrainNoise(x * 0.022, z * 0.029));
  return h;
}
