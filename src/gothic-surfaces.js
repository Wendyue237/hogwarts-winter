import * as T from 'three';
import { cutStoneNormal, rockGrain, wallColor, roofColor } from './winter-surfaces.js';

// A single UV atlas per glazing pattern keeps the coloured panes intact when
// hundreds of windows are merged into their owning building.
function leadedGlass(rose) {
  const canvas = document.createElement('canvas');
  const w = (canvas.width = 256),
    h = (canvas.height = 512);
  const ctx = canvas.getContext('2d');
  let seed = 395;
  function light() {
    return (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
  }
  ctx.fillStyle = '#2d2826';
  ctx.fillRect(0, 0, w, h);
  const glass = rose
    ? ['#d88944', '#fcc780', '#e2bf8c', '#f7b86a', '#cc9253', '#a5a191']
    : ['#e5bb8e', '#ffdaa0', '#efc49b', '#eac195', '#dba671'];
  const pitch = rose ? 19 : 32;
  for (let j = -1; j < 30; j++)
    for (let i = -1; i < 16; i++) {
      const x = (i + (j % 2) * 0.5) * pitch * 2,
        y = j * pitch * 1.5;
      ctx.beginPath();
      ctx.moveTo(x - pitch, y);
      ctx.lineTo(x, y - pitch * 1.5);
      ctx.lineTo(x + pitch, y);
      ctx.lineTo(x, y + pitch * 1.5);
      ctx.closePath();
      ctx.fillStyle = glass[Math.floor(light() * glass.length)];
      ctx.fill();
      ctx.strokeStyle = '#44352a';
      ctx.lineWidth = rose ? 1.6 : 2.8;
      ctx.stroke();
    }
  for (const x of rose ? [0, 64, 128, 192, 256] : [0, 128, 256]) {
    ctx.fillStyle = '#423631';
    ctx.fillRect(x - 3, 0, 6, h);
  }
  for (const y of [208, 330, 449]) {
    ctx.fillStyle = '#564233';
    ctx.fillRect(0, y - 2, w, 4);
  }
  const pool = ctx.createLinearGradient(0, 0, 0, h);
  pool.addColorStop(0, 'rgba(25,22,27,.65)');
  pool.addColorStop(0.38, 'rgba(60,32,24,.32)');
  pool.addColorStop(0.78, 'rgba(255,244,201,.32)');
  pool.addColorStop(1, 'rgba(136,48,9,.59)');
  ctx.fillStyle = pool;
  ctx.fillRect(0, 0, w, h);
  if (rose) {
    ctx.save();
    ctx.translate(128, 132);
    const circle = (x, y, r, fill, stroke, width) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    circle(0, 0, 70, '#4c3225', '#241d1b', 5);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      circle(0, 42, 16, i % 2 ? '#e28641' : '#ffe1a1', '#765434', 2.5);
      ctx.beginPath();
      ctx.moveTo(-11, 33);
      ctx.lineTo(0, 6);
      ctx.lineTo(11, 33);
      ctx.fill();
      circle(0, 41, 6, '#f7cf70', '#563827', 1);
    }
    circle(0, 0, 13, '#ffe6ad', '#241e1d', 3);
    ctx.restore();
  }
  const shade = ctx.createLinearGradient(0, 0, w, 0);
  shade.addColorStop(0, 'rgba(22,12,8,.72)');
  shade.addColorStop(0.13, 'rgba(28,15,10,0)');
  shade.addColorStop(0.87, 'rgba(28,15,10,0)');
  shade.addColorStop(1, 'rgba(22,12,8,.78)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, w, h);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
export function casement(rose = false) {
  const map = leadedGlass(rose);
  const m = new T.MeshStandardMaterial({
    color: 0x746357,
    emissive: 0xe6b477,
    emissiveMap: map,
    map,
    emissiveIntensity: 1,
    roughness: 0.39,
    metalness: 0.055,
  });
  m.userData.transmission = rose ? 1.32 : 0.89;
  return m;
}

// Snow sticks to tile laps, sheltered roof valleys and the windward bevel.
// Do this in the lighting pass, on the actual roof, so no flat white surface
// floats above the slate during a low flight.
export function dressMasonry(mat) {
  const slate = mat.map === roofColor,
    stone = mat.map === wallColor;
  if (!slate && !stone) return;
  mat.customProgramCacheKey = () => (slate ? 'slate-snow-v2' : 'ashlar-v2');
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.scour = { value: rockGrain };
    shader.uniforms.grit = { value: cutStoneNormal };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 localStone; varying vec3 stoneSlope;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nlocalStone=position; stoneSlope=normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `
      #include <common>
      varying vec3 localStone, stoneSlope;
      uniform sampler2D scour, grit;
    `
      )
      .replace(
        '#include <color_fragment>',
        slate
          ? /* glsl */ `
      #include <color_fragment>
      vec2 roof=vMapUv;
      vec3 tilt=normalize(stoneSlope);
      float salt=texture2D(scour,roof*.64+localStone.xz*.031).g;
      float flake=texture2D(scour,roof*4.36).r;
      float pockets=texture2D(scour,localStone.xz*.18+localStone.y*.071).r;
      float facing=dot(tilt,vec3(-.52,.42,.32));
      float dust=(salt-.57)*2.4+(flake-.57)*1.4+(pockets-.57)*3.5;
      float lap=texture2D(scour,vec2(localStone.x+.56*localStone.z,localStone.y*3.)*.13).r;
      float bank=(lap-.59)*2.28;
      float powder=smoothstep(.41,.739,dust*.83+bank+facing*.28+smoothstep(.25,.84,tilt.y)*.435);
      float frost=clamp(powder+.127*smoothstep(.48,.79,salt),0.,1.);
      vec3 slateBase=mix(vec3(.018,.028,.043),diffuseColor.rgb,.82);
      diffuseColor.rgb=mix(slateBase*(.68+.47*salt),vec3(.74,.84,.95)*(.7+.4*flake),frost);
    `
          : /* glsl */ `
      #include <color_fragment>
      vec2 stoneUV=vMapUv;
      vec2 drift=vec2(localStone.x+localStone.z*.73,localStone.y);
      float patina=texture2D(scour,drift*vec2(.079,.026)).g;
      float mortar=texture2D(scour,stoneUV*3.82+patina*.07).r;
      float streak=texture2D(scour,drift*vec2(.43,.046)+.2*patina).r;
      float ageing=clamp(.995+(patina-.58)*1.34+(mortar-.57)*.80+(streak-.57)*.87,.56,1.27);
      vec3 limestone=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.75,.82,.92),smoothstep(.44,.66,patina));
      diffuseColor.rgb=limestone*ageing*(.81+.19*smoothstep(-4.,6.,localStone.y));
    `
      )
      .replace(
        '#include <normal_fragment_maps>',
        /* glsl */ `
      #include <normal_fragment_maps>
      vec2 detailNormal=texture2D(grit,vMapUv*2.1).rg*2.-1.;
      normal=normalize(normal+vec3(detailNormal*.168,0.));
    `
      );
  };
}
