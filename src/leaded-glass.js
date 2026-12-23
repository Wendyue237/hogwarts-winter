import * as T from 'three';

// A tall lancet keeps the same scale for every piece of cut glass. The thin
// silver cames and the raised stonework have separate silhouettes at grazing angles.
export function lancet(width, height, order = 0) {
  const canvas = document.createElement('canvas');
  const w = (canvas.width = 384),
    h = (canvas.height = Math.round((w * height) / width));
  const c = canvas.getContext('2d');
  const tau = 2 * Math.PI,
    lead = '#121828';
  const blue = ['#4978a7', '#3a6098', '#386585', '#699bb0', '#5088be', '#33629c', '#224379', '#5c6799'];
  const honey = ['#ef9546', '#ffcf63', '#fff1a2', '#a33c28'];
  const accent = ['#ffc760', '#dc8456', '#e2bf73', '#7ad7d9'][order];
  let seed = 3 + order;
  function pick(palette) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return palette[Math.floor((palette.length * seed) / 4294967296)];
  }
  function polygon(points, color, stroke = lead, line = 3) {
    c.beginPath();
    for (const [x, y] of points) c.lineTo(x, y);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    c.strokeStyle = stroke;
    c.lineWidth = line;
    c.stroke();
  }
  function circle(x, y, r, fill, line = lead, thickness = 4) {
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    c.strokeStyle = line;
    c.lineWidth = thickness;
    c.stroke();
  }
  function rose(x, y, r, petals) {
    c.save();
    c.translate(x, y);
    c.scale(r / 100, r / 100);
    circle(0, 0, 101, '#23376d', lead, 8);
    circle(0, 0, 95, null, '#fff3bf', 3.5);
    circle(0, 0, 86, null, accent, 4);
    for (let i = 0; i < petals; i++) {
      c.rotate(tau / petals);
      const a = 49 * Math.tan(Math.PI / petals);
      polygon(
        [
          [0, 7],
          [a, 48],
          [0, 86],
          [-a, 48],
        ],
        i % 2 ? accent : pick(blue)
      );
      polygon(
        [
          [0, 18],
          [a * 0.54, 48],
          [0, 68],
          [-a * 0.54, 48],
        ],
        i % 2 ? '#fff2a9' : pick(honey),
        lead,
        2
      );
      circle(0, 86, 5.4, pick(honey), lead, 2);
    }
    circle(0, 0, 24, '#cb5e32');
    const star = [];
    for (let i = 0; i < 16; i++) {
      const radius = i % 2 ? 9 : 29;
      star.push([radius * Math.sin((i * tau) / 16), radius * Math.cos((i * tau) / 16)]);
    }
    polygon(star, '#fff4c6', lead, 1.7);
    c.restore();
  }
  c.fillStyle = lead;
  c.fillRect(0, 0, w, h);
  const pane = w / 2;
  for (let j = -2; j < h / 40 + 2; j++) {
    for (let i = 0; i <= 6; i++) {
      const x = i * 64 + (j % 2) * 32,
        y = j * 40;
      const warm = (i * 2 + (j % 2)) % 6 === 0 && (j + order) % 8 === 0;
      polygon(
        [
          [x, y - 40],
          [x + 32, y],
          [x, y + 40],
          [x - 32, y],
        ],
        warm ? pick(honey) : pick(blue)
      );
      if (j % 4 === 0) circle(x, y + 40, 5.8, accent, lead, 2);
    }
  }
  const apex = 0.256 * h;
  // Brass rails, violet edge gems, silver quatrefoils.
  for (const side of [-1, 1]) {
    c.save();
    c.translate(pane, 0);
    c.scale(side, 1);
    for (const [inset, line, col] of [
      [4, 52, lead],
      [21, 25, '#4e354a'],
      [8, 6, accent],
      [35, 5, '#f1d995'],
      [40, 3, lead],
    ]) {
      c.beginPath();
      c.moveTo(0, inset * 1.45);
      c.quadraticCurveTo(pane - inset - 6, h * 0.115, pane - inset, apex);
      c.lineTo(pane - inset, h);
      c.strokeStyle = col;
      c.lineWidth = line;
      c.stroke();
    }
    for (let y = apex + 9; y < h; y += 50)
      polygon(
        [
          [170, y - 22],
          [181, y],
          [170, y + 22],
          [160, y],
        ],
        pick(honey)
      );
    c.restore();
  }
  const y0 = Math.max(200, h * 0.18);
  rose(pane, y0, Math.min(110, h * 0.088), 8 + order * 2);
  const count = h > 1500 ? 3 : 1;
  const dy = (h - y0 - 128) / count;
  for (let i = 0; i < count; i++) {
    const y = y0 + 100 + (i + 0.5) * dy;
    c.save();
    c.translate(pane, y);
    c.scale(1, dy / 600);
    for (const [r, paint, edge, weight] of [
      [139, '#11294d', lead, 7],
      [127, '#264774', accent, 5],
      [107, '#23395c', '#96ccdf', 4],
    ]) {
      c.beginPath();
      c.moveTo(0, -279);
      c.bezierCurveTo(r * 0.38, -216, r, -140, r, 0);
      c.bezierCurveTo(r, 140, r * 0.38, 216, 0, 279);
      c.bezierCurveTo(-r * 0.38, 216, -r, 140, -r, 0);
      c.bezierCurveTo(-r, -140, -r * 0.38, -216, 0, -279);
      c.fillStyle = paint;
      c.fill();
      c.lineWidth = weight;
      c.strokeStyle = edge;
      c.stroke();
    }
    for (const side of [-1, 1]) {
      c.scale(1, side);
      for (const dir of [-1, 1]) {
        c.scale(dir, 1);
        polygon(
          [
            [0, 40],
            [65, 106],
            [47, 158],
            [0, 223],
            [12, 134],
          ],
          pick(blue)
        );
        polygon(
          [
            [0, 71],
            [35, 133],
            [0, 193],
          ],
          pick(honey)
        );
        polygon(
          [
            [52, 116],
            [85, 51],
            [83, 115],
            [35, 198],
          ],
          '#669bab'
        );
        c.scale(dir, 1);
      }
      c.scale(1, side);
    }
    c.restore();
    rose(pane, y, 116 - (i % 2) * 18, 8 + 4 * ((order + i) % 2));
    if (i) rose(pane, y - dy / 2, 40, 6);
  }
  c.fillStyle = lead;
  c.fillRect(0, h - 31, w, 31);
  c.fillStyle = accent;
  c.fillRect(12, h - 25, w - 24, 8);
  // Subtle mottling, baked once at creation. Mip levels preserve leading at a distance.
  const pixels = c.getImageData(0, 0, w, h);
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (1664525 * seed + 1013904223) >>> 0;
    const change = (seed >>> 26) * 0.42 - 13;
    for (let k = 0; k < 3; k++) pixels.data[i + k] += change;
  }
  c.putImageData(pixels, 0, 0);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  return new T.MeshStandardMaterial({
    map,
    emissiveMap: map,
    roughness: 0.49,
    metalness: 0.04,
    side: T.DoubleSide,
  });
}
