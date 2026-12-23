import * as T from 'three';

const palettes = {
  gryffindor: ['#782522', '#501b1c', '#c7a265', '#a6512d'],
  slytherin: ['#153a34', '#132825', '#9ab9a1', '#285449'],
  hufflepuff: ['#bc8c35', '#52391f', '#e3bd72', '#955325'],
  ravenclaw: ['#244369', '#142848', '#b09862', '#3f608a'],
  office: ['#293850', '#17263d', '#c9aa72', '#6e3931'],
  hall: ['#672127', '#49191d', '#b0935e', '#8b3633'],
};

export function textile(id, round = false, repeats = 1) {
  const [base, edge, thread, secondary] = palettes[id];
  const tile = document.createElement('canvas');
  tile.width = tile.height = 1024;
  const c = tile.getContext('2d'),
    tau = 2 * Math.PI;
  c.fillStyle = base;
  c.fillRect(0, 0, 1024, 1024);
  c.translate(512, 512);
  function circle(r, width, color) {
    c.beginPath();
    c.strokeStyle = color;
    c.lineWidth = width;
    c.arc(0, 0, r, 0, tau);
    c.stroke();
  }
  function frame(r, width, color) {
    c.strokeStyle = color;
    c.lineWidth = width;
    if (round) circle(r, width, color);
    else if (repeats > 1)
      for (const side of [-1, 1]) {
        c.fillStyle = color;
        c.fillRect(side * r - width * 0.5, -512, width, 1024);
      }
    else c.strokeRect(-r, -r, r * 2, r * 2);
  }
  function star(x, y, r, n, paint, thin = false) {
    c.save();
    c.translate(x, y);
    c.beginPath();
    for (let i = 0; i <= n * 2; i++) {
      const t = (tau * i) / (n * 2),
        l = i % 2 ? r * 0.36 : r;
      c.lineTo(l * Math.cos(t), l * Math.sin(t));
    }
    c.closePath();
    c.fillStyle = paint;
    c.fill();
    c.strokeStyle = thin ? edge : thread;
    c.lineWidth = thin ? 1.1 : 2.4;
    c.stroke();
    c.restore();
  }
  for (const [r, w, color] of [
    [469, 91, edge],
    [509, 4, thread],
    [497, 6, secondary],
    [488, 2, thread],
    [448, 3, secondary],
    [436, 2, thread],
    [419, 7, edge],
    [409, 2, thread],
    [388, 2, secondary],
  ])
    frame(r, w, color);
  for (let j = 0; j < (round ? 72 : 4); j++) {
    c.rotate(round ? tau / 72 : Math.PI / 2);
    if (!round && repeats > 1 && j % 2 === 0) continue;
    const reps = round ? 1 : 23;
    for (let i = 0; i < reps; i++) {
      const x = (i - (reps - 1) * 0.5) * (repeats > 1 ? 1024 / 23 : 40);
      star(x, 465, i % 2 ? 10 : 16, i % 2 ? 4 : 6, thread, true);
    }
  }
  const around = id === 'hufflepuff' ? 12 : 16;
  c.save();
  for (let j = 0; j < around; j++) {
    c.rotate(tau / around);
    c.lineWidth = 4;
    c.strokeStyle = secondary;
    c.beginPath();
    c.ellipse(0, 200, id === 'slytherin' ? 44 : 58, 164, 0, 0, tau);
    c.stroke();
    c.beginPath();
    c.moveTo(-36, 125);
    c.bezierCurveTo(-127, 310, 50, 299, -12, 338);
    c.stroke();
    c.lineWidth = 1.5;
    c.strokeStyle = thread;
    c.beginPath();
    c.ellipse(0, 198, 32, 122, 0, 0, tau);
    c.stroke();
    star(0, 357, 22, j % 2 ? 4 : 6, secondary);
    star(0, 260, 12, 4, thread, true);
  }
  c.restore();
  if (!round)
    for (const sx of [-1, 1])
      for (const sy of [-1, 1]) {
        star(314 * sx, 314 * sy, 92, 8, secondary);
        star(314 * sx, 314 * sy, 52, 8, edge);
        star(314 * sx, 314 * sy, 21, 4, thread);
      }
  circle(206, 8, edge);
  circle(199, 2, thread);
  circle(151, 11, secondary);
  star(0, 0, 208, 12, edge);
  star(0, 0, 163, 8, secondary);
  star(0, 0, 99, 8, base);
  circle(38, 4, thread);
  star(0, 0, 26, 4, thread);
  if (id === 'ravenclaw' || id === 'office') {
    for (let i = 0; i < 36; i++) {
      c.rotate(tau / 36);
      star(0, 288 + Math.sin(i * 18) * 47, i % 4 ? 7 : 16, 4, thread, true);
    }
  }
  for (let j = -512; j < 512; j += 2) {
    c.fillStyle = j % 4 ? '#160c0c32' : '#ffdab919';
    c.fillRect(-512, j, 1024, 1);
    c.fillStyle = '#180f0728';
    c.fillRect(j, -512, 1, 1024);
  }
  const texture = new T.CanvasTexture(tile);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 8;
  if (repeats > 1) {
    texture.wrapT = T.RepeatWrapping;
    texture.repeat.y = repeats;
  }
  return new T.MeshStandardMaterial({ map: texture, bumpMap: texture, bumpScale: 0.018, roughness: 0.92 });
}
export function addRug(scene, id, x, z, width, length, options = {}) {
  const shape = options.round ? new T.CircleGeometry(width * 0.5, 96) : new T.PlaneGeometry(width, length);
  const rug = new T.Mesh(shape, textile(id, options.round, options.repeats));
  rug.name = id + ' • carpet';
  rug.rotation.x = -Math.PI / 2;
  rug.receiveShadow = true;
  rug.position.set(x, options.height ?? 0.018, z);
  scene.add(rug);
  return rug;
}
